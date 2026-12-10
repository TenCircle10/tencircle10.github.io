# 让 Python 的中文输出不乱码（Windows 控制台默认是 GBK）
$env:PYTHONIOENCODING = 'utf-8'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

# 1. 运行 Python 转换脚本
Write-Host "🚀 正在转换 Obsidian 笔记..." -ForegroundColor Cyan
python sync_notes.py

# 检查上一步是否成功
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 转换失败，请检查上面的报错信息。" -ForegroundColor Red
    exit 1
}

# 2. 检查 Git 是否有改动（有改动才提交，没改动不要直接退出）
$gitStatus = git status --porcelain
if ([string]::IsNullOrWhiteSpace($gitStatus)) {
    Write-Host "✨ 没有新的改动，跳过提交。" -ForegroundColor Yellow
} else {
    Write-Host "📦 正在提交到本地仓库..." -ForegroundColor Cyan
    # 2>&1 | Write-Host 是为了把 git 的 warning / 进度信息转成普通文本输出，
    # 否则 PowerShell 会把 stderr 当成红色错误抛出来（其实并不是失败）
    git add . 2>&1 | Write-Host
    $commitMsg = "auto: sync notes and deploy $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
    git commit -m $commitMsg 2>&1 | Write-Host
}

# 3. 同步远端再推送：不管本次有没有新改动都推一次，
#    这样之前因网络失败积压在本地、还没推上去的 commit 也能补推上去。
Write-Host "☁️ 正在同步到线上..." -ForegroundColor Cyan

# 命令行临时指定 http.version=HTTP/1.1，绕开部分代理对 HTTP/2 的兼容问题，不改全局配置。
$gitHttp = @('-c', 'http.version=HTTP/1.1')

# 3a. 先 fetch + rebase：GitHub Actions 每天会自动生成统计提交，
#     本地不先接上远端就会被 non-fast-forward 拒绝，这种情况重试再多次也没用。
$pending = @(git log --oneline origin/main..HEAD 2>$null)
if ($pending.Count -gt 0) {
    Write-Host ("  本地有 {0} 个 commit 待推送。" -f $pending.Count) -ForegroundColor Gray
}
git @gitHttp fetch origin
if ($LASTEXITCODE -eq 0) {
    $behind = [int](git rev-list --count HEAD..origin/main 2>$null)
    if ($behind -gt 0) {
        Write-Host ("  远端多出 {0} 个提交（通常是 Actions 统计），先变基到本地 commit 之上..." -f $behind) -ForegroundColor Yellow
        git @gitHttp rebase origin/main
        if ($LASTEXITCODE -ne 0) {
            # 变基冲突不能停在半途，回滚让工作区回到干净状态，交给人来处理
            git rebase --abort
            Write-Host "  ❌ 变基冲突，已自动回滚。请手动执行 git rebase origin/main 解决后重跑发布。" -ForegroundColor Red
            exit 1
        }
        Write-Host "  ✓ 变基完成。" -ForegroundColor Green
    }
} else {
    Write-Host "  ⚠️ fetch 失败，仍尝试直接推送（下面会自动重试）。" -ForegroundColor Yellow
}

# 3b. 推送：本机代理偶发 502 / schannel 握手失败，属临时故障，自动重试（退避封顶 20 秒）。
#     不用 "2>&1 | Write-Host"：管道会让 $LASTEXITCODE 的读取不稳，直接输出更可靠。
$pushArgs = @('-c', 'http.version=HTTP/1.1', 'push', 'origin', 'main')
$maxAttempts = 6
$pushed = $false
for ($attempt = 1; $attempt -le $maxAttempts; $attempt++) {
    Write-Host ("  推送尝试 {0}/{1} ..." -f $attempt, $maxAttempts) -ForegroundColor Gray
    git @pushArgs
    if ($LASTEXITCODE -eq 0) {
        $pushed = $true
        break
    }
    # 若重试期间远端又被 Actions 更新，就地再变基一次后继续
    if ($LASTEXITCODE -ne 0) {
        git @gitHttp fetch origin 2>$null
        $behind = [int](git rev-list --count HEAD..origin/main 2>$null)
        if ($behind -gt 0) {
            git @gitHttp rebase origin/main 2>$null
            if ($LASTEXITCODE -ne 0) { git rebase --abort }
        }
    }
    if ($attempt -lt $maxAttempts) {
        $wait = [Math]::Min(5 * $attempt, 20)
        Write-Host ("  推送失败（git 退出码 {0}），{1} 秒后重试..." -f $LASTEXITCODE, $wait) -ForegroundColor Yellow
        Start-Sleep -Seconds $wait
    }
}

if ($pushed) {
    Write-Host "🎉 发布成功！请稍等 1 分钟去网页查看。" -ForegroundColor Green
    exit 0
} else {
    Write-Host "⚠️ 连续 $maxAttempts 次推送均失败。" -ForegroundColor Red
    Write-Host "   若是网络/代理问题：检查代理，或切换手机热点后重试。" -ForegroundColor Red
    Write-Host "   若是 rejected (fetch first)：手动执行 git rebase origin/main 后重跑发布。" -ForegroundColor Red
    exit 1
}
