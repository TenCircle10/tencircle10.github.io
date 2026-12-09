---
layout: note
title: "站点访问统计"
permalink: "/stats/"
description: "站点访问统计（加密）：输入密码后在本机解密显示。"
home_link: false
---

# 站点访问统计

报表以密文保存。输入密码后在**本机浏览器**解密显示——密码不会发送到
任何服务器，也不会保存在本机（刷新后需重新输入）。

<form id="stats-unlock" style="margin:18px 0;">
  <input type="password" id="stats-pass" placeholder="访问密码" autocomplete="off"
         style="padding:6px 10px;border:1px solid var(--border-color,#ccc);border-radius:4px;" />
  <button type="submit" style="padding:6px 14px;">解锁</button>
  <span id="stats-msg" style="margin-left:10px;color:var(--text-muted,#888);font-size:.8rem;"></span>
</form>

<div id="stats-view" hidden></div>

<script src="/assets/stats/unlock.js"></script>
