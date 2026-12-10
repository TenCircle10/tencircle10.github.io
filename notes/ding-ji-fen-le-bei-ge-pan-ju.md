---
layout: note
title: "定积分勒贝格判据"
slug: "ding-ji-fen-le-bei-ge-pan-ju"
permalink: "/notes/ding-ji-fen-le-bei-ge-pan-ju/"
public: false
generated_by: sync_notes.py
render_with_liquid: false
---

## Lebesgue 判据的完整形式

<details class="callout theorem" id="lebesgue-full" data-callout="theorem" open>
<summary class="callout-title">Lebesgue 判据</summary>
<div class="callout-content" markdown="block">

设 $f$ 在 $[a,b]$ 上有定义，则

$$f\ \text{在}\ [a,b]\ \text{黎曼可积}\iff f\ \text{在}\ [a,b]\ \text{有界，且}\ \operatorname{Disc}(f)\ \text{为零测集}.$$

</div>
</details>

主线 [§19.6](/notes/shu-xue-fen-xi-bi-ji/#lebesgue-criterion) 把"有界"写成前提，是因为无界函数即使不连续点零测也不可积：$f(x)=1/\sqrt{x}$ 在 $(0,1]$ 处处连续，但不有界，在 $[0,1]$ 不可积。

**必要性**：设 $f$ 可积，则由 [可积必有界](/notes/shu-xue-fen-xi-bi-ji/#integrable-necessity)，$f$ 有界。定义 $x$ 处的振幅

$$\omega(f,x)=\lim_{\delta\to0^{+}}\operatorname{osc}_{(x-\delta,x+\delta)\cap[a,b]}f,$$

令 $E_n=\lbrace{}x\in[a,b]:\omega(f,x)\geqslant\tfrac1n\rbrace{}$。振幅函数上半连续，故 $E_n$ 闭。

由 [可积的振幅判据](/notes/shu-xue-fen-xi-bi-ji/#oscillation-criterion)，对任意 $\varepsilon\gt{}0$ 存在分割 $P$ 使 $\sum_i\omega_i\Delta x_i\lt{}\varepsilon$。若 $x\in E_n$ 且 $x$ 不是分割点，则 $x$ 所在的子区间必满足 $\omega_i\geqslant\frac1{2n}$（否则 $x$ 的某个小邻域上振幅 $\lt{}\frac1{2n}$，与 $\omega(f,x)\geqslant\frac1n$ 矛盾）。分割点只有有限个、零测，故

$$m(E_n)\leqslant\sum_{\omega_i\geqslant\frac1{2n}}\Delta x_i\leqslant 2n\sum_i\omega_i\Delta x_i\lt{}2n\varepsilon.$$

由 $\varepsilon$ 任意得 $m(E_n)=0$。而 $\operatorname{Disc}(f)=\bigcup\limits_{n=1}^{\infty}E_n$，可数个零测集之并仍零测，故不连续点集零测。

**充分性**：设 $f$ 有界、$\operatorname{Disc}(f)$ 零测，记 $M=\sup\mid{}f\mid{}$。给定 $\varepsilon\gt{}0$，取开集 $G\supseteq\operatorname{Disc}(f)$ 使 $m(G)\lt{}\varepsilon$。在紧集 $[a,b]\setminus G$ 上 $f$ 的每点都是连续点，故 $f$ 在该紧集上一致连续。取分割使 $G$ 外的子区间上 $\omega_i\lt{}\frac{\varepsilon}{b-a}$；落在 $G$ 内的子区间总长 $\lt{}2\varepsilon$（开集每支两端各多覆盖一次），贡献 $\leqslant 2M\varepsilon$。于是 $\sum\omega_i\Delta x_i\lt{}\varepsilon+2M\varepsilon$，由振幅判据 $f$ 可积。

## 可积与有原函数互不蕴含

<details class="callout example" data-callout="example" open>
<summary class="callout-title">可积但无原函数</summary>
<div class="callout-content" markdown="block">

$f(x)=\operatorname{sgn}x$ 在 $[-1,1]$ 可积（只有一个跳跃间断点），但没有原函数。

</div>
</details>

若有 $F'=f$，由 [达布定理](/notes/shu-xue-fen-xi-bi-ji/#darboux) $F'$ 必取遍 $-1$ 与 $1$ 之间的一切值，与 $F'(0)=0\neq\operatorname{sgn}0$ 矛盾。更简单的例子是单点尖峰 $f(0)=1,\ f(x)=0\ (x\neq0)$：若 $F'=f$，由中值定理 $F$ 在 $\mathbb{R}\setminus\lbrace{}0\rbrace{}$ 两侧各为常数、再由连续性两侧相等，故 $F\equiv$ 常数，$F'(0)=0\neq1$。

<details class="callout example" data-callout="example" open>
<summary class="callout-title">有原函数但不可积</summary>
<div class="callout-content" markdown="block">

$F(x)=2\sqrt{x}$ 给出 $f(x)=1/\sqrt{x}=F'(x)$ 于 $(0,1)$，但 $f$ 在 $[0,1]$ 无界，故不可积。

</div>
</details>

更极端的是 Volterra 函数：处处可导、导函数有界，但其不连续点集含一个正测度的完美集，由 Lebesgue 判据不可积。

## 原函数为什么没有零测集型判据

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">达布性障碍</summary>
<div class="callout-content" markdown="block">

导函数必有介值性（[达布定理](/notes/shu-xue-fen-xi-bi-ji/#darboux)），这是逐点性质，与测度无关。带跳跃间断的函数没有原函数，哪怕间断点只是单点、零测。

</div>
</details>

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">对改动的敏感性不同</summary>
<div class="callout-content" markdown="block">

黎曼可积性在改动零测集上的值时不变；有原函数性在改动一个点的值时就失效。

</div>
</details>

改零测集：$\tilde f$ 与 $f$ 仅在单点 $x_0$ 处不同时，取分割以 $x_0$ 为端点，两者的黎曼和相差不超过 $\mid{}f(x_0)-\tilde f(x_0)\mid{}\Delta x\to0$，故可积性不变。

改一个点破坏原函数：设 $F'=f$，把 $f$ 在 $x_0$ 的值改为 $c\neq f(x_0)$ 得 $\tilde f$。若有 $G'=\tilde f$，则 $(G-F)'=0$ 于 $I\setminus\lbrace{}x_0\rbrace{}$；由中值定理 $G-F$ 在 $x_0$ 两侧各为常数，由连续性两侧常数相等，故 $G-F\equiv$ 常数，$G'(x_0)=f(x_0)\neq c$，矛盾。

## 变上限积分的等价刻画

真正有等价刻画的是变上限积分，不是原函数本身：

<details class="callout theorem" id="variable-upper-limit-characterization" data-callout="theorem" open>
<summary class="callout-title">变上限积分的刻画</summary>
<div class="callout-content" markdown="block">

$f$ 在 $[a,b]$ 黎曼可积 $\iff$ $F(x)=\displaystyle\int_a^x f$ 存在，$F$ 绝对连续，且 $F'=f$ 在 $f$ 的连续点处成立（从而几乎处处成立）。

</div>
</details>

有界 $f$ 时 $F$ 还是 Lipschitz 的。这里"绝对连续"不能换成"连续、有界变差"：连续有界变差函数的导数可以在零测集上任意指定，不足以刻画 $f$；且"有界"也不能省——$F(x)=2\sqrt{x}$ 绝对连续、$F'=1/\sqrt{x}$ 在 $(0,1]$ 成立，但 $f$ 无界、不可积。

## 相关笔记

- 主线：[Lebesgue 判据](/notes/shu-xue-fen-xi-bi-ji/#lebesgue-criterion)、[变上限积分](/notes/shu-xue-fen-xi-bi-ji/#variable-upper-limit)、[Newton–Leibniz 公式](/notes/shu-xue-fen-xi-bi-ji/#newton-leibniz)
- 判据基础：[可积的振幅判据](/notes/shu-xue-fen-xi-bi-ji/#oscillation-criterion)、[零测集](/notes/shu-xue-fen-xi-bi-ji/#null-set)
