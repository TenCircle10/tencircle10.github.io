---
layout: note
title: "数学分析笔记"
slug: "shu-xue-fen-xi-bi-ji"
permalink: "/notes/shu-xue-fen-xi-bi-ji/"
public: true
kind: note
generated_by: sync_notes.py
render_with_liquid: false
---

# 数学分析

<details class="callout abstract" data-callout="abstract" open>
<summary class="callout-title">主线（保留自己的话）</summary>
<div class="callout-content" markdown="block">

思考：**无穷小分析** —— 用"要多小有多小"的语言（$\varepsilon$、$\delta$、$N$）把"趋势"写成可以逐条验证的不等式。

</div>
</details>

---

## 1 集合与数集

### 1.1 集合的基本概念

**集合**的三条性质：**互异性**（相同元素只算一个，如 $\lbrace{}1, 2, 1, 2\rbrace{} = \lbrace{}1, 2\rbrace{}$）、**无序性**（$\lbrace{}1, 2\rbrace{} = \lbrace{}2, 1\rbrace{}$）、**确定性**（任一对象要么属于、要么不属于）。

**例子**：$1 \in \lbrace{}1\rbrace{}$，而 $1 \neq \lbrace{}1\rbrace{}$（元素不等于集合）；$\varnothing \subseteq A$ 对任何集合 $A$ 成立（$A$ 允许为空集）。

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">一个容易混的符号</summary>
<div class="callout-content" markdown="block">

$\varnothing \subset A$ 里的符号要理解为"包含于"（$\subseteq$）；写成 $\subset$ 时也不排除 $A = \varnothing$ 的情形。

</div>
</details>

**性质**：$A \subset B,\ B \subset C \Rightarrow A \subset C$；$A = B \iff A \subset B$ 且 $B \subset A$。

### 1.2 集合运算与德摩根律

$A \cap B$ 交，$A \cup B$ 并，$A \setminus B = \lbrace{}x \mid x \in A \text{ 且 } x \notin B\rbrace{}$ 差，$A^{c}$ 补（相对于全集 $X$）。运算律（交换、结合、分配、幂等、吸收、补集、德摩根、差集与对称差恒等式）见 [集合运算律](/notes/ji-he-yun-suan-lv/)。

<details class="callout theorem" id="de-morgan" data-callout="theorem" open>
<summary class="callout-title">德摩根律（de Morgan）</summary>
<div class="callout-content" markdown="block">

$$(A \cup B)^{c} = A^{c} \cap B^{c}, \qquad (A \cap B)^{c} = A^{c} \cup B^{c}$$

一般形式：$\left(\bigcup_{i \in I} A_i\right)^{c} = \bigcap_{i \in I} A_i^{c}$，$\left(\bigcap_{i \in I} A_i\right)^{c} = \bigcup_{i \in I} A_i^{c}$。

</div>
</details>

### 1.3 笛卡尔积

<details class="callout definition" data-callout="definition" open>
<summary class="callout-title">笛卡尔积</summary>
<div class="callout-content" markdown="block">

$$A \times B = \{(x, y) \mid x \in A,\ y \in B\}$$

</div>
</details>

### 1.4 数集、数域与有序域

**数集对运算的封闭性**：$\mathbb{N}$ 对 $+,\times$ 封闭，对 $-, \div$ 不封闭；$\mathbb{Z}$ 对 $+,-,\times$ 封闭，对 $\div$ 不封闭；$\mathbb{Q}$ 对四则封闭（除数 $\neq 0$）；$\mathbb{R}$ 是 $\mathbb{Q}$ 添上无理数，四则封闭；$\mathbb{C}$ 四则封闭、还封闭开方，但不是有序域（见下）。

<details class="callout definition" id="number-field" data-callout="definition" open>
<summary class="callout-title">数域与有序域</summary>
<div class="callout-content" markdown="block">

**数域**：设 $\mathbb{F} \subset \mathbb{C}$，若 $\mathbb{F}$ 中任意两数的和、差、积、商（除数非零）仍属于 $\mathbb{F}$，且 $0, 1 \in \mathbb{F}$，则称 $\mathbb{F}$ 为数域。
**有序域**：域 $\mathbb{F}$ 上存在全序 $\le$ 且与运算相容 —— $a \le b \Rightarrow a + c \le b + c$；$0 \le a$ 且 $0 \le b \Rightarrow 0 \le ab$。

</div>
</details>

数域只需验证**封闭性**（及含 $0, 1$）：交换、结合、分配律从 $\mathbb{C}$ 继承，自动成立。

$\mathbb{Q}$、$\mathbb{R}$ 是有序域；$\mathbb{C}$ **不是**：相容的序下必有 $a^{2} \ge 0$，于是 $-1 = i^{2} \ge 0$ 与 $1 = 1^{2} \gt{} 0$ 相加得 $0 \ge 1$，矛盾。

---

## 2 可列集

### 2.1 定义

<details class="callout definition" id="countable-set" data-callout="definition" open>
<summary class="callout-title">可列集</summary>
<div class="callout-content" markdown="block">

若无限集 $A$ 的元素能按某种规律排成一个序列 $A = \lbrace{}a_1, a_2, \dots, a_n, \dots\rbrace{}$，则称 $A$ 为**可列集**（可数无限集）。

</div>
</details>

### 2.2 可列个可列集之并

<details class="callout theorem" id="countable-union" data-callout="theorem" open>
<summary class="callout-title">定理 1.0.1</summary>
<div class="callout-content" markdown="block">

可列个可列集之并也是可列集。

</div>
</details>

**证明思路（记）**：记 $A_n = \lbrace{}a_{n1}, a_{n2}, \dots, a_{nk}, \dots\rbrace{}$，沿对角线方向取

$$\bigcup_{n=1}^{\infty} A_n = \{a_{11},\ a_{21},\ a_{12},\ a_{31},\ a_{22},\ a_{13},\ \dots\}$$

即按 $i + j$ 递增的顺序枚举（重复元素跳过）：

$$
\begin{matrix}
 & 1 & 2 & 3 & 4 & \cdots \\\\
1 & a_{11} & a_{12} & a_{13} & a_{14} & \cdots \\\\
2 & a_{21} & a_{22} & a_{23} & a_{24} & \cdots \\\\
3 & a_{31} & a_{32} & a_{33} & a_{34} & \cdots \\\\
4 & a_{41} & a_{42} & a_{43} & a_{44} & \cdots \\\\
\vdots & \vdots & \vdots & \vdots & \vdots & \ddots
\end{matrix}
$$

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">Understand</summary>
<div class="callout-content" markdown="block">

这种取法与[无限可列集等势证明](/notes/wu-xian-ke-lie-ji-deng-shi-zheng-ming/)中所用方法相似

</div>
</details>

### 2.3 $\mathbb{Q}$ 是可列集

记 $A_n = [n, n+1] \cap \mathbb{Q}$（$n \in \mathbb{Z}$），则 $\bigcup_{n \in \mathbb{Z}} A_n = \mathbb{Q}$。这是**可列个**集合之并，由 [可列个可列集之并仍可列](#countable-union)，只需证 $A_0$ 可列：

$$A_0 = \Big\{0,\ 1,\ \tfrac{1}{2},\ \tfrac{1}{3},\ \tfrac{2}{3},\ \tfrac{1}{4},\ \tfrac{3}{4},\ \tfrac{1}{5},\ \tfrac{2}{5},\ \tfrac{3}{5},\ \tfrac{4}{5},\ \dots\Big\}$$

按"分母从小到大、同分母内按分子从小到大"枚举即可，故 $A_0$ 可列，进而 $\mathbb{Q}$ 可列。

### 2.4 注意点

- 所有可列集的元素个数都相同（同一基数 $\aleph_0$），见 [无限可列集等势证明](/notes/wu-xian-ke-lie-ji-deng-shi-zheng-ming/)；
- 有理数集与无理数集都**稠密**；
- 但稠密不等于可列：无理数集 $\mathbb{R} \setminus \mathbb{Q}$ 不可列，见 [实数集与无理数集不可列证明](/notes/shi-shu-ji-yu-wu-li-shu-ji-bu-ke-lie-zheng-ming/)。

---

## 3 实数的完备性

### 3.1 上确界与下确界

<details class="callout definition" id="sup-inf-def" data-callout="definition" open>
<summary class="callout-title">上确界与下确界</summary>
<div class="callout-content" markdown="block">

设 $E \subset \mathbb{R}$ 且 $E \neq \varnothing$。称 $M$ 为 $E$ 的**上确界**（记 $M = \sup E$），若

1. $M$ 是 $E$ 的上界：$\forall x \in E,\ x \le M$；
2. $M$ 是**最小**的上界：$\forall \varepsilon \gt{} 0$，$M - \varepsilon$ 都不是 $E$ 的上界。

**下确界**（记 $m = \inf E$）类似：$m$ 是下界，且 $\forall \varepsilon \gt{} 0$，$m + \varepsilon$ 不是 $E$ 的下界。

</div>
</details>

有上界就必有**无限多个**上界（上界往上都还是上界）；上确界是"所有上界"最小的那一个，**它不一定属于 $E$**。

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">理解</summary>
<div class="callout-content" markdown="block">

确界"在附近取一个不一定取到，但取一段一定包含"：它是界的**边界**，未必落在集合里。

</div>
</details>

### 3.2 确界原理（完备性）

<details class="callout theorem" id="completeness" data-callout="theorem" open>
<summary class="callout-title">确界原理</summary>
<div class="callout-content" markdown="block">

$\mathbb{R}$ 的任一非空、有上界的子集必有上确界；非空、有下界的子集必有下确界。
这等价于实数集完备

</div>
</details>

对 $\mathbb{Q}$ 不成立：$S = \lbrace{}x \in \mathbb{Q} \mid x^{2} \lt{} 2\rbrace{}$ 在 $\mathbb{Q}$ 中**没有上确界**（"应该在"的那个位置 $\sqrt{2}$ 不在 $\mathbb{Q}$ 里）；而 $S' = \lbrace{}x \in \mathbb{R} \mid x^{2} \lt{} 2\rbrace{}$ 有界，且 $\sup S' = \sqrt{2}$。

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">理解</summary>
<div class="callout-content" markdown="block">

**实数集"充满"整个数轴**，对极限封闭。

</div>
</details>

有最值一定有界，有界不一定有最值（比如$(0,1)$ 有界但无最值）。

### 3.3 闭区间套定理

<details class="callout theorem" id="nested-intervals" data-callout="theorem" open>
<summary class="callout-title">闭区间套定理</summary>
<div class="callout-content" markdown="block">

若 $[a_{n+1}, b_{n+1}] \subset [a_n, b_n]$（$n = 1, 2, \dots$）且 $\lim\limits_{n \to \infty} (b_n - a_n) = 0$，则存在**唯一**的 $c \in \mathbb{R}$ 属于所有 $[a_n, b_n]$，且 $\lim\limits_{n \to \infty} a_n = \lim\limits_{n \to \infty} b_n = c$。

</div>
</details>

**证明**：$a_n$ 单调增且有上界 $b_1$，$b_n$ 单调减且有下界 $a_1$，由 [单调有界定理](#monotone-bounded)，$a_n \to a$、$b_n \to b$。又 $b_n - a_n \to 0$，故 $a = b$，记公共极限为 $c$。由单调性 $a_n \le c \le b_n$，故 $c$ 属于所有 $[a_n, b_n]$。唯一性：若 $c'$ 也属于所有区间，则 $\mid{}c - c'\mid{} \le b_n - a_n \to 0$，故 $c' = c$。

### 3.4 Bolzano–Weierstrass 定理

<details class="callout theorem" data-callout="theorem" open>
<summary class="callout-title">Bolzano–Weierstrass 定理（凝聚定理）</summary>
<div class="callout-content" markdown="block">

若 $a \le x_n \le b$（$n = 1, 2, \dots$），则 $\lbrace{}x_n\rbrace{}$ 有收敛子列。

</div>
</details>

**证明**：把 $[a, b]$ 等分成两个小区间，必有一个含 $\lbrace{}x_n\rbrace{}$ 的无穷多项（否则两边各只含有限项，合起来也只有有限项，矛盾），记为 $[a_1, b_1]$，并在其中取一项 $x_{n_1}$。再等分 $[a_1, b_1]$ 重复此过程，得到闭区间套 $\lbrace{}[a_k, b_k]\rbrace{}$ 与子列 $\lbrace{}x_{n_k}\rbrace{}$，满足 $x_{n_k} \in [a_k, b_k]$ 且下标严格递增。由 [闭区间套定理](#nested-intervals)，$a_k \to c \gets b_k$，夹逼得 $x_{n_k} \to c$。
<a id="bolzano-weierstrass"></a>

**另证（单调子列）**：先证任何数列都有单调子列。若存在无穷多个"峰"下标 $n$（即 $x_n \ge x_m$ 对一切 $m \gt{} n$ 成立），这些峰本身构成单调减子列；否则从某项起没有峰，即每个 $n$ 都存在 $m \gt{} n$ 使 $x_m \gt{} x_n$，从 $x_1$ 起依次取更大的项，得单调增子列。有界数列的单调子列必收敛（[单调有界定理](#monotone-bounded)），故 $\lbrace{}x_n\rbrace{}$ 有收敛子列。

### 3.5 实数的小数表示

把实数按小数截断：$x_n = m + 0.a_1 a_2 \cdots a_n$，则 $0 \le x - x_n \lt{} \dfrac{1}{10^{n}}$。于是**任何实数（包括无理数）都是一列有理数的极限**：$\sqrt{2} = 1.4\cdots$ 就是 $1.4,\ 1.41,\ 1.414,\ \dots$ 的极限。
<a id="decimal-representation"></a>

### 3.6 确界的补充性质

<details class="callout theorem" id="sup-sequence" data-callout="theorem" open>
<summary class="callout-title">上确界的数列刻画</summary>
<div class="callout-content" markdown="block">

设 $M$ 是 $E$ 的上界且 $M \in E$，则 $M = \sup E$ 当且仅当存在 $\lbrace{}x_n\rbrace{} \subset E$，使 $x_n \to M$。

</div>
</details>

**证明**：必要性。取 $\delta_n = 2^{-n}$。由 $M = \sup E$，$M - \delta_n$ 不是上界，故存在 $x_n \in E$ 使 $x_n \gt{} M - \delta_n$；又 $x_n \le M$。夹逼得 $x_n \to M$。

充分性。若 $M \neq \sup E$，因 $M$ 是上界，只能 $M \gt{} \sup E$。记 $\varepsilon = M - \sup E \gt{} 0$。由 $x_n \to M$，存在 $N$，当 $n \gt{} N$ 时 $x_n \gt{} M - \varepsilon = \sup E$，与 $\sup E$ 是上界矛盾。

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">确界的几条性质</summary>
<div class="callout-content" markdown="block">

- $\sup E - \varepsilon$ 不是上界，$\inf E + \varepsilon$ 不是下界（$\varepsilon \gt{} 0$）。
- 任一上界 $M \ge \sup E$，任一下界 $m \le \inf E$。
- $\sup E$、$\inf E$ 可能属于 $E$，也可能不属于；若属于，分别是 $E$ 的最大元、最小元。
- 对一切 $x \in E$，$\inf E \le x \le \sup E$；有界集必有确界，但未必有最值。

</div>
</details>

把 $E$ 取成 $\lbrace{}x : x \le f(x)\rbrace{}$，上确界就是不动点：

<details class="callout example" data-callout="example" open>
<summary class="callout-title">单调自映射的不动点</summary>
<div class="callout-content" markdown="block">

$f$ 在 $[a, b]$ 上单调递增，且 $f([a, b]) \subseteq [a, b]$。证明存在 $x_0 \in [a, b]$ 使 $f(x_0) = x_0$。

</div>
</details>

**证明**：$f$ 未必连续，不能用介值定理。令

$$E = \{x \in [a, b] \mid x \le f(x)\}.$$

由 $f(a) \in [a, b]$ 得 $a \le f(a)$，故 $a \in E$；又 $b$ 是上界，记 $x_0 = \sup E$。

由上确界的定义，取 $x_n \in E$ 使 $x_0 - \dfrac{1}{n} \lt{} x_n \le x_0$，则 $x_n \to x_0$。由 $x_n \le f(x_n)$ 及 $f$ 单调递增，

$$x_n \le f(x_n) \le f(x_0),$$

令 $n \to \infty$ 得 $x_0 \le f(x_0)$，故 $x_0 \in E$。再由 $x_0 \le f(x_0)$ 与 $f$ 单调递增得 $f(x_0) \le f(f(x_0))$，即 $f(x_0) \in E$；而 $x_0 = \sup E$，故 $f(x_0) \le x_0$。于是 $f(x_0) = x_0$。

### 3.7 有限覆盖定理（Heine–Borel）

<details class="callout theorem" id="heine-borel" data-callout="theorem" open>
<summary class="callout-title">有限覆盖定理（Heine–Borel）</summary>
<div class="callout-content" markdown="block">

设 $U = \lbrace{}I_i\rbrace{}&#95;{i \in \Delta}$ 是闭区间 $[a, b]$ 的开覆盖（每个 $I_i$ 是开区间，且 $[a, b] \subseteq \bigcup\limits_{i \in \Delta} I_i$），则存在有限个 $i_1, \dots, i_m$，使

$$[a, b] \subseteq I_{i_1} \cup \cdots \cup I_{i_m}.$$

</div>
</details>

**证法一（二分 + 区间套）**：反设 $[a, b]$ 不能被有限个成员覆盖。令 $[a_1, b_1] = [a, b]$，设 $[a_n, b_n]$ 已取定且不能有限覆盖，取中点 $m_n = \dfrac{a_n + b_n}{2}$。若 $[a_n, m_n]$ 与 $[m_n, b_n]$ 都能有限覆盖，则两者的覆盖成员合起来仍是有限个，且覆盖 $[a_n, b_n]$，矛盾。故至少有一半不能有限覆盖，取为 $[a_{n+1}, b_{n+1}]$。于是

$$[a_1, b_1] \supseteq [a_2, b_2] \supseteq \cdots, \qquad b_n - a_n = \frac{b - a}{2^{n-1}} \to 0.$$

由 [闭区间套定理](#nested-intervals)，存在 $\xi$ 属于所有 $[a_n, b_n]$，且 $a_n \to \xi$、$b_n \to \xi$。设 $\xi \in I_{i_0} = (p, q)$，则 $p \lt{} \xi \lt{} q$；当 $n$ 充分大时 $p \lt{} a_n \le b_n \lt{} q$，故 $[a_n, b_n] \subseteq I_{i_0}$，被**单个**开区间覆盖，与取法矛盾。

**证法二（确界）**：令

$$E = \{\,x \in [a, b] : [a, x] \text{ 可被 } U \text{ 中有限个成员覆盖}\,\}.$$

$U$ 覆盖 $a$，故 $a \in E$；又 $b$ 是上界。记 $\xi = \sup E$。

**先证 $\xi \in E$**。取 $I_{i_0} = (p, q) \ni \xi$，则 $p \lt{} \xi \lt{} q$。因 $p \lt{} \sup E$，$p$ 不是上界，故存在 $x \in E$ 使 $p \lt{} x \le \xi$。于是 $[a, x]$ 可有限覆盖，而 $[x, \xi] \subseteq (p, q) = I_{i_0}$，两者合并给出 $[a, \xi]$ 的有限覆盖，即 $\xi \in E$。

**再证 $\xi = b$**。反设 $\xi \lt{} b$。取 $\xi'$ 使 $\xi \lt{} \xi' \lt{} \min\lbrace{}q, b\rbrace{}$，则 $[\xi, \xi'] \subseteq (p, q)$，与 $[a, \xi]$ 的有限覆盖合并得 $\xi' \in E$，与 $\xi = \sup E$ 矛盾。故 $\xi = b \in E$，即 $[a, b]$ 可被有限个成员覆盖。

**另证（致密性定理）**：反设不能有限覆盖。把 $[a, b]$ 等分为 $2^{n-1}$ 个小区间，其中至少有一个不能有限覆盖，取其为 $J_n$，令 $c_n$ 为 $J_n$ 的中点。由 [Bolzano–Weierstrass 定理](#bolzano-weierstrass)，有子列 $c_{n_k} \to \xi \in [a, b]$。取 $I_{i_0} = (p, q) \ni \xi$，则当 $k$ 充分大时 $J_{n_k} \subseteq (p, q)$（因 $\operatorname{diam} J_n \to 0$），被单个开区间覆盖，矛盾。

**三个条件都不能少**：

- **有界**：$[0, +\infty)$ 被 $\lbrace{}(-1, n)\rbrace{}&#95;{n \ge 1}$ 覆盖，但任何有限个的并都是 $(-1, N)$，不含 $[N, +\infty)$。
- **闭**：$(0, 1)$ 被 $\lbrace{}(1/n, 1)\rbrace{}&#95;{n \ge 2}$ 覆盖，但有限并是 $(1/N, 1)$，不含 $(0, 1/N]$。
- **开**：成员若换成闭区间，定理不再成立。例如 $[0, 1]$ 被 $\lbrace{}[0, 1/2]\rbrace{} \cup \lbrace{}[1/n, 1]\rbrace{}&#95;{n \ge 2}$ 覆盖，但任何有限个都盖不住 $(1/2, 1/N)$。

### 3.8 聚点与聚点定理

<details class="callout definition" id="accumulation-point" data-callout="definition" open>
<summary class="callout-title">聚点与孤立点</summary>
<div class="callout-content" markdown="block">

设 $E \subset \mathbb{R}$，$a \in \mathbb{R}$。若对任意 $\delta \gt{} 0$，都存在 $x \in E$、$x \neq a$，使 $x \in (a - \delta, a + \delta)$，则称 $a$ 为 $E$ 的**聚点**。
若 $a \in E$ 且存在 $\delta \gt{} 0$，使 $(a - \delta, a + \delta) \cap E = \lbrace{}a\rbrace{}$，则称 $a$ 为 $E$ 的**孤立点**。

</div>
</details>

有界无限集一定有聚点，这是 B–W 的集合版：

<details class="callout theorem" id="bolzano-weierstrass-accumulation" data-callout="theorem" open>
<summary class="callout-title">聚点定理（Weierstrass）</summary>
<div class="callout-content" markdown="block">

有界无限数集必有聚点。

</div>
</details>

**证明**：取 $E$ 中互不相同的点列 $\lbrace{}x_n\rbrace{}$。它是有界数列，由 [Bolzano–Weierstrass 定理](#bolzano-weierstrass)，存在子列 $x_{n_k} \to \xi$。$\xi$ 的任意邻域都含子列中无穷多个互不相同的点，故 $\xi$ 是 $E$ 的聚点。

**注**：聚点就是某个互异点列的极限，它本身不一定属于 $E$。

### 3.9 完备性的七个等价定理

<details class="callout theorem" id="seven-equivalences" data-callout="theorem" open>
<summary class="callout-title">完备性的七个等价定理</summary>
<div class="callout-content" markdown="block">

下列七条彼此等价，任取一条作公理，其余六条都能推出：

1. **确界原理**：非空有上界的数集必有上确界（对下确界同理）。
2. **单调有界定理**：单调且有界的数列必收敛。
3. **闭区间套定理**：$[a_{n+1}, b_{n+1}] \subset [a_n, b_n]$ 且 $b_n - a_n \to 0$，则有唯一的公共点。
4. **有限覆盖定理**：闭区间的任一开覆盖都有有限子覆盖。
5. **聚点定理**：有界无限数集必有聚点。
6. **Bolzano–Weierstrass 定理**：有界数列必有收敛子列。
7. **Cauchy 收敛准则**：数列收敛 $\iff$ 它是基本列（$\forall \varepsilon \gt{} 0$，$\exists N$，当 $m, n \gt{} N$ 时 $\mid{}x_m - x_n\mid{} \lt{} \varepsilon$）。

</div>
</details>

证明围成一个圈，箭头上的每一步都在正文里有对应的证明：

确界原理 $\Rightarrow$ 单调有界 $\Rightarrow$ 闭区间套 $\Rightarrow$ 有限覆盖 $\Rightarrow$ 聚点定理 $\Rightarrow$ B–W $\Rightarrow$ Cauchy $\Rightarrow$ 确界原理

| 箭头 | 证明位置 |
|---|---|
| 确界原理 $\Rightarrow$ 单调有界 | [§4.7](#monotone-bounded) |
| 单调有界 $\Rightarrow$ 闭区间套 | [§3.3](#nested-intervals) |
| 闭区间套 $\Rightarrow$ 有限覆盖 | [§3.7](#heine-borel) 证法一 |
| 有限覆盖 $\Rightarrow$ 聚点定理 | 下面 |
| 聚点定理 $\Rightarrow$ B–W | 下面 |
| B–W $\Rightarrow$ Cauchy | [§4.12](#cauchy-criterion) 充分性 |
| Cauchy $\Rightarrow$ 确界原理 | 下面 |

§3.8 证的是 B–W $\Rightarrow$ 聚点，方向相反；要让圈闭合，需要的是从有限覆盖出发的那一段。

**有限覆盖 $\Rightarrow$ 聚点定理**：设 $E \subset [a, b]$ 无限且没有聚点。则对每个 $x \in [a, b]$，存在开邻域 $I_x \ni x$，其中至多含 $E$ 的一个点（$x$ 不是聚点，故 $I_x$ 内除 $x$ 外没有 $E$ 的点，至多再算上 $x$ 本身）。$\lbrace{}I_x\rbrace{}&#95;{x \in [a, b]}$ 是 $[a, b]$ 的开覆盖，由有限覆盖定理取出有限个 $I_{x_1}, \dots, I_{x_m}$ 覆盖 $[a, b]$。这有限个邻域合起来至多含 $E$ 的 $m$ 个点，故 $E$ 有限，与 $E$ 无限矛盾。

**聚点定理 $\Rightarrow$ B–W**：设 $\lbrace{}x_n\rbrace{}$ 有界，则其值域 $E = \lbrace{}x_n\rbrace{}$ 也有界。若 $E$ 无限，由聚点定理，$E$ 有聚点 $\xi$；对每个 $k$，$\xi$ 的 $\dfrac{1}{k}$ 邻域含 $E$ 中无穷多个点，故可取下标 $n_k$ 严格递增且 $\mid{}x_{n_k} - \xi\mid{} \lt{} \dfrac{1}{k}$，得 $x_{n_k} \to \xi$。若 $E$ 有限，则某个值在 $\lbrace{}x_n\rbrace{}$ 中出现无穷多次，取这些项构成常子列，同样收敛。

**Cauchy $\Rightarrow$ 确界原理**：设 $E$ 非空、有上界 $b$，取 $a \in E$。令 $a_0 = a$、$b_0 = b$，对 $n \ge 0$ 取中点 $m = \dfrac{a_n + b_n}{2}$：

- 若 $m$ 是 $E$ 的上界，令 $a_{n+1} = a_n$、$b_{n+1} = m$；
- 否则存在 $x \in E$ 使 $x \gt{} m$，令 $a_{n+1} = x$、$b_{n+1} = b_n$。

按取法，$a_n \in E$、$b_n$ 是 $E$ 的上界，且 $b_{n+1} - a_{n+1} \le \dfrac{b_n - a_n}{2}$，故 $b_n - a_n \le \dfrac{b - a}{2^{n}} \to 0$。又 $a_n$ 单调增、$b_n$ 单调减且 $a_n \le b_n$，当 $k \gt{} n$ 时 $a_n \le a_k \le b_k \le b_n$，故 $\mid{}a_k - a_n\mid{} \le b_n - a_n \to 0$，即 $\lbrace{}a_n\rbrace{}$ 是基本列，由 Cauchy 准则收敛，记极限为 $c$；同法 $b_n \to c$。

$c$ 是上界：若 $x \in E$ 且 $x \gt{} c$，取 $n$ 使 $b_n \lt{} x$，与 $b_n$ 是上界矛盾。$c$ 是最小上界：任一上界 $M$ 都满足 $M \ge a_n$，令 $n \to \infty$ 得 $M \ge c$。故 $c = \sup E$。

圈闭合后，从七条中任一条出发沿圈走一圈即可推出其余六条，这就是"等价"的含义。

---

## 4 数列极限

### 4.1 定义与记号

**数列**：按自然数 $1, 2, 3, \dots$ 编号依次排列的一列数 $x_1, x_2, x_3, \dots$，要点是 ① 无穷 ② 依次排列（即定义在 $\mathbb{N}^{&#42;}$ 上的函数$f(n)$）。**单调增**指 $x_n \le x_{n+1}$；**有界**指既有上界又有下界，等价地 $\exists M \gt{} 0,\ \forall n,\ \mid{}x_n\mid{} \le M$。

<details class="callout definition" id="sequence-limit" data-callout="definition" open>
<summary class="callout-title">数列极限</summary>
<div class="callout-content" markdown="block">

$\forall \varepsilon \gt{} 0$，$\exists N \in \mathbb{N}$，只要 $n \gt{} N$ 就有 $\mid{}a_n - l\mid{} \lt{} \varepsilon$，则称 $l$ 为 $\lbrace{}a_n\rbrace{}$ 的极限，记作 $\lim\limits_{n \to \infty} a_n = l$。
几何意义：$n \gt{} N$ 时 $a_n$ 全部落在 $l$ 的 **$\varepsilon$ 邻域** $U(l, \varepsilon) = (l - \varepsilon, l + \varepsilon)$ 内。

</div>
</details>

去掉有限项不改变敛散性，所以极限只约束**尾部**（趋于无穷）。

<details class="callout definition" id="limit-tail" data-callout="definition" open>
<summary class="callout-title">数列极限的等价刻画</summary>
<div class="callout-content" markdown="block">

$\lim\limits_{n \to \infty} a_n = l \iff$ 对 $l$ 的任意 $\varepsilon$ 邻域 $U(l, \varepsilon)$，**只有有限项** $a_n \notin U(l, \varepsilon)$。

</div>
</details>

**如果把"只有有限项在邻域外"改成"有无穷项在邻域外"，对吗？** 
	**不对。** 收敛数列对每个邻域外只有有限项，所以"有无穷项在外"不是收敛的必要条件；它也不充分：$a_n \equiv 0$ 收敛，但取 $l = 1$、$\varepsilon = 1$ 时所有项都在 $U(1, 1)$ 外。无界数列 $n$ 同样满足它（$n \gt{} 2$ 的项全在外），只说明这个条件很弱。

反例：$a_n = (-1)^{n} + \dfrac{1}{n}$，取 $l = 1$、$\varepsilon = \dfrac{1}{2}$。奇数项 $a_{2n-1} = -1 + \dfrac{1}{2n-1} \le 1 - \dfrac{1}{2}$ 全部落在邻域外，有无穷多项；但它不收敛 —— $a_{2n} \to 1$ 而 $a_{2n-1} \to -1$，由极限唯一性 $1 \neq -1$，矛盾。

<details class="callout keypoint" id="limit-negation" data-callout="keypoint" open>
<summary class="callout-title">"不以 $A$ 为极限"怎么写</summary>
<div class="callout-content" markdown="block">

$$\exists \varepsilon \gt{} 0,\ \forall N \in \mathbb{N},\ \exists n \gt{} N,\ |a_n - A| \ge \varepsilon$$

即为上述命题的反命题
判断"不收敛"时不可用 $(-1)^{n}/n$ 作为反例 —— 它是**收敛**的（趋于 $0$）。

</div>
</details>

### 4.2 $\varepsilon$–$N$ 证明的实践

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">$\varepsilon - N$放缩经验（保留）</summary>
<div class="callout-content" markdown="block">

- $\varepsilon$ 尽量**放成一次的**，$N$ 才好找；
- 当"$n \gt{}$ 某值"时成立，**勿忘 $n \in \mathbb{N}$**（写 $N = \lceil \cdot \rceil$ 比写小数稳妥）；
- 证明里写清 $\mid{}a_n - a\mid{} \lt{} \varepsilon$ 的目标式，一步一步凑到它。

</div>
</details>

**例**：$\lim\limits_{n \to \infty} \dfrac{1}{n} = 0$。对 $\forall \varepsilon \gt{} 0$，取 $N = \left\lceil \dfrac{1}{\varepsilon} \right\rceil$，当 $n \gt{} N$ 时 $\left\vert \dfrac{1}{n} - 0 \right\vert = \dfrac{1}{n} \lt{} \varepsilon$。

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">该记住的常见极限</summary>
<div class="callout-content" markdown="block">

$$\lim_{n \to \infty} \sqrt[n]{n} = 1, \qquad \lim_{n \to \infty} \sqrt[n]{k} = 1\ (k \gt{} 0), \qquad \lim_{n \to \infty} \frac{n^{k}}{2^{n}} = 0$$

**思考**：若 $\lim\limits_{n \to \infty} a_n = a$，则 $\lim\limits_{n \to \infty} \dfrac{a_1 + a_2 + \cdots + a_n}{n} = a$。

</div>
</details>

### 4.3 极限的性质

<details class="callout theorem" id="sign-preserving" data-callout="theorem" open>
<summary class="callout-title">保号性</summary>
<div class="callout-content" markdown="block">

设 $\lbrace{}a_n\rbrace{}$ 收敛，$\lim\limits_{n \to \infty} a_n = A \gt{} 0$，则存在 $N$，当 $n \gt{} N$ 时 $a_n \gt{} 0$。

</div>
</details>

**证**：取 $\varepsilon = A$，存在 $N$，当 $n \gt{} N$ 时 $\mid{}a_n - A\mid{} \lt{} \varepsilon = A$，故 $a_n \gt{} A - \varepsilon = 0$。

**推论 1**：$\lbrace{}a_n\rbrace{}$ 收敛于 $A$，若存在 $N$ 使 $n \gt{} N$ 时 $a_n \ge 0$，则 $A \ge 0$。**推论 2**：$\lbrace{}a_n\rbrace{}$ 收敛于 $A \gt{} 0$，则存在 $N$，当 $n \gt{} N$ 时 $a_n \ge \dfrac{A}{2}$。

<details class="callout theorem" id="order-preserving" data-callout="theorem" open>
<summary class="callout-title">保序性</summary>
<div class="callout-content" markdown="block">

设 $\lbrace{}a_n\rbrace{}, \lbrace{}b_n\rbrace{}$ 收敛，极限分别为 $A, B$。若 $A \gt{} B$，则存在 $N$，当 $n \gt{} N$ 时 $a_n \gt{} b_n$。

</div>
</details>

**证**：取 $\varepsilon = \dfrac{A - B}{2} \gt{} 0$。由 $a_n \to A$ 得 $n \gt{} N_1$ 时 $a_n \gt{} A - \varepsilon = \dfrac{A + B}{2}$；由 $b_n \to B$ 得 $n \gt{} N_2$ 时 $b_n \lt{} B + \varepsilon = \dfrac{A + B}{2}$。取 $N = \max\lbrace{}N_1, N_2\rbrace{}$，当 $n \gt{} N$ 时 $b_n \lt{} \dfrac{A+B}{2} \lt{} a_n$。

**推论 3**：$\lbrace{}a_n\rbrace{}, \lbrace{}b_n\rbrace{}$ 收敛于 $A, B$，若存在 $N$ 使 $n \gt{} N$ 时 $a_n \le b_n$，则 $A \le B$。

**思考**：把 $A \gt{} B$ 换成 $A \ge B$，还能得到"存在 $N$，当 $n \gt{} N$ 时 $a_n \ge b_n$"吗？
	**不能**，反例 $a_n = 0,\ b_n = \dfrac{1}{n}$：此时 $A = B = 0$，但 $a_n \lt{} b_n$ 对一切 $n$ 成立。严格的大小关系在取极限后会被"抹平"。

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">$a_n \le b_n$ 推不出 $a_n \le B$</summary>
<div class="callout-content" markdown="block">

已知 $a_n \le b_n\ (n \gt{} N)$、$\lbrace{}a_n\rbrace{} \to A$、$\lbrace{}b_n\rbrace{} \to B$，能得到的只有 $A \le B$；**得不到**"存在 $N$，当 $n \gt{} N$ 时 $a_n \le B$"。
反例：$a_n = b_n = \dfrac{1}{n}$，则 $A = B = 0$，但 $a_n = \dfrac{1}{n} \gt{} 0 = B$ 对一切 $n$ 成立。

</div>
</details>

### 4.4 四则运算与复合

<details class="callout theorem" id="limit-arithmetic" data-callout="theorem" open>
<summary class="callout-title">四则运算法则（何时能拆）</summary>
<div class="callout-content" markdown="block">

$\lim a_n = a$ 与 $\lim b_n = b$ **都存在**时才能拆开运算，而且只对**有限次**运算生效。

- $\lim\limits_{n \to \infty} (k_1 a_n + k_2 b_n) = k_1 a + k_2 b$（线性组合）
- $\lim\limits_{n \to \infty} a_n^{k} = a^{k}$（$k \in \mathbb{N}^{&#42;}$）
- $\lim\limits_{n \to \infty} f(a_n) = f(a)$，其中 $f$ 为多项式（即 $f$ 在 $a$ 处连续）

</div>
</details>

做法：构造一个新序列 $f(a_n)$，逐项用四则运算推（求和符号的运算律见 [∑求和运算律](/notes/qiu-he-yun-suan-lv/)）。

### 4.5 根式与幂的极限

<details class="callout lemma" id="sqrt-limit" data-callout="lemma" open>
<summary class="callout-title">开方保持极限</summary>
<div class="callout-content" markdown="block">

若 $a_n \ge 0$ 且 $\lim\limits_{n \to \infty} a_n = a \ge 0$，则 $\lim\limits_{n \to \infty} \sqrt{a_n} = \sqrt{a}$。

</div>
</details>

**证**：分两种情形。若 $a = 0$，由 $a_n \to 0$，$\forall \varepsilon \gt{} 0$ 当 $n$ 充分大时 $0 \le a_n \lt{} \varepsilon^{2}$，于是 $\sqrt{a_n} \lt{} \varepsilon$。若 $a \gt{} 0$，$n$ 充分大时 $a_n \gt{} \dfrac{a}{2} \gt{} 0$，且

$$|\sqrt{a_n} - \sqrt{a}| = \frac{|a_n - a|}{\sqrt{a_n} + \sqrt{a}} \le \frac{|a_n - a|}{\sqrt{a}} \to 0$$

注意别把取完极限的分母提前代入写成 $\dfrac{0 \cdot \mid{}a_n - a\mid{}}{2\sqrt a}$；要保留上界 $\dfrac{\mid{}a_n - a\mid{}}{\sqrt a}$，再由 $a_n \to a$ 得结论。

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例 1：分子有理化（分子分母同乘分子共轭）</summary>
<div class="callout-content" markdown="block">

求 $\lim\limits_{n \to \infty} n\left(\sqrt{n^{2}+1} - \sqrt{n^{2}-1}\right)$。

</div>
</details>

**解**：

$$\lim_{n \to \infty} n\left(\sqrt{n^{2}+1} - \sqrt{n^{2}-1}\right) = \lim_{n \to \infty} \frac{2n}{\sqrt{n^{2}+1} + \sqrt{n^{2}-1}} = \lim_{n \to \infty} \frac{2}{\sqrt{1+\frac{1}{n^{2}}} + \sqrt{1-\frac{1}{n^{2}}}} = 1$$

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例 2：同除最大底数 $5^{n}$</summary>
<div class="callout-content" markdown="block">

求 $\lim\limits_{n \to \infty} \dfrac{5^{n+1} - (-2)^{n}}{3 \times 5^{n} + 2 \times 3^{n}}$。

</div>
</details>

**解**：分子分母同除最大的底数 $5^{n}$，其余项都趋于 $0$：

$$\lim_{n \to \infty} \frac{5^{n+1} - (-2)^{n}}{3 \times 5^{n} + 2 \times 3^{n}} = \lim_{n \to \infty} \frac{5 - \left(-\frac{2}{5}\right)^{n}}{3 + 2\left(\frac{3}{5}\right)^{n}} = \frac{5}{3}$$

### 4.6 夹逼定理

<details class="callout theorem" id="squeeze" data-callout="theorem" open>
<summary class="callout-title">夹逼定理</summary>
<div class="callout-content" markdown="block">

若存在 $N$，当 $n \gt{} N$ 时 $c_n \le a_n \le b_n$，且 $\lim\limits_{n \to \infty} b_n = \lim\limits_{n \to \infty} c_n = l$，则 $\lim\limits_{n \to \infty} a_n = l$。

</div>
</details>

技巧：可以构造**常数列**来夹逼。常用结论（$a, b \gt{} 0$）：

$$\lim_{n \to \infty} \sqrt[n]{a^{n} + b^{n}} = \max\{a, b\}, \qquad \lim_{n \to \infty} \sqrt[n]{a^{n} + k b^{n}} = \max\{a, b\}\ \ (k \gt{} 0)$$

### 4.7 单调有界定理

<details class="callout theorem" id="monotone-bounded" data-callout="theorem" open>
<summary class="callout-title">单调有界定理</summary>
<div class="callout-content" markdown="block">

单调且有界的数列必有极限。具体地，$\lbrace{}x_n\rbrace{}$ 单调增且有上界时 $\lim\limits_{n \to \infty} x_n = \sup\lbrace{}x_n\rbrace{}$。

</div>
</details>

**证明**：设 $\lbrace{}x_n\rbrace{}$ 单调增且有上界，由 [上确界](#sup-inf-def) 与 [确界原理](#completeness)，记 $a = \sup\lbrace{}x_n\rbrace{}$。对任意 $\varepsilon \gt{} 0$，$a - \varepsilon$ 不再是上界，故存在 $N$ 使 $x_N \gt{} a - \varepsilon$。由单调性，当 $n \gt{} N$ 时 $a - \varepsilon \lt{} x_N \le x_n \le a \lt{} a + \varepsilon$，即 $\mid{}x_n - a\mid{} \lt{} \varepsilon$，故 $x_n \to a$。

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">直观记法</summary>
<div class="callout-content" markdown="block">

用小数表示看：$x_n = m_n + 0.a_1^{(n)} a_2^{(n)} \cdots$。单调增有上界保证整数部分 $m_n$ 最终不再变化；再看小数位，上一位一旦"锁定"，下一位只能从 $\lbrace{}0, 1, \dots, 9\rbrace{}$ 中取，于是逐位锁定出一个小数 —— 它就是上确界。
参见[3.5 实数的小数表示](#decimal-representation)

</div>
</details>

单调有界定理只保证极限存在，不给值 —— $\gamma$ 就是这类量。

#### 4.7.1 例 1：Euler 常数 $\gamma$ 存在

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例 1：Euler 常数 $\gamma$ 存在</summary>
<div class="callout-content" markdown="block">

证明 $\lim\limits_{n \to \infty}\left(1 + \dfrac{1}{2} + \cdots + \dfrac{1}{n} - \ln n\right)$ 存在。

</div>
</details>

**解**：记 $c_n = 1 + \dfrac{1}{2} + \cdots + \dfrac{1}{n} - \ln n$，用不等式 $\dfrac{1}{n+1} \lt{} \ln\!\left(1 + \dfrac{1}{n}\right) \lt{} \dfrac{1}{n}$：

- **单调减**：$c_{n+1} - c_n = \dfrac{1}{n+1} - \ln\!\left(1 + \dfrac{1}{n}\right) \lt{} 0$；
- **有下界**：$\ln n = \sum_{k=1}^{n-1} \ln\!\left(1 + \dfrac{1}{k}\right) \lt{} \sum_{k=1}^{n-1} \dfrac{1}{k} \lt{} 1 + \dfrac{1}{2} + \cdots + \dfrac{1}{n}$，故 $c_n \gt{} 0$。

由 [单调有界定理](#monotone-bounded)，$c_n$ 收敛，其极限记为 **Euler 常数 $\gamma$**。

#### 4.7.2 例 2：递推数列

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例 2：$x_{n+1} = x_n(1 - x_n)$</summary>
<div class="callout-content" markdown="block">

设 $0 \lt{} x_1 \lt{} 1$，证明：(1) $\lbrace{}x_n\rbrace{}$ 收敛；(2) $\lim\limits_{n \to \infty} n x_n = 1$。

</div>
</details>

**解**：

(1) $0 \lt{} x_{n+1} \lt{} x_n \lt{} 1$（因 $0 \lt{} 1 - x_n \lt{} 1$），单调减且有下界 $0$，故收敛；设极限为 $a$，则 $a = a(1 - a) \Rightarrow a = 0$。

(2) 记 $y_n = \dfrac{1}{x_n}$，则 $y_{n+1} = \dfrac{y_n}{1 - x_n}$，于是 $y_{n+1} - y_n = \dfrac{1}{x_n}\left(\dfrac{1}{1 - x_n} - 1\right) = \dfrac{1}{1 - x_n} \longrightarrow 1$。由 [Stolz 定理](#stolz)，$\dfrac{y_n}{n} \to 1$，即 $n x_n \to 1$。

### 4.8 子列

<details class="callout lemma" id="subsequence" data-callout="lemma" open>
<summary class="callout-title">子列继承极限</summary>
<div class="callout-content" markdown="block">

若 $\lim\limits_{n \to \infty} a_n = L$，则 $\lbrace{}a_n\rbrace{}$ 的任何子列也收敛于 $L$。

</div>
</details>

更强的结论（用于"合并"）：

$$\begin{cases} \lim\limits_{n \to \infty} a_{2n} = A \\\\[4pt] \lim\limits_{n \to \infty} a_{2n-1} = A \end{cases} \Longrightarrow \lim_{n \to \infty} a_n = A$$

推广：若对 $r = 0, 1, \dots, p-1$ 都有 $\lim\limits_{n \to \infty} a_{pn+r} = A$，则 $\lim\limits_{n \to \infty} a_n = A$（即按模 $p$ 的完全剩余系分类）。它的逆否用法很实用：只要找到两个子列极限不同（或某个子列发散），就能断定原数列不收敛，见 <a href="#limit-tail">前面 $(-1)^n + 1/n$ 的反例</a>。

### 4.9 Stolz 定理

<details class="callout theorem" id="stolz" data-callout="theorem" open>
<summary class="callout-title">Stolz 定理（离散的洛必达法则）</summary>
<div class="callout-content" markdown="block">

设 $\lbrace{}y_n\rbrace{}$ 严格单调递增且 $\lim\limits_{n \to \infty} y_n = +\infty$。若 $\lim\limits_{n \to \infty} \dfrac{x_n - x_{n-1}}{y_n - y_{n-1}} = a$，则 $\lim\limits_{n \to \infty} \dfrac{x_n}{y_n} = a$，其中 $a$ 可以是有限数，也可以是 $+\infty$ 或 $-\infty$。

</div>
</details>

用差分形式表示 $x_n, y_n$ 凑出已知极限；用无穷大抵消"有限的累加项"。$0/0$ 型与两种证明见 [Stolz定理的证明](/notes/stolz-ding-li-di-zheng-ming/)。

**例**：

$$\lim_{n \to \infty} \frac{\sum_{i=1}^{n} i^{k}}{n^{k+1}} = \lim_{n \to \infty} \frac{(n+1)^{k}}{(n+1)^{k+1} - n^{k+1}} = \frac{1}{k+1}$$

因为分母 $(n+1)^{k+1} - n^{k+1} \sim (k+1)n^{k}$。

### 4.10 无穷小量与无穷大量

<details class="callout lemma" id="infinitesimal" data-callout="lemma" open>
<summary class="callout-title">有界 $\times$ 无穷小 $=$ 无穷小</summary>
<div class="callout-content" markdown="block">

若 $\lim\limits_{n \to \infty} a_n = 0$ 且 $\mid{}b_n\mid{} \le M$，则 $\lim\limits_{n \to \infty} a_n b_n = 0$。

</div>
</details>

同号无穷大量之和仍是无穷大量；无穷大量 $\pm$ 有界量仍是无穷大量（按 $\mid{}a_n\mid{} \to \infty$ 的意义；若 $a_n \to +\infty$ 则 $a_n + b_n \to +\infty$）。

<details class="callout keypoint" id="infinite-large" data-callout="keypoint" open>
<summary class="callout-title">无穷大量 $\neq$ 无界量</summary>
<div class="callout-content" markdown="block">

无穷大量要求 $\mid{}a_n\mid{} \to +\infty$（整条数列都跑向无穷），无界量只要求"没有界"。
例：$n$ 与 $\big((-1)^{n} + 1\big)n$。前者是无穷大量；后者无界（偶数项为 $0$，奇数项为 $2n$），但不是无穷大量。

</div>
</details>

### 4.11 三个"根号型"极限（补充）

<details class="callout example" data-callout="example" open>
<summary class="callout-title">三个"根号型"极限</summary>
<div class="callout-content" markdown="block">

求 $\lim\limits_{n \to \infty} \sqrt[n]{n}$、$\lim\limits_{n \to \infty} \sqrt[n]{n!}$、$\lim\limits_{n \to \infty} \dfrac{\sqrt[n]{n!}}{n}$。

</div>
</details>

**① $\lim\limits_{n \to \infty} \sqrt[n]{n} = 1$**：用 <a href="#amgm">$\mathrm{AM} \ge \mathrm{GM}$</a>，取两个 $\sqrt{n}$ 与 $n - 2$ 个 $1$：

$$\sqrt[n]{n} = \sqrt[n]{\sqrt{n}\cdot\sqrt{n}\cdot 1 \cdots 1} \le \frac{2\sqrt{n} + (n - 2)}{n} = 1 + \frac{2(\sqrt{n} - 1)}{n} \to 1$$

又 $\sqrt[n]{n} \ge 1$，夹逼得极限为 $1$。

**② $\lim\limits_{n \to \infty} \sqrt[n]{n!} = +\infty$**：对 $k \gt{} \frac{n}{2}$ 有 $k \ge \frac{n}{2}$，这样的因子至少 $\frac{n}{2}$ 个，故

$$n! \ge \left(\frac{n}{2}\right)^{n/2} \quad \Longrightarrow \quad \sqrt[n]{n!} \ge \left(\frac{n}{2}\right)^{1/2} \to +\infty$$

**③ $\lim\limits_{n \to \infty} \dfrac{\sqrt[n]{n!}}{n} = \dfrac{1}{e}$**：取对数后用 [Stolz 定理](#stolz)，

$$
\lim_{n \to \infty} \frac{\ln n! - n\ln n}{n} \overset{\text{Stolz}}{=} \lim_{n \to \infty} (n-1)\ln\!\left(1 - \frac{1}{n}\right) = -1
$$

其中用了 $x_n - x_{n-1} = (n-1)\ln\!\left(1 - \dfrac{1}{n}\right)$（$x_n = \ln n! - n \ln n$）。故原极限 $= e^{-1}$。
<a id="radical-limits"></a>

### 4.12 Cauchy 收敛定理

<details class="callout theorem" id="cauchy-criterion" data-callout="theorem" open>
<summary class="callout-title">Cauchy 收敛定理</summary>
<div class="callout-content" markdown="block">

$\lbrace{}x_n\rbrace{}$ 收敛 $\iff$ 对任意 $\varepsilon \gt{} 0$，存在 $N$，当 $m, n \gt{} N$ 时 $\mid{}x_m - x_n\mid{} \lt{} \varepsilon$。

</div>
</details>

**必要性**：设 $x_n \to A$。对 $\varepsilon \gt{} 0$，取 $N$ 使 $n \gt{} N$ 时 $\mid{}x_n - A\mid{} \lt{} \dfrac{\varepsilon}{2}$。则 $m, n \gt{} N$ 时

$$|x_m - x_n| \le |x_m - A| + |A - x_n| \lt{} \varepsilon.$$

**充分性**：取 $\varepsilon = 1$，存在 $N_0$，当 $m \gt{} N_0$ 时 $\mid{}x_m - x_{N_0+1}\mid{} \lt{} 1$，故 $\lbrace{}x_n\rbrace{}$ 有界。由 [Bolzano–Weierstrass 定理](#bolzano-weierstrass)，存在子列 $x_{n_k} \to A$。

对 $\varepsilon \gt{} 0$，取 $N$ 使 $m, n \gt{} N$ 时 $\mid{}x_m - x_n\mid{} \lt{} \dfrac{\varepsilon}{2}$；再取 $k$ 使 $n_k \gt{} N$ 且 $\mid{}x_{n_k} - A\mid{} \lt{} \dfrac{\varepsilon}{2}$。则 $m \gt{} N$ 时

$$|x_m - A| \le |x_m - x_{n_k}| + |x_{n_k} - A| \lt{} \varepsilon,$$

故 $x_n \to A$。

**等价表述**：$\lbrace{}a_n\rbrace{}$ 收敛 $\iff$ $\forall \varepsilon \gt{} 0$，$\exists N$，$\forall n \gt{} N$，$\forall p \in \mathbb{Z}^+$，$\mid{}a_n - a_{n+p}\mid{} \lt{} \varepsilon$。

### 4.13 压缩映射

<details class="callout theorem" id="contraction-mapping" data-callout="theorem" open>
<summary class="callout-title">压缩映射</summary>
<div class="callout-content" markdown="block">

若存在 $r \in (0, 1)$，使 $\mid{}a_n - a_{n-1}\mid{} \le r\mid{}a_{n-1} - a_{n-2}\mid{}$ 对一切 $n \ge 3$ 成立，则 $\lbrace{}a_n\rbrace{}$ 收敛。

</div>
</details>

**证明**：递推得 $\mid{}a_n - a_{n-1}\mid{} \le r^{n-2}\mid{}a_2 - a_1\mid{}$。对 $m \gt{} n$，

$$|a_m - a_n| \le \sum_{k=n+1}^{m}|a_k - a_{k-1}| \le |a_2 - a_1|\sum_{k=n+1}^{m}r^{k-2} \le \frac{r^{n-1}}{1-r}|a_2 - a_1| \to 0,$$

故 $\lbrace{}a_n\rbrace{}$ 是 Cauchy 列，由 [Cauchy 收敛定理](#cauchy-criterion)收敛。

---

## 5 重要极限：$e$

### 5.1 $(1 + \frac{1}{n})^{n}$ 单调有界

<details class="callout theorem" id="e-definition" data-callout="theorem" open>
<summary class="callout-title">$(1+\frac1n)^n$ 收敛</summary>
<div class="callout-content" markdown="block">

序列 $\left(1 + \dfrac{1}{n}\right)^{n}$ 单调递增且有上界，故收敛，记 $\lim\limits_{n \to \infty} \left(1 + \dfrac{1}{n}\right)^{n} = e$。

</div>
</details>

**① 单调增**：把两个序列都作二项式展开

$$\left(1 + \frac{1}{n}\right)^{n} = 1 + 1 + \sum_{k=2}^{n} \frac{1}{k!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right) \cdots \left(1 - \frac{k-1}{n}\right)$$

$$\left(1 + \frac{1}{n+1}\right)^{n+1} = 1 + 1 + \sum_{k=2}^{n} \frac{1}{k!}\left(1 - \frac{1}{n+1}\right)\cdots\left(1 - \frac{k-1}{n+1}\right) + \left(\frac{1}{n+1}\right)^{n+1}$$

逐项比对（因子满足 $1 - \frac{j}{n+1} \gt{} 1 - \frac{j}{n}$，且第二式还多了正项），得 $\left(1 + \frac{1}{n}\right)^{n} \lt{} \left(1 + \frac{1}{n+1}\right)^{n+1}$。

**② 有界**：

$$\left(1 + \frac{1}{n}\right)^{n} \lt{} 1 + 1 + \frac{1}{2!} + \frac{1}{3!} + \cdots + \frac{1}{n!} \lt{} 1 + 1 + \frac{1}{2!} + \frac{1}{3\times2} + \frac{1}{4\times3} + \cdots + \frac{1}{n(n-1)}$$

而 $1 + 1 + \dfrac{1}{2!} + \displaystyle\sum_{k=3}^{n} \frac{1}{k(k-1)} = 2 + \frac{1}{2} + \left(\frac{1}{2} - \frac{1}{n}\right) = 3 - \frac{1}{n} \lt{} 3$，故有上界。

由 [单调有界定理](#monotone-bounded)，极限存在，记为 $e$。

<details class="callout idea" data-callout="idea" open>
<summary class="callout-title">另一个"很惊人的注意力"</summary>
<div class="callout-content" markdown="block">

也可以直接看 $(1 + \frac{1}{n})^{n+1}$：它**单调递减**且有下界 $1$，所以也有极限。两条序列刚好从两侧逼近 $e$（见下）。

</div>
</details>

### 5.2 $e$ 的上下界

<details class="callout theorem" id="e-bounds" data-callout="theorem" open>
<summary class="callout-title">两侧夹住 $e$</summary>
<div class="callout-content" markdown="block">

$$\left(1 + \frac{1}{n}\right)^{n} \lt{} e \lt{} \left(1 + \frac{1}{n}\right)^{n+1}$$

$n$ 越大，所得的界越精确。

</div>
</details>

**证法一（拉格朗日中值定理）**：对 $f(x) = \ln x$ 在 $\left[1, 1 + \dfrac{1}{n}\right]$ 上用中值定理，存在 $\xi \in \left(1, 1 + \dfrac{1}{n}\right)$，使

$$\ln\left(1 + \frac{1}{n}\right) = \frac{1}{\xi}\cdot\frac{1}{n}.$$

由 $1 \lt{} \xi \lt{} 1 + \dfrac{1}{n}$ 得 $\dfrac{n}{n+1} \lt{} \dfrac{1}{\xi} \lt{} 1$，故

$$\frac{1}{n+1} \lt{} \ln\left(1 + \frac{1}{n}\right) \lt{} \frac{1}{n}.$$

乘以 $n$ 得 $\left(1+\frac{1}{n}\right)^n \lt{} e$；乘以 $n+1$ 得 $e \lt{} \left(1+\frac{1}{n}\right)^{n+1}$。

**证法二（初等解法，AM–GM）**：

$$\sqrt[n+1]{\left(1 + \frac{1}{n}\right)^{n} \cdot 1} \le \frac{n\left(1 + \frac{1}{n}\right) + 1}{n+1} = \frac{n+2}{n+1} = 1 + \frac{1}{n+1}$$

两边取 $n+1$ 次方得 $\left(1 + \dfrac{1}{n}\right)^{n} \le \left(1 + \dfrac{1}{n+1}\right)^{n+1}$。对序列 $\left(1 + \dfrac{1}{n}\right)^{n+1}$，先取倒数，再对 $\left(\dfrac{n}{n+1}\right)^{n+1}$ 与一个 $1$（共 $n+2$ 个数）用 AM–GM：

$$\sqrt[n+2]{\left(\frac{n}{n+1}\right)^{n+1} \cdot 1} \le \frac{\frac{n}{n+1}(n+1) + 1}{n+2} = \frac{n+1}{n+2}$$

两边取 $n+2$ 次方再取倒数，得

$$\left(1 + \frac{1}{n}\right)^{n+1} \ge \left(1 + \frac{1}{n+1}\right)^{n+2},$$

说明 $\left(1+\frac1n\right)^{n+1}$ 单调减；两端合并就得到双边不等式。

### 5.3 $e$ 的级数表示

<details class="callout theorem" id="e-series" data-callout="theorem" open>
<summary class="callout-title">$e$ 的级数表示</summary>
<div class="callout-content" markdown="block">

$$e = \lim_{n \to \infty} \sum_{k=0}^{n} \frac{1}{k!}$$

</div>
</details>

**两边夹**：一方面，5.1 的 ② 已证 $\left(1 + \frac{1}{n}\right)^{n} \lt{} \sum_{k=0}^{n} \frac{1}{k!}$，故 $e \le \lim\limits_{n \to \infty} \sum\limits_{k=0}^{n} \frac{1}{k!}$。

另一方面，对**取定**的 $k$，

$$e = \lim_{n \to \infty}\left(1 + 1 + \sum_{i=2}^{n} \frac{1}{i!}\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{i-1}{n}\right)\right) \ge \lim_{n \to \infty}\left(1 + 1 + \sum_{i=2}^{k} \frac{1}{i!}\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{i-1}{n}\right)\right) = \sum_{i=0}^{k} \frac{1}{i!}$$

（最后一步：有限项的极限逐项算出，因子 $\left(1 - \frac{1}{n}\right)\cdots \to 1$。）对 $k$ 取极限并用 [夹逼定理](#squeeze)，得 $e = \sum\limits_{n=0}^{\infty} \dfrac{1}{n!}$。

### 5.4 $e$ 是无理数

<details class="callout theorem" id="e-irrational" data-callout="theorem" open>
<summary class="callout-title">$e$ 是无理数</summary>
<div class="callout-content" markdown="block">

$e$ 不能写成 $\dfrac{p}{q}$（$p, q \in \mathbb{N}$）。

</div>
</details>

**证（反证）**：设 $e = \dfrac{p}{q}$，$p, q \in \mathbb{N}$ 且互质。由 <a href="#e-series">$e$ 的级数表示</a>，

$$e \cdot q! = \underbrace{\left(1 + 1 + \frac{1}{2!} + \cdots + \frac{1}{q!}\right)q!}_{\text{整数}} + \underbrace{\lim_{n \to \infty}\left[\frac{1}{(q+1)!} + \frac{1}{(q+2)!} + \cdots + \frac{1}{(q+n)!}\right]}_{\text{记为 } r}$$

左边 $e\,q! = p\,(q-1)!$ 是整数，前一项也是整数，所以 $r$ 必须是整数。但

$$0 \lt{} r \lt{} \lim_{n \to \infty}\left[\frac{1}{q+1} + \left(\frac{1}{q+1}\right)^{2} + \cdots + \left(\frac{1}{q+1}\right)^{n}\right] \le \frac{1}{q}$$

又 $e \in (2, 3)$ 不是整数，故 $q \ge 2$，从而 $0 \lt{} r \lt{} \dfrac{1}{q} \le \dfrac{1}{2} \lt{} 1$，与"$r$ 是整数"矛盾。故 $e$ 为无理数。

### 5.5 与 $e$ 有关的几个极限

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">与 $e$ 有关的几个极限</summary>
<div class="callout-content" markdown="block">

若 $p_n \gt{} 0$ 是正无穷大量，则 $\lim\limits_{n \to \infty}\left(1 + \dfrac{1}{p_n}\right)^{p_n} = e$。

**证**：由 $\left(1+\frac1n\right)^n \to e$，$\exists N_1$ 使 $n \gt{} N_1$ 时 $\left\vert\left(1+\frac1n\right)^n - e\right\vert \lt{} \varepsilon$；又 $p_n \to +\infty$，$\exists N_2$ 使 $n \gt{} N_2$ 时 $p_n \gt{} N_1$，故 $n \gt{} N_2$ 时 $\left\vert\left(1+\frac{1}{p_n}\right)^{p_n} - e\right\vert \lt{} \varepsilon$。

- $\lim\limits_{n \to \infty}\left(1 + \dfrac{1}{n^{2} + n}\right)^{n} = \lim\limits_{n \to \infty}\left[\left(1 + \dfrac{1}{n^{2}+n}\right)^{n^{2}+n}\right]^{\frac{n}{n^{2}+n}} = e^{0} = 1$；
- $\lim\limits_{n \to \infty} a_n^{b_n} = a^{b}$（$\lim a_n = a \gt{} 0$，$\lim b_n = b$）：由 $\lim\limits_{n \to \infty} e^{b_n \ln a_n} = e^{b \ln a} = a^{b}$；
- $\lim\limits_{x \to \infty}\left(1 + \dfrac{\alpha}{x}\right)^{\beta x} = e^{\alpha\beta}$（函数版推广，见下章）。

</div>
</details>

---

## 6 几个典型函数

$X$ 是**定义域**，$f(X) = \lbrace{}f(x) \mid x \in X\rbrace{}$ 是**值域**，且 $f(X) \subset Y$（$Y$ 为陪域）。复合函数 $y = f(g(x))$ 需满足 $g$ 的值域落在 $f$ 的定义域内。

| 名称 | 定义 | 备注 |
| --- | --- | --- |
| 符号函数 | $\operatorname{sgn} x = 1\ (x\gt{}0),\ 0\ (x=0),\ -1\ (x\lt{}0)$ | 分段常值，$x = 0$ 处不连续 |
| Dirichlet 函数 | $D(x) = 1\ (x \in \mathbb{Q}),\ 0\ (x \in \mathbb{Q}^{c})$ | 每个有理数都是周期，无最小正周期 |
| 双曲正弦/余弦 | $\operatorname{sh} x = \dfrac{e^{x} - e^{-x}}{2}$，$\operatorname{ch} x = \dfrac{e^{x} + e^{-x}}{2}$ | $\operatorname{ch}^{2} x - \operatorname{sh}^{2} x = 1$；$\operatorname{ch}' x = \operatorname{sh} x$，$\operatorname{sh}' x = \operatorname{ch} x$ |

<details class="callout definition" id="periodic-function" data-callout="definition" open>
<summary class="callout-title">周期函数</summary>
<div class="callout-content" markdown="block">

若存在 $T \neq 0$，使 $\forall x \in X$ 都有 $x + T \in X$ 且 $f(x + T) = f(x)$，称 $f$ 为周期函数，$T$ 为一个周期。

</div>
</details>

**周期函数不一定有最小正周期** —— 上表里的 Dirichlet 函数就是现成的例子（$\forall q \in \mathbb{Q}$，$D(x + q) = D(x)$）。

---

## 7 函数极限

### 7.1 定义

<details class="callout definition" id="function-limit" data-callout="definition" open>
<summary class="callout-title">函数极限与去心邻域</summary>
<div class="callout-content" markdown="block">

**空心（去心）邻域**：$(x_0 - \delta, x_0 + \delta) \setminus \lbrace{}x_0\rbrace{}$，记 $U^{\circ}(x_0, \delta)$。
**极限**：$\forall \varepsilon \gt{} 0,\ \exists \delta \gt{} 0$，当 $0 \lt{} \mid{}x - x_0\mid{} \lt{} \delta$ 时 $\mid{}f(x) - L\mid{} \lt{} \varepsilon$，记 $\lim\limits_{x \to x_0} f(x) = L$。

- $\varepsilon$ 任选、$\delta$ 随 $\varepsilon$ 变动，动态地描述"要多小有多小"；
- **不要求 $f$ 在 $x_0$ 处有定义**。

</div>
</details>

**单侧极限**：在 $(x_0, x_0 + \delta)$ 或 $(x_0 - \delta, x_0)$ 上讨论，$\lim\limits_{x \to x_0} f(x) = L \iff \lim\limits_{x \to x_0^{+}} f(x) = \lim\limits_{x \to x_0^{-}} f(x) = L$。

**在无穷远处的极限**：设 $f$ 在 $(-\infty, A) \cup (B, +\infty)$ 上有定义，若 $\forall \varepsilon \gt{} 0,\ \exists M \gt{} 0$，当 $\mid{}x\mid{} \gt{} M$ 时 $\mid{}f(x) - L\mid{} \lt{} \varepsilon$，则记 $\lim\limits_{x \to \infty} f(x) = L$。

### 7.2 Heine 定理

<details class="callout theorem" id="heine" data-callout="theorem" open>
<summary class="callout-title">Heine（海涅）定理</summary>
<div class="callout-content" markdown="block">

$$\lim_{x \to a} f(x) = L \iff \text{对任意 } x_n \to a\ (x_n \neq a)\text{，都有 } \lim_{n \to \infty} f(x_n) = L$$

</div>
</details>

用途：反证极限不存在 —— 只要找出两条趋于 $a$ 的序列 $x_n, x_n'$ 使 $f(x_n)$ 与 $f(x_n')$ 极限不同即可。类比参见[子列继承极限](#subsequence)

### 7.3 性质

<details class="callout theorem" data-callout="theorem" open>
<summary class="callout-title">函数极限的基本性质</summary>
<div class="callout-content" markdown="block">

- **唯一性**：极限存在则唯一。
- **局部有界性**：在某点附近有界（不是整体有界，与 [有界性定理](#boundedness-theorem) 里的"整体有界"对照着看），即 $\exists \delta$，当 $x \in U^{\circ}(x_0, \delta)$ 时 $\mid{}f(x)\mid{} \le M$。
- **无穷小量**：$\lim\limits_{x \to a} f(x) = 0$ 时称 $f$ 为无穷小量，且 $\lim\limits_{x \to a} f(x) = L \iff \lim\limits_{x \to a} (f(x) - L) = 0$。
- **有界 $\times$ 无穷小 $=$ 无穷小**：$x \to a$ 时 $\alpha(x) \to 0$，$h(x)$ 有界，则 $\alpha(x)h(x) \to 0$。
- $\lim\limits_{x \to a} f(x) = \infty \iff \lim\limits_{x \to a} \dfrac{1}{f(x)} = 0$；若 $f(x) \neq 0$，则 $\lim\limits_{x \to a} f(x) = 0 \iff \lim\limits_{x \to a} \dfrac{1}{f(x)} = \infty$。

</div>
</details>

**无界 ≠ 无穷大（函数版）**：无界只说明"没有界"，不能说"趋于无穷大"（数列版的例子见 <a href="#infinite-large">无穷大量 $\neq$ 无界量</a>）。例：$f(x) = \dfrac{1}{x}\sin\dfrac{1}{x}$（$x \to 0$）。取 $x = \dfrac{1}{2n\pi}$ 时 $f(x) = 0$，而取 $x = \dfrac{1}{2n\pi + \pi/2}$ 时 $\mid{}f(x)\mid{} \to +\infty$，所以它无界，但极限不是 $\infty$。

若 $\lim\limits_{x \to a} f(x) = A \neq 0$，则 $f$ 在 $a$ 的某去心邻域内与 $A$ **同号**（取 $\varepsilon = \dfrac{\lvert A \rvert}{2}$）。

<details class="callout theorem" id="function-limit-props" data-callout="theorem" open>
<summary class="callout-title">函数极限的保号性与四则运算</summary>
<div class="callout-content" markdown="block">

- **保号性**：设 $\lim\limits_{x \to a} f(x) = A \gt{} B$，则存在 $\delta \gt{} 0$，当 $x \in U^{\circ}(a, \delta)$ 时 $f(x) \gt{} B$。
- **保序性**：在 $U^{\circ}(a, \delta)$ 上 $f(x) \ge g(x)$，若 $f \to A,\ g \to B$，则 $A \ge B$。
- **四则运算**：各自极限存在时才可拆开，且 $B \neq 0$ 时

$$\lim_{x \to a}(f \pm g) = A \pm B,\quad \lim_{x \to a}(f g) = AB,\quad \lim_{x \to a}\frac{f}{g} = \frac{A}{B}$$

</div>
</details>

**证（保号性）**：取 $\varepsilon = A - B \gt{} 0$，则存在 $\delta$，当 $x \in U^{\circ}(a, \delta)$ 时 $\mid{}f(x) - A\mid{} \lt{} A - B$，故 $f(x) \gt{} B$。

**例 1（多项式型）**：

$$\lim_{x \to 1} \frac{x^{n} - 1}{x^{m} - 1} = \lim_{x \to 1} \frac{x^{n-1} + x^{n-2} + \cdots + 1}{x^{m-1} + x^{m-2} + \cdots + 1} = \frac{n}{m}$$

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例 2：$\varepsilon$–$\delta$</summary>
<div class="callout-content" markdown="block">

用定义证明 $\lim\limits_{x \to 2} x^{2} = 4$。

</div>
</details>

**解**：取 $\mid{}x - 2\mid{} \lt{} 1$，则 $\mid{}x + 2\mid{} \lt{} 5$，于是 $\mid{}x^{2} - 4\mid{} = \mid{}x - 2\mid{}\mid{}x + 2\mid{} \lt{} 5\mid{}x - 2\mid{}$；要它 $\lt{} \varepsilon$ 只需 $\mid{}x - 2\mid{} \lt{} \dfrac{\varepsilon}{5}$，故 $\delta = \min\left\lbrace{}1, \dfrac{\varepsilon}{5}\right\rbrace{}$。记法：**$M$、$N$ 取 $\max$，$\delta$ 取 $\min$。**

### 7.4 夹逼与单调收敛（函数版）

<details class="callout theorem" id="function-squeeze" data-callout="theorem" open>
<summary class="callout-title">函数版的夹逼</summary>
<div class="callout-content" markdown="block">

若在 $U^{\circ}(x_0, \delta)$ 上 $\varphi(x) \le f(x) \le \phi(x)$，且 $\lim\limits_{x \to x_0} \varphi(x) = \lim\limits_{x \to x_0} \phi(x) = A$，则 $\lim\limits_{x \to x_0} f(x) = A$。

</div>
</details>

**例**：$\lim\limits_{x \to \infty} \dfrac{[x]}{x} = 1$。由 $x - 1 \lt{} [x] \le x$，$x \gt{} 0$ 时 $1 - \dfrac{1}{x} \lt{} \dfrac{[x]}{x} \le 1$；$x \lt{} 0$ 时 $1 - \dfrac{1}{x} \gt{} \dfrac{[x]}{x} \ge 1$（除以负数，不等号反向）。两边取极限即得 $1$。

<details class="callout theorem" id="function-monotone" data-callout="theorem" open>
<summary class="callout-title">单调收敛（单侧）</summary>
<div class="callout-content" markdown="block">

$(a - \delta, a)$ 上单调有界 $\Rightarrow \lim\limits_{x \to a^{-}} f(x)$ 存在；$(a, a + \delta)$ 上单调有界 $\Rightarrow \lim\limits_{x \to a^{+}} f(x)$ 存在；$(a, +\infty)$ 上单调有界 $\Rightarrow \lim\limits_{x \to +\infty} f(x)$ 存在。

</div>
</details>

**注意**：双侧不行 —— $f$ 在 $(a - \delta, a + \delta)$ 内单调有界，$\lim\limits_{x \to a} f(x)$ **不一定存在**。例：$f(x) = x\ (0 \lt{} x \lt{} 1)$，$f(x) = 2x\ (1 \le x \lt{} 2)$，在 $x = 1$ 处左右极限分别是 $1$ 与 $2$。

### 7.5 复合函数与变量替换

<details class="callout theorem" id="composite-limit" data-callout="theorem" open>
<summary class="callout-title">复合函数极限</summary>
<div class="callout-content" markdown="block">

设 $\lim\limits_{x \to x_0} g(x) = u_0$，在 $x_0$ 的某去心邻域内 $g(x) \neq u_0$，且 $\lim\limits_{u \to u_0} f(u) = A$，则 $\lim\limits_{x \to x_0} f\big(g(x)\big) = A$。

</div>
</details>

若 $g(x) \equiv u_0$，相当于只求 $f(u_0)$，但极限的本质是去心邻域，此时不能直接代入。常见推论：

- $\lim\limits_{x \to \infty} \operatorname{sgn}\!\left(\dfrac{1}{x^{2}}\right) = \lim\limits_{u \to 0^{+}} \operatorname{sgn}(u) = 1$；
- $\lim\limits_{x \to x_0} f(x) = A \Rightarrow \lim\limits_{x \to x_0} e^{f(x)} = e^{A}$；若 $A \gt{} 0$，则 $\lim\limits_{x \to x_0} \ln f(x) = \ln A$；
- $\lim\limits_{x \to x_0} f(x)^{g(x)} = A^{B}$（$A \gt{} 0$）。

### 7.6 两个重要极限

<details class="callout theorem" id="important-limits" data-callout="theorem" open>
<summary class="callout-title">基本款</summary>
<div class="callout-content" markdown="block">

$$\lim_{x \to 0} \frac{\sin x}{x} = 1, \qquad \lim_{x \to \infty}\left(1 + \frac{1}{x}\right)^{x} = e$$

第二个就是数列 $e = \lim\limits_{n \to \infty}\left(1+\frac{1}{n}\right)^{n}$（见 <a href="#e-definition">$e$ 的定义</a>）的函数版。

</div>
</details>

由此导出的一串极限：

- $\lim\limits_{x \to 0} \dfrac{\arcsin x}{x} = 1$（令 $\arcsin x = t$，即 $x = \sin t$）；
- $\lim\limits_{x \to 0^{+}}\left(1 + \dfrac{1}{x}\right)^{x} = \lim\limits_{t \to +\infty} (1 + t)^{\frac{1}{t}} = e^{\lim\limits_{t \to +\infty} \frac{\ln(1+t)}{t}} = e^{0} = 1$；
- $\lim\limits_{x \to \infty} x^{\frac{1}{x}} = 1$，$\lim\limits_{x \to 0^{+}} x^{x} = 1$。

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">草稿</summary>
<div class="callout-content" markdown="block">

用 $\ln(1 + x) \lt{} x$ 与 $\ln(1 + t) = 2\ln\sqrt{1+t} \lt{} 2(\sqrt{1+t} - 1)$：

$$0 \le \frac{\ln(1+t)}{t} \le \frac{2(\sqrt{1+t} - 1)}{t} = \frac{2}{\sqrt{1+t} + 1} \to 0$$

</div>
</details>

---

## 8 闭区间上连续函数的性质

<details class="callout theorem" id="boundedness-theorem" data-callout="theorem" open>
<summary class="callout-title">有界性定理</summary>
<div class="callout-content" markdown="block">

闭区间 $[a, b]$ 上的连续函数必有界。

</div>
</details>

**证（反证）**：若无界，则对每个 $n$ 存在 $x_n \in [a, b]$ 使 $\mid{}f(x_n)\mid{} \gt{} n$。由 [Bolzano–Weierstrass 定理](#bolzano-weierstrass) 有子列 $x_{n_k} \to \xi \in [a, b]$，由连续性 $f(x_{n_k}) \to f(\xi)$ 有界，与 $\mid{}f(x_{n_k})\mid{} \gt{} n_k \to \infty$ 矛盾。

### 8.1 最值定理

设 $f$ 在 $[a, b]$ 上连续，则 $f([a, b])$ 有上、下确界。以最小值为例，设下确界为 $m$，由 [确界](#sup-inf-def) 的定义，存在 $\lbrace{}x_n\rbrace{} \subset [a, b]$ 使 $m \le f(x_n) \lt{} m + \dfrac{1}{n}$，故 $f(x_n) \to m$。

<details class="callout theorem" id="extreme-value" data-callout="theorem" open>
<summary class="callout-title">最值定理</summary>
<div class="callout-content" markdown="block">

闭区间上的连续函数可取到最大值与最小值。

</div>
</details>

**证**：接上，由 [Bolzano–Weierstrass 定理](#bolzano-weierstrass) 有收敛子列 $x_{n_k} \to \xi$，其中 $\xi \in [a, b]$（闭区间对极限封闭）。由连续性 $f(\xi) = \lim\limits_{k \to \infty} f(x_{n_k}) = m$，即最小值可以取到。上确界同理。

### 8.2 介值定理

<details class="callout theorem" id="intermediate-value" data-callout="theorem" open>
<summary class="callout-title">介值定理</summary>
<div class="callout-content" markdown="block">

若 $f$ 在 $[a, b]$ 上连续，$\eta$ 介于 $f(a)$ 与 $f(b)$ 之间，则存在 $\xi \in [a, b]$，使 $f(\xi) = \eta$。
特别地，若 $f(a)f(b) \lt{} 0$，则存在 $\xi \in (a, b)$ 使 $f(\xi) = 0$（零点存在定理）。

</div>
</details>

**证明思路**：零点情形用二分法，不断把含变号的区间对半缩小，构造 [闭区间套](#nested-intervals)，公共点 $\xi$ 处由连续性得 $f(\xi) = 0$。一般情形对 $g(x) = f(x) - \eta$ 用零点情形。

<details class="callout example" data-callout="example" open>
<summary class="callout-title">奇次多项式必有实根</summary>
<div class="callout-content" markdown="block">

设 $P(x) = a_nx^{n} + \cdots + a_0$，$n$ 为奇数、$a_n \neq 0$。证明 $P$ 有实根。

</div>
</details>

**证明**：不妨设 $a_n \gt{} 0$。则

$$\lim_{x \to -\infty}P(x) = -\infty, \qquad \lim_{x \to +\infty}P(x) = +\infty,$$

故存在 $a \lt{} b$ 使 $P(a) \lt{} 0 \lt{} P(b)$。由 [介值定理](#intermediate-value)，存在 $\xi \in (a, b)$ 使 $P(\xi) = 0$。

<details class="callout example" data-callout="example" open>
<summary class="callout-title">连续自映射的不动点</summary>
<div class="callout-content" markdown="block">

$f$ 在 $[a, b]$ 上连续，且 $f([a, b]) \subseteq [a, b]$。证明存在 $x_0 \in [a, b]$ 使 $f(x_0) = x_0$。

</div>
</details>

**证明**：令 $g(x) = f(x) - x$。由 $f(a) \ge a$、$f(b) \le b$ 得 $g(a) \ge 0 \ge g(b)$。由 [介值定理](#intermediate-value)，存在 $x_0 \in [a, b]$ 使 $g(x_0) = 0$，即 $f(x_0) = x_0$。

**值域**：由 [最值定理](#extreme-value)与介值定理，$f([a, b]) = [m, M]$（$m = M$ 时退化为一点），即闭区间上连续函数的值域是一个闭区间。

### 8.3 振幅与连续性的充要条件

<details class="callout definition" id="oscillation" data-callout="definition" open>
<summary class="callout-title">振幅</summary>
<div class="callout-content" markdown="block">

设 $f$ 在区间 $I$ 上有界，$M_f(I) = \sup f(I)$，$m_f(I) = \inf f(I)$，称

$$\omega_f(I) = M_f(I) - m_f(I)$$

为 $f$ 在 $I$ 上的**振幅**。等价地，$\omega_f(I) = \sup\lbrace{}\mid{}f(x_1) - f(x_2)\mid{} : x_1, x_2 \in I\rbrace{}$。

</div>
</details>

记 $I_\delta = (x_0 - \delta, x_0 + \delta)$。$\delta$ 增大时 $I_\delta$ 变大，故 $\omega_f(I_\delta)$ 关于 $\delta$ 单调不减。若 $f$ 在 $x_0$ 的某邻域内有界，定义

$$\omega_f(x_0) = \lim_{\delta \to 0^{+}}\omega_f(I_\delta).$$

<details class="callout theorem" id="continuity-oscillation" data-callout="theorem" open>
<summary class="callout-title">连续的振幅刻画</summary>
<div class="callout-content" markdown="block">

设 $f$ 在 $x_0$ 的某邻域内有界，则 $f$ 在 $x_0$ 连续 $\iff$ $\omega_f(x_0) = 0$。

</div>
</details>

**必要性**：设 $f$ 在 $x_0$ 连续。对 $\varepsilon \gt{} 0$，存在 $\delta \gt{} 0$，当 $\mid{}x - x_0\mid{} \lt{} \delta$ 时 $\mid{}f(x) - f(x_0)\mid{} \lt{} \varepsilon$。于是对 $x_1, x_2 \in I_\delta$，

$$|f(x_1) - f(x_2)| \le |f(x_1) - f(x_0)| + |f(x_0) - f(x_2)| \lt{} 2\varepsilon,$$

故 $\omega_f(I_\delta) \le 2\varepsilon$。由单调性，$\delta' \le \delta$ 时仍有 $\omega_f(I_{\delta'}) \le 2\varepsilon$；令 $\varepsilon \to 0$ 得 $\omega_f(x_0) = 0$。

**充分性**：设 $\omega_f(x_0) = 0$。对 $\varepsilon \gt{} 0$，存在 $\delta \gt{} 0$ 使 $\omega_f(I_\delta) \lt{} \varepsilon$。对任意 $x \in I_\delta$，因 $x_0 \in I_\delta$，

$$|f(x) - f(x_0)| \le \omega_f(I_\delta) \lt{} \varepsilon,$$

故 $f$ 在 $x_0$ 连续。

---

## 9 无穷小量的比较

### 9.1 三种关系

设 $\alpha(x) \to 0$，$\beta(x) \to 0$，且 $\beta(x) \neq 0$：

- $\lim \dfrac{\alpha}{\beta} = 0$：$\alpha$ 是比 $\beta$ **高阶**的无穷小量；
- $\lim \dfrac{\alpha}{\beta} = c \neq 0$：**同阶**无穷小量；
- $\lim \dfrac{\alpha}{\beta} = 1$：**等价**无穷小量，记 $\alpha \sim \beta$（等价关系，有传递性）。

<details class="callout definition" id="equivalent-infinitesimal" data-callout="definition" open>
<summary class="callout-title">等价的一个刻画</summary>
<div class="callout-content" markdown="block">

设存在小邻域使 $\beta(x) \neq 0$，则 $\alpha(x) \sim \beta(x) \iff \alpha(x) = \beta(x) + o(\beta(x))$。

</div>
</details>

### 9.2 常用等价无穷小（$x \to 0$）

<details class="callout keypoint" id="equivalent-infinitesimals" data-callout="keypoint" open>
<summary class="callout-title">实记常用等价无穷小</summary>
<div class="callout-content" markdown="block">

$$\sin x \sim x \sim \tan x \sim \arcsin x \sim \arctan x \sim e^{x} - 1 \sim \ln(1 + x)$$

$$1 - \cos x \sim \frac{1}{2}x^{2}, \qquad (1 + x)^{a} - 1 \sim ax\ (a \neq 0)$$

$$a^{x} - 1 \sim x\ln a\ (a \gt{} 0,\ a \neq 1), \qquad \log_a (1 + x) \sim \frac{x}{\ln a}, \qquad \ln\!\left(x + \sqrt{1 + x^{2}}\right) \sim x$$

</div>
</details>

### 9.3 替换的规则

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">等价替换只能在"相乘"时用</summary>
<div class="callout-content" markdown="block">

若 $\alpha \sim \beta$，且 $\alpha f$、$\beta f$ 的极限都存在，则 $\lim \alpha f = \lim \beta f$。
**只能在"相乘"时替换**（乘除因子可以换），加减法里替换会丢掉高阶项，出错。

</div>
</details>

### 9.4 $O$ 记号与阶

**$O$ 记号**：$\mid{}\alpha(x)\mid{} \le C\mid{}\beta(x)\mid{}$（$x$ 在某个范围里）记作 $\alpha(x) = O(\beta(x))$。
 $o$ **记号**：

$$
\alpha(x)=o(\beta(x))\quad (x\to a)
$$

意思是：当 $x\to a$ 时，$\alpha(x)$ 相对于 $\beta(x)$ 是“高阶无穷小”，即

$$
\frac{\alpha(x)}{\beta(x)}\to 0.
$$

**$k$ 阶无穷小**：$x \to a$ 时若 $\alpha \sim (x - a)^{k}$，称 $\alpha$ 是 $k$ 阶无穷小。

**同阶的等价写法**：$\dfrac{\beta}{\alpha} \to k \neq 0 \iff \beta = k\alpha + o(\alpha)$。

- 必要：$\dfrac{\beta}{\alpha} \to k$ 时 $\dfrac{\beta - k\alpha}{\alpha} = \dfrac{\beta}{\alpha} - k \to 0$，即 $\beta - k\alpha = o(\alpha)$；
- 充分：$\beta = k\alpha + o(\alpha)$ 时 $\lim \dfrac{\beta}{\alpha} = \lim \dfrac{k\alpha + o(\alpha)}{\alpha} = k$。

---

## 10 常用工具与技巧

### 10.1 $\mathrm{AM} \ge \mathrm{GM}$（柯西归纳法）

<details class="callout theorem" data-callout="theorem" open>
<summary class="callout-title">$\mathrm{AM} \ge \mathrm{GM}$</summary>
<div class="callout-content" markdown="block">

$$\frac{1}{n}\sum_{i=1}^{n} a_i \ \ge\ \sqrt[n]{\prod_{i=1}^{n} a_i} \qquad (a_i \ge 0)$$

</div>
</details>

**证**（对 $n$ 归纳：用"$n-1$ 成立 $\Rightarrow$ $n$ 成立"）：

- $n = 1$ 显然。
- 设 $n - 1$ 时成立。不妨设 $a_1 \le a_2 \le \cdots \le a_n$，记前 $n-1$ 个的算术平均为 $y = \dfrac{1}{n-1}\sum\limits_{i=1}^{n-1} a_i$。由归纳假设与"$a_n$ 最大"得 $a_n \ge y \ge \sqrt[n-1]{a_1 a_2 \cdots a_{n-1}}$。
- 于是

$$\left(\frac{1}{n}\sum_{i=1}^{n} a_i\right)^{n} = \left(y + \frac{a_n - y}{n}\right)^{n} \ge y^{n} + n\,y^{n-1}\frac{a_n - y}{n} = y^{n-1} a_n \ge \prod_{i=1}^{n} a_i$$

第一个不等号用二项式展开：因 $a_n - y \ge 0$，展开式其余各项都非负，只保留前两项。
<a id="amgm"></a>

### 10.2 放缩的经验

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">三条（保留自己的话）</summary>
<div class="callout-content" markdown="block">

① 抛弃常数项（$n \to \infty$ 时常数可忽略）；
② 抛弃"非决定项"（只留起决定作用的项）；
③ 常数 $1$ 的妙用（凑 $\mathrm{AM}$–$\mathrm{GM}$、凑"$1$ 的变形"）。

</div>
</details>

### 10.3 综合例：$\dfrac{(n!)^{\alpha}}{n^{n}}$ 的极限

<details class="callout example" data-callout="example" open>
<summary class="callout-title">综合例：$(n!)^{\alpha}/n^{n}$</summary>
<div class="callout-content" markdown="block">

分别求 $\alpha \gt{} 1$ 与 $\alpha \le 1$ 时的极限。

</div>
</details>

**当 $\alpha \gt{} 1$ 时，极限为 $+\infty$。** 看相邻两项之比：

$$\frac{\frac{((n+1)!)^{\alpha}}{(n+1)^{n+1}}}{\frac{(n!)^{\alpha}}{n^{n}}} = \frac{(n+1)^{\alpha-1}}{\left(1 + \frac{1}{n}\right)^{n}} \longrightarrow \frac{(n+1)^{\alpha-1}}{e} \longrightarrow +\infty$$

比值趋于 $+\infty$，故数列本身趋于 $+\infty$（$\alpha \gt{} 1$ 时分子是 $n$ 的正幂次，压过常数 $e$）。

**当 $\alpha \le 1$ 时，极限为 $0$。** 此时 $(n!)^{\alpha} \le n!$（因 $n! \ge 1$），故

$$0 \le \frac{(n!)^{\alpha}}{n^{n}} \le \frac{n!}{n^{n}}$$

其中 $\dfrac{n!}{n^{n}} = \displaystyle\prod_{k=1}^{n}\frac{k}{n}$，用**配对放缩**：把 $\frac{k}{n}$ 与 $\frac{n-k}{n}$ 配成一对，$\dfrac{k}{n}\cdot\dfrac{n-k}{n} = \dfrac{k(n-k)}{n^{2}} \le \dfrac{1}{4}$。所以 $\dfrac{n!}{n^{n}} \le \left(\dfrac{1}{4}\right)^{\lfloor (n-1)/2 \rfloor}$（$k=n$ 的因子为 $1$，已略去；$n$ 为偶数时中间因子 $\dfrac{n/2}{n} = \dfrac{1}{2} \le 1$，也可以丢掉）。由 [夹逼定理](#squeeze) 与非负性，极限为 $0$。

---

## 11 导数与微分

### 11.1 可导的定义

<details class="callout definition" id="derivative-definition" data-callout="definition" open>
<summary class="callout-title">导数</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $x_0$ 处**可导** $\iff \lim\limits_{\Delta x \to 0} \dfrac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}$ 存在，记为 $f'(x_0)$。
这是一个**双侧**极限，故充要条件是左右导数相等：

$$\lim_{\Delta x \to 0^{+}} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x} = \lim_{\Delta x \to 0^{-}} \frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x}$$

</div>
</details>

**可导的必要条件：连续**。$f$ 在 $x_0$ 处必须 ① 有定义；② $\lim\limits_{x \to x_0^{+}} f(x) = \lim\limits_{x \to x_0^{-}} f(x) = f(x_0)$。反之不成立（$\mid{}x\mid{}$ 在 $0$ 处连续但不可导）。
 
<details class="callout keypoint" id="derivative-continuity-warning" data-callout="keypoint" open>
<summary class="callout-title">导函数不保证连续</summary>
<div class="callout-content" markdown="block">

导函数性质相对于原函数"变差"：$f$ 在 $[a, b]$ 上可导，**$f'(x)$ 不一定也在 $[a, b]$ 上连续**。所以不能默认"求完导还能再对 $f'$ 用连续性的结论"。

</div>
</details>

### 11.2 求导法则

<details class="callout theorem" id="derivative-rules" data-callout="theorem" open>
<summary class="callout-title">四则与链式</summary>
<div class="callout-content" markdown="block">

$$(f \pm g)' = f' \pm g', \qquad (fg)' = f'g + fg', \qquad \left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^{2}}$$

复合：$\dfrac{dy}{dx} = \dfrac{dy}{du}\cdot\dfrac{du}{dx}$，即 $(f(g(x)))' = f'(g(x))\,g'(x)$；多重复合 $\dfrac{dy}{dx} = \dfrac{dy}{du_n}\dfrac{du_n}{du_{n-1}}\cdots\dfrac{du_1}{dx}$（有限项）。参见[莱布尼茨记法](/notes/lai-bu-ni-ci-ji-fa/)

</div>
</details>

推广至有限项、线性组合。链式法则的严格写法需构造辅助函数

$$
\varphi(u(x)) = \begin{cases}
\dfrac{f(u(x)) - f(u(x_0))}{u(x) - u(x_0)}, & u(x) \neq u(x_0) \\\\[6pt]
f'(u(x_0)), & u(x) = u(x_0)
\end{cases}
$$

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">为什么如此构造</summary>
<div class="callout-content" markdown="block">

**防止在 $x_0$ 的邻域内 $u(x) - u(x_0)$ 的零点极多**。
若有理数均为零点，则任意邻域必存在零点，无法避开。
$x \to u$ 映射，$u \to y$ 映射，**由外向内逐层求导**。

</div>
</details>

由 $f^{-1}(f(x)) = x$ 两边对 $x$ 求导得 $\left(f^{-1}\right)'(f(x))\cdot f'(x) = 1$，即

#### 11.2.1 反函数求导

<details class="callout theorem" id="inverse-derivative" data-callout="theorem" open>
<summary class="callout-title">反函数求导</summary>
<div class="callout-content" markdown="block">

设 $y=f(x)\iff x=f^{-1}(y)$，则在 $f'(x)\neq 0$ 且反函数可导时，

$$
\left(f^{-1}\right)'(y) =
\frac{1}{f'(x)} =
\frac{1}{f'\big(f^{-1}(y)\big)}.
$$

</div>
</details>

最常见的例子是 $f(x) = e^{x}$ 与 $f^{-1}(x) = \ln x$。

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">反函数求导最常见的错</summary>
<div class="callout-content" markdown="block">

写成 $\varphi'(x)f'(x) = 1$ **不成立** —— 两边的自变量不是同一个点。正确形式是 $\varphi'(f(x))\,f'(x) = 1$，即"$\varphi'$ 要在 $f(x)$ 那一点取值"。

</div>
</details>

**隐函数求导**：设 $f(x, y) = 0$ 确定了 $x \mapsto y$ 的规则。当 $y$ 难以被 $x$ 显式表示时，把 $y$ 看成 $x$ 的函数、两边对 $x$ 求导，再解出 $y'$，就能研究 $y$ 的变化率（完整演算见 <a href="/notes/lai-bu-ni-ci-ji-fa/#implicit-example-circle">$x^{2}+y^{2}=1$ 的二阶导</a>）。

**对数求导法 / 幂指函数**：对 $y = u(x)^{v(x)}$（$u \gt{} 0$，$u, v$ 可导），取对数 $\ln y = v\ln u$，两边求导得 $\dfrac{y'}{y} = v'\ln u + \dfrac{u'}{u}v$，即

$$y' = u^{v}\left(v'\ln u + \frac{u' v}{u}\right)$$

（等价写法：$y = e^{v \ln u}$，直接对指数求导。）
<a id="logarithmic-derivative"></a>

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">Understand</summary>
<div class="callout-content" markdown="block">

很经典的方法，求类似$x^x$的导数尤为有效

</div>
</details>

### 11.3 反三角函数的导数

以 $\arcsin$ 为例：$y = \arcsin x \iff x = \sin y$，

$$\frac{dy}{dx} = \frac{1}{\frac{dx}{dy}} = \frac{1}{\cos y} = \frac{1}{\cos(\arcsin x)}$$

由 $\sin(\arcsin x) = x$ 与 $\cos(\arcsin x) = \sqrt{1 - x^{2}}$（$y \in (-\pi/2, \pi/2)$ 上 $\cos y \gt{} 0$），得 $(\arcsin x)' = \dfrac{1}{\sqrt{1 - x^{2}}}$。

| 函数 | 导数 | 适用范围 |
| --- | --- | --- |
| $\arcsin x$ | $\dfrac{1}{\sqrt{1 - x^{2}}}$ | $\lvert x \rvert \lt{} 1$ |
| $\arccos x$ | $-\dfrac{1}{\sqrt{1 - x^{2}}}$ | $\lvert x \rvert \lt{} 1$ |
| $\arctan x$ | $\dfrac{1}{1 + x^{2}}$ | $x \in \mathbb{R}$ |
| $\operatorname{arccot} x$ | $-\dfrac{1}{1 + x^{2}}$ | $x \in \mathbb{R}$ |
| $\operatorname{arcsec} x$ | $\dfrac{1}{\lvert x \rvert\sqrt{x^{2} - 1}}$ | $\lvert x \rvert \gt{} 1$ |
| $\operatorname{arccsc} x$ | $-\dfrac{1}{\lvert x \rvert\sqrt{x^{2} - 1}}$ | $\lvert x \rvert \gt{} 1$ |

辅助式：$\cos(\operatorname{arcsec} x) = \dfrac{1}{x}$，$\sin(\operatorname{arcsec} x) = \dfrac{\sqrt{x^{2} - 1}}{\lvert x \rvert}$。三角恒等式备用：[积化和差 和差化积](/notes/ji-hua-he-cha-he-cha-hua-ji/)。
<a id="inverse-trig-derivatives"></a>

### 11.4 由两个重要极限导出的一组极限

<details class="callout keypoint" id="standard-derivative-limits" data-callout="keypoint" open>
<summary class="callout-title">由两个重要极限导出的一组极限</summary>
<div class="callout-content" markdown="block">

$\lim\limits_{x \to 0}\dfrac{\sin x}{x} = 1$（多项式与三角）导出

$$\lim_{x \to 0} \frac{\sin x}{x} = \lim_{x \to 0} \frac{\tan x}{x} = \lim_{x \to 0} \frac{\arcsin x}{x} = \lim_{x \to 0} \frac{\arctan x}{x} = 1, \qquad \lim_{x \to 0} \frac{1 - \cos x}{x^{2}} = \frac{1}{2}$$

$\lim\limits_{x \to \infty}\left(1 + \dfrac{1}{x}\right)^{x} = e$、$\lim\limits_{x \to 0}(1 + x)^{\frac{1}{x}} = e$（指数、对数、幂函数）导出

$$\lim_{x \to 0} \frac{\ln(1 + x)}{x} = \lim_{x \to 0}\ln(1 + x)^{\frac{1}{x}} = 1, \qquad \lim_{x \to 0} \frac{a^{x} - 1}{x} = \ln a, \qquad \lim_{x \to 0} \frac{(1 + x)^{a} - 1}{x} = a$$

后两式的算法是"凑"，统一变量至初等形式：

$$\frac{a^{x} - 1}{x} = \frac{e^{x\ln a} - 1}{x\ln a}\cdot\ln a \longrightarrow \ln a, \qquad \frac{(1 + x)^{a} - 1}{x} = \frac{(1 + x)^{a} - 1}{a\ln(1 + x)}\cdot\frac{a\ln(1 + x)}{x} \longrightarrow a$$

</div>
</details>

### 11.5 函数的连续

<details class="callout definition" id="continuity-definition" data-callout="definition" open>
<summary class="callout-title">连续的定义</summary>
<div class="callout-content" markdown="block">

$f$ 在 $x_0$ 处连续 $\iff \lim\limits_{x \to x_0} f(x) = f(x_0)$，即 $\forall \varepsilon \gt{} 0,\ \exists \delta \gt{} 0$，当 $\mid{}x - x_0\mid{} \lt{} \delta$ 时 $\mid{}f(x) - f(x_0)\mid{} \lt{} \varepsilon$。
三个条件：① $x_0$ 处有定义；② $\lim\limits_{x \to x_0} f(x)$ 存在；③ 二者相等。等价表述：$\lim\limits_{\Delta x \to 0} \Delta y = 0$。

</div>
</details>

连续时极限可入内：$\lim\limits_{x \to x_0} f(g(x)) = f\left(\lim\limits_{x \to x_0} g(x)\right)$。

<details class="callout definition" id="discontinuity-types" data-callout="definition" open>
<summary class="callout-title">间断点及其分类</summary>
<div class="callout-content" markdown="block">

设 $f$ 在 $x_0$ 的某去心邻域内有定义。若 $f$ 在 $x_0$ 不连续（$x_0$ 无定义、极限不存在、或极限不等于 $f(x_0)$），则称 $x_0$ 为 $f$ 的**间断点**。

- **可去间断点**：$\lim\limits_{x \to x_0}f(x)$ 存在，但不等于 $f(x_0)$（或 $f(x_0)$ 无定义）；
- **跳跃间断点**：左右极限都存在但不相等；
- 可去与跳跃合称**第一类间断点**（左右极限都存在）；
- **第二类间断点**：左右极限至少有一个不存在（如无穷间断、振荡间断）。

</div>
</details>

若 $x_0$ 是定义域的孤立点，则 $f$ 在 $x_0$ 处必连续（邻域内只有 $x_0$ 一个点可取），所以孤立点不可能是间断点。又因 $f$ 在 $x_0$ 的去心邻域内有定义，$x_0$ 必是定义域的聚点。

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">间断点 vs 聚点</summary>
<div class="callout-content" markdown="block">

| | 聚点 | 间断点 |
| --- | --- | --- |
| 对象 | 数集 $E$ 与点 $a$ | 函数 $f$ 与点 $x_0$ |
| 条件 | $\forall \delta \gt{} 0$，$(a - \delta, a + \delta)$ 含 $E$ 中异于 $a$ 的点 | $f$ 在 $x_0$ 的某去心邻域内有定义，且 $f$ 在 $x_0$ 不连续（含 $f(x_0)$ 无定义） |
| 属于原集合？ | 不一定，可以不属于 $E$ | 不一定属于定义域（可去间断点可无定义），但一定属于定义域的闭包 |
| 与孤立点的关系 | 非聚点的点可能是孤立点 | 定义域的孤立点处必连续，不可能是间断点 |

间断点必是定义域的聚点，反之不然：聚点处 $f$ 可能连续，也可能 $x_0$ 根本不在定义域内（如 $\operatorname{dom} f = (0, 1)$，$x_0 = 0$ 是聚点，但不是间断点）。

</div>
</details>

区间上连续：在 $(a, b)$ 上连续指每一点连续；在 $[a, b]$ 上连续还要求 $a$ 处右连续、$b$ 处左连续。连续函数全体记

$$C[a, b] = \{f(x) \mid f(x) \text{ 在 } [a, b] \text{ 上连续}\}$$

**单调连续函数的反函数也是连续的**：若 $f$ 在 $(a, b)$ 上单调且连续，则 $f\big((a, b)\big) = (c, d)$，且反函数 $f^{-1}$ 在 $(c, d)$ 上连续。
<a id="monotone-inverse-continuity"></a>

---

## 12 微分

### 12.1 可微与微分

<details class="callout definition" id="differentiability" data-callout="definition" open>
<summary class="callout-title">可微与微分</summary>
<div class="callout-content" markdown="block">

记 $\Delta y = f(x_0 + \Delta x) - f(x_0)$。若存在**与 $\Delta x$ 无关**（只与 $x_0$ 有关）的 $A$，使

$$\Delta y = A\,\Delta x + o(\Delta x)\quad(\Delta x \to 0)$$

则称 $f$ 在 $x_0$ 处**可微**，$A\,\Delta x$ 称为 $f$ 在 $x_0$ 处的**微分**（线性主部），记 $dy\big\vert&#95;{x=x_0}$ 或 $df(x_0)$。
若 $f$ 在区间 $I$ 内处处可微，称 $f$ 为**可微函数**。

</div>
</details>

记 $dx = \Delta x$，但 $dy \neq \Delta y$：$\Delta y - dy = o(\Delta x)$。由定义立刻得到 $dy = f'(x)\,dx$，即 $\dfrac{dy}{dx} = f'(x)$。$A = f'(x_0) \neq 0$ 时 $dy \sim \Delta y$。

### 12.2 可导与可微

<details class="callout theorem" id="differentiable-iff-derivable" data-callout="theorem" open>
<summary class="callout-title">一元函数：可导 $\iff$ 可微</summary>
<div class="callout-content" markdown="block">

$f$ 在 $x_0$ 处可导 $\iff$ $f$ 在 $x_0$ 处可微；此时 $A = f'(x_0)$，$dy = f'(x_0)\,\Delta x$。

</div>
</details>

**证**。**可导 $\Rightarrow$ 可微**：$\dfrac{\Delta y}{\Delta x} \to f'(x_0)$，令 $\alpha = \dfrac{\Delta y}{\Delta x} - f'(x_0) \to 0$，则 $\Delta y = f'(x_0)\Delta x + \alpha \Delta x$，而 $\alpha \Delta x = o(\Delta x)$。
**可微 $\Rightarrow$ 可导**：$\Delta y = A\Delta x + o(\Delta x)$ 两边除以 $\Delta x$，得 $\dfrac{\Delta y}{\Delta x} = A + \dfrac{o(\Delta x)}{\Delta x} \to A$。

**多元不同**：可微 $\Rightarrow$ 可导（各偏导存在），反过来不成立。

### 12.3 微分法则与局部线性化

<details class="callout theorem" id="differential-rules" data-callout="theorem" open>
<summary class="callout-title">微分法则（同求导法则）</summary>
<div class="callout-content" markdown="block">

$$d(u \pm v) = du \pm dv, \qquad d(uv) = v\,du + u\,dv, \qquad d(Cu) = C\,du, \qquad d\!\left(\frac{u}{v}\right) = \frac{v\,du - u\,dv}{v^{2}}\quad(C \text{ 为常数})$$

</div>
</details>

**局部线性化**：$dy$ 代替 $\Delta y$，即 $y - y_0 = f'(x_0)(x - x_0)$。

**近似计算**：$\Delta y\big\vert&#95;{x=x_0} \approx dy\big\vert&#95;{x=x_0}$。

---

## 13 高阶导数与高阶微分

### 13.1 高阶导数

<details class="callout definition" id="higher-derivative" data-callout="definition" open>
<summary class="callout-title">高阶导数</summary>
<div class="callout-content" markdown="block">

$n \ge 2$ 时，$f^{(n)}(x) = \left(f^{(n-1)}(x)\right)'$，记 $\dfrac{d^{n}y}{dx^{n}}$。

</div>
</details>

$m$ 次多项式求 $m+1$ 阶导即得 $0$：$f(x) = a_m x^{m} + \cdots + a_1 x + a_0$ 时 $f^{(m+1)} \equiv 0$。

<details class="callout keypoint" id="nth-derivative-formulas" data-callout="keypoint" open>
<summary class="callout-title">常用 $n$ 阶导</summary>
<div class="callout-content" markdown="block">

$$(x^{\alpha})^{(n)} = \frac{\alpha!}{(\alpha-n)!}x^{\alpha-n} = \binom{\alpha}{n}n!\,x^{\alpha-n}$$

$$(\sin x)^{(n)} = \sin\left(x + \frac{n\pi}{2}\right), \qquad (\cos x)^{(n)} = \cos\left(x + \frac{n\pi}{2}\right)$$

$$(e^{ax})^{(n)} = a^{n}e^{ax}, \qquad (\sin bx)^{(n)} = b^{n}\sin\left(bx + \frac{n\pi}{2}\right)$$

$$y = e^{ax}\sin bx:\quad y^{(n)} = (a^{2} + b^{2})^{\frac{n}{2}}e^{ax}\sin(bx + n\varphi),\qquad \tan\varphi = \frac{b}{a}$$

</div>
</details>

$\alpha$ 为非负整数时 $\dfrac{\alpha!}{(\alpha-n)!} = \alpha(\alpha-1)\cdots(\alpha-n+1)$，$n \gt{} \alpha$ 时为 $0$。

### 13.2 Leibniz 公式

<details class="callout theorem" id="leibniz" data-callout="theorem" open>
<summary class="callout-title">Leibniz 公式</summary>
<div class="callout-content" markdown="block">

若 $f, g$ 都有 $n$ 阶导，则

$$[f(x)g(x)]^{(n)} = \sum_{k=0}^{n}\binom{n}{k}f^{(k)}(x)\,g^{(n-k)}(x)$$

</div>
</details>

类同二项式定理。若 $f$ 是 $m$ 次多项式，则 $k \gt{} m$ 时 $f^{(k)} \equiv 0$，和式只剩前 $m+1$ 项。求商的 $n$ 阶导时写 $\left[\dfrac{f}{g}\right]^{(n)} = \left[f\cdot\dfrac{1}{g}\right]^{(n)}$，把问题转成乘积。

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例：$y = \arctan x$</summary>
<div class="callout-content" markdown="block">

求 $y = \arctan x$ 在 $x = 0$ 处的 $n$ 阶导数。

</div>
</details>

**解**：$y' = \dfrac{1}{1 + x^{2}}$，即 $(1 + x^{2})y' = 1$。两边用 [Leibniz 公式](#leibniz) 求 $n$ 阶导 —— $1 + x^{2}$ 只有三项，得

$$(1 + x^{2})y^{(n+1)} + n\cdot 2x\,y^{(n)} + \frac{n(n-1)}{2}\cdot 2\,y^{(n-1)} = 0$$

令 $x = 0$：$y^{(n+1)}(0) = -n(n-1)\,y^{(n-1)}(0)$。由 $y(0) = 0$、$y'(0) = 1$，偶数阶导在 $0$ 处全为 $0$，奇数阶逐次递推得

$$y^{(2k+1)}(0) = (-1)^{k}(2k)!$$

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">理解：为何如此构造？</summary>
<div class="callout-content" markdown="block">

利用隐函数求导，去掉分式结构，找到递推。很巧妙的变形，绕开了分数求导。

</div>
</details>

### 13.3 高阶微分与形式不变性

**高阶微分**：$d^{n}y = d\left(d^{n-1}y\right)$。两种含义：$d(x^{n}) = nx^{n-1}dx$ 是求微分，$dx^{n} = (dx)^{n}$ 是微分的乘幂。

<details class="callout keypoint" id="higher-differential" data-callout="keypoint" open>
<summary class="callout-title">一阶有形式不变性，高阶没有</summary>
<div class="callout-content" markdown="block">

$dy = f'(x)dx$ 在 $x$ 为自变量时成立，在 $x = \varphi(t)$ 为中间变量时同样成立：$dy = f'(x)\varphi'(t)\,dt$。二阶起不成立，$d^{2}y = f''(x)(dx)^{2}$ 只在 $x$ 为自变量时对。

</div>
</details>

形式不变性的用处：① 积分变量替换；② 求复合微分。

### 13.4 反函数与参数方程

**反函数的高阶导**：$\dfrac{dx}{dy} = \dfrac{1}{f'(x)}$。再对 $y$ 求导时 $x$ 是 $y$ 的函数，要补一个 $\dfrac{dx}{dy}$：

$$\frac{d^{2}x}{dy^{2}} = \frac{d}{dy}\left(\frac{1}{f'(x)}\right) = \frac{d}{dx}\left(\frac{1}{f'(x)}\right)\cdot\frac{dx}{dy} = -\frac{f''(x)}{f'(x)^{3}}$$

<a id="inverse-higher-derivative"></a>

由 $\dfrac{d}{dy} = \dfrac{dx}{dy}\dfrac{d}{dx}$ 逐步凑出该式的记法推导见 [反函数的二阶导](/notes/lai-bu-ni-ci-ji-fa/#inverse-second-derivative)。

**参数方程**：$x = x(t)$，$y = y(t)$ 时 $\dfrac{dy}{dx} = \dfrac{y'(t)\,dt}{x'(t)\,dt} = \dfrac{y'(t)}{x'(t)}$（$x'(t) \neq 0$）。
<a id="parametric-derivative"></a>

二阶导 $\dfrac{d^{2}y}{dx^{2}} = \dfrac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$ 见 [参数方程的二阶导](/notes/lai-bu-ni-ci-ji-fa/#parametric-second-derivative)。

---

## 14 三个病态函数

| 函数 | 连续 | 可导 | 备注 |
| --- | --- | --- | --- |
| $f(x) = e^{-\frac{1}{x}}\ (x \gt{} 0)$，$0\ (x \le 0)$ | $\mathbb{R}$ 上连续 | $\mathbb{R}$ 上无穷次可导 | 各阶导在 $0$ 处为 $0$，但各阶导不恒为 $0$ |
| Dirichlet $D(x)$ | 处处不连续 | 处处不可导 | 非零有理数都是周期，无最小正周期 |
| Thomae $R(x)$ | 无理点连续、有理点不连续 | 处处不可导 | 周期 $1$；无理点处极限为 $0$ |

**$e^{-1/x}$**：$x \gt{} 0$ 时 $f^{(n)}(x) = P_n\!\left(\frac{1}{x}\right)e^{-\frac{1}{x}}$，$P_n$ 为多项式，$P_1(t) = t^{2}$，$P_{n+1}(t) = t^{2}\left(P_n(t) - P_n'(t)\right)$。$t^{m}e^{-t} \to 0$ 给出 $f^{(n)}(0) = 0$，于是它在 $0$ 处的泰勒级数恒为 $0$，与函数本身不符。通项与证明见 [e的负x分之一次方的无穷次可导性](/notes/e-de-fu-x-fen-zhi-yi-ci-fang-de-wu-qiong-ci-ke-dao-xing/)。

**Dirichlet 函数**：$D(x) = 1\ (x \in \mathbb{Q})$，$0\ (x \notin \mathbb{Q})$。$T \in \mathbb{Q}$、$T \neq 0$ 时 $D(x + T) = D(x)$，故每个非零有理数都是周期；**无理数不是周期**（$x$ 与 $x + T$ 的有理性相反）。任一点取有理数列与无理数列逼近，$D$ 的极限分别是 $1$ 与 $0$，故极限处处不存在。

**Thomae 函数**：$R(x) = \dfrac{1}{q}\ (x = \dfrac{p}{q}\ \text{既约},\ q \gt{} 0)$，$0\ (x \notin \mathbb{Q})$。分母越大值越小，所以有理点的稠密不破坏它在无理点收敛到 $0$。无理点处也不可导：差商沿无理方向为 $0$，沿有理方向无界。证明见 [Thomae 函数的连续性](/notes/thomae-han-shu-de-lian-xu-xing/)。

---

## 15 中值定理

### 15.1 Fermat 定理

<details class="callout theorem" id="fermat-theorem" data-callout="theorem" open>
<summary class="callout-title">Fermat 定理</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $x_0$ 点及附近有定义、在 $x_0$ 处可微。若 $x_0$ 为极值点，则 $f'(x_0) = 0$。

</div>
</details>

只要求 $x_0$ 处可导，不涉及邻域内导函数是否连续。

<details class="callout keypoint" id="stationary-point" data-callout="keypoint" open>
<summary class="callout-title">极值点与驻点</summary>
<div class="callout-content" markdown="block">

极值点 $\Rightarrow$ 驻点，反之不成立。极小值可能大于极大值；极大值不一定是最大值，极小值不一定是最小值。
$f'(x_0) = 0$ 的点 $x_0$ 称**驻点**（稳定点）。

</div>
</details>

**证明**：不妨设 $x_0$ 为极大值点。则存在 $\delta \gt{} 0$，当 $0 \lt{} \mid{}\Delta x\mid{} \lt{} \delta$ 时 $f(x_0 + \Delta x) \le f(x_0)$。于是

$$
f'_+(x_0) = \lim_{\Delta x \to 0^{+}}\frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x} \le 0, \qquad
f'_-(x_0) = \lim_{\Delta x \to 0^{-}}\frac{f(x_0 + \Delta x) - f(x_0)}{\Delta x} \ge 0.
$$

因 $f'(x_0)$ 存在，左右导数相等，故 $f'(x_0) = 0$。极小值同理。

### 15.2 Rolle 中值定理

<details class="callout theorem" id="rolle-theorem" data-callout="theorem" open>
<summary class="callout-title">Rolle 定理</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $[a, b]$ 连续、在 $(a, b)$ 可导，且 $f(a) = f(b)$，则 $\exists c \in (a, b)$，使 $f'(c) = 0$。

</div>
</details>

### 15.3 Rolle 定理的例题

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例 1：$5x^{4} - 4x + 1 = 0$</summary>
<div class="callout-content" markdown="block">

证明该方程在 $(0, 1)$ 内至少有一个根。

</div>
</details>

**证明**：令 $f(x) = x^{5} - 2x^{2} + x + C$，则 $f'(x) = 5x^{4} - 4x + 1$。取 $C$ 使 $f(0) = 0$，则 $f(1) = 1 - 2 + 1 = 0$。由 [Rolle 定理](#rolle-theorem)，$\exists c \in (0, 1)$，使 $f'(c) = 0$，即 $5c^{4} - 4c + 1 = 0$。

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例 2：$f(c) + cf'(c) = 0$</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $[0, 1]$ 连续、在 $(0, 1)$ 可导，$f(1) = 0$，求证 $\exists c \in (0, 1)$，$f(c) + cf'(c) = 0$。
结论等价于 $(xf(x))'\big\vert&#95;{x=c} = 0$。

</div>
</details>

**证明**：令 $F(x) = xf(x)$，则 $F'(x) = f(x) + xf'(x)$。又 $F(0) = 0$、$F(1) = f(1) = 0$。由 Rolle 定理，$\exists c \in (0, 1)$，使 $F'(c) = 0$，即 $f(c) + cf'(c) = 0$。

<details class="callout example" data-callout="example" open>
<summary class="callout-title">例 3：至多 $n$ 个实根</summary>
<div class="callout-content" markdown="block">

$P_n(x) = a_nx^{n} + a_{n-1}x^{n-1} + \cdots + a_0$（$a_n \neq 0$）不能有 $n + 1$ 个不同实根。

</div>
</details>

**证明**：$P_n^{(n)}(x) = n!\,a_n \neq 0$。若 $P_n$ 有 $n + 1$ 个不同实根 $x_1 \lt{} \cdots \lt{} x_{n+1}$，反复使用 Rolle 定理，可得 $P_n^{(n)}(x)$ 至少有一个实根，与 $P_n^{(n)}(x) \equiv n!\,a_n \neq 0$ 矛盾。

### 15.4 Lagrange 中值定理

<details class="callout theorem" id="lagrange-mvt" data-callout="theorem" open>
<summary class="callout-title">Lagrange 中值定理</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $[a, b]$ 连续、在 $(a, b)$ 可导，则 $\exists c \in (a, b)$，使

$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

</div>
</details>

**证明**：令 $F(x) = f(x) - \dfrac{f(b) - f(a)}{b - a}(x - a)$，则 $F(a) = F(b)$，由 [Rolle 定理](#rolle-theorem) 得 $F'(c) = 0$，即 $f'(c) = \dfrac{f(b) - f(a)}{b - a}$。

**有限增量形式**：$f(b) - f(a) = f'(c)(b - a)$，或写为 $c = a + \theta(b - a)$（$\theta \in (0, 1)$），或

$$f(x + \Delta x) - f(x) = f'(x + \theta\Delta x)\,\Delta x.$$

**常数定理**：$f'(x) \equiv 0 \Rightarrow f(x) \equiv C$。

<details class="callout keypoint" id="monotone-by-derivative" data-callout="keypoint" open>
<summary class="callout-title">单调性与导数的符号</summary>
<div class="callout-content" markdown="block">

$f'(x) \ge 0 \Rightarrow f$ 单调增；$f'(x) \le 0 \Rightarrow f$ 单调减；$f'(x) \gt{} 0 \Rightarrow$ 严格增；$f'(x) \lt{} 0 \Rightarrow$ 严格减。
严格增**不要求** $f' \gt{} 0$：$y = x^{3}$ 严格增，但 $f'(0) = 0$。

</div>
</details>

### 15.5 导数不等式：$\mid{}f'\mid{} \le C\mid{}f\mid{}$ 型

<details class="callout example" data-callout="example" open>
<summary class="callout-title">题型：$\mid{}f'\mid{} \le C\mid{}f\mid{}$</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $[0, 1]$ 连续、在 $(0, 1)$ 可导、$f(0) = 0$。
(1) 若 $\mid{}f'(x)\mid{} \le \mid{}f(x)\mid{}$，证明 $f(x) \equiv 0$；
(2) 若 $\mid{}f'(x) + f(x)\mid{} \le \mid{}f(x)\mid{}$，证明 $f(x) \equiv 0$。

</div>
</details>

**(1) 证明**：令 $F(x) = \dfrac{f^{2}(x)}{e^{2x}}$，则

$$F'(x) = \frac{2f(x)\left(f'(x) - f(x)\right)}{e^{2x}}.$$

由 $\mid{}f'(x)\mid{} \le \mid{}f(x)\mid{}$ 得 $f(x)f'(x) \le \mid{}f(x)\mid{}\mid{}f'(x)\mid{} \le f^{2}(x)$，故 $f(x)\left(f'(x) - f(x)\right) \le 0$，即 $F'(x) \le 0$。又 $F(0) = 0$、$F(x) \ge 0$，故 $F(x) \equiv 0$，$f(x) \equiv 0$。

**(2) 证明**：由题设平方得 $(f' + f)^{2} \le f^{2}$，即 $f'^{2} + 2ff' \le 0$，故 $ff' \le -\dfrac{f'^{2}}{2} \le 0$。令 $g(x) = f^{2}(x)$，则 $g'(x) = 2f(x)f'(x) \le 0$；又 $g(0) = 0$、$g(x) \ge 0$，故 $g(x) \equiv 0$，$f(x) \equiv 0$。

**(2) 另一构造**：由 $\mid{}f' + f\mid{} \le \mid{}f\mid{}$ 得 $\mid{}f'\mid{} \le \mid{}f' + f\mid{} + \mid{}f\mid{} \le 2\mid{}f\mid{}$，于是 $f(x)f'(x) \le 2f^{2}(x)$。令 $F(x) = \dfrac{f^{2}(x)}{e^{4x}}$，则 $F'(x) = \dfrac{2f(x)\left(f'(x) - 2f(x)\right)}{e^{4x}} \le 0$，同理 $F(x) \equiv 0$。

<details class="callout keypoint" id="auxiliary-function-constructions" data-callout="keypoint" open>
<summary class="callout-title">辅助函数</summary>
<div class="callout-content" markdown="block">

1. $\left[e^{x}f(x)\right]' = e^{x}\left(f(x) + f'(x)\right)$
2. $\left[\dfrac{f(x)}{e^{x}}\right]' = \dfrac{f'(x) - f(x)}{e^{x}}$
3. $\left[xf(x)\right]' = f(x) + xf'(x)$
4. $\left[e^{\lambda x}f(x)\right]' = e^{\lambda x}\left(\lambda f(x) + f'(x)\right)$
5. $\left[\dfrac{f(x)}{e^{\lambda x}}\right]' = \dfrac{f'(x) - \lambda f(x)}{e^{\lambda x}}$
6. $\left[\dfrac{f(x)}{x}\right]' = \dfrac{xf'(x) - f(x)}{x^{2}}$

</div>
</details>

### 15.6 综合例：$f''(\eta) = f(\eta)$

<details class="callout example" data-callout="example" open>
<summary class="callout-title">2023期中数学分析试题</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $[0, 1]$ 二阶可导，且 $\lim\limits_{x \to 0^{+}}\dfrac{f(x)}{x} = 1$、$\lim\limits_{x \to 1^{-}}\dfrac{f(x)}{x - 1} = 2$。求证 $\exists \eta \in [0, 1]$，使 $f''(\eta) = f(\eta)$。

</div>
</details>

**分析**：由极限存在得 $f(0) = 0$、$f(1) = 0$；由导数定义得 $f'(0) = 1$、$f'(1) = 2$。又 $x \to 0^{+}$ 时 $f(x)/x \to 1 \gt{} 0$，故 $x \gt{} 0$ 充分小时 $f(x) \gt{} 0$；$x \to 1^{-}$ 时 $f(x)/(x - 1) \to 2 \gt{} 0$ 而 $x - 1 \lt{} 0$，故 $x \lt{} 1$ 且充分接近 $1$ 时 $f(x) \lt{} 0$。因此 $f$ 在 $(0, 1)$ 内取得负的最小值，设最小值点为 $c$，则 $f(c) \lt{} 0$、$f'(c) = 0$。

**证明**：令 $F(x) = f(x) + f'(x)$，则

$$F(0) = f(0) + f'(0) = 1, \qquad F(1) = f(1) + f'(1) = 2, \qquad F(c) = f(c) + f'(c) = f(c) \lt{} 0.$$

令 $G(x) = e^{-x}F(x)$，则 $G(0) = 1$、$G(c) \lt{} 0$、$G(1) = \dfrac{2}{e}$。由[介值定理](#intermediate-value)，$\exists \theta \in (0, c)$，使 $G(\theta) = \dfrac{2}{e} = G(1)$；再由 Rolle 定理，$\exists \eta \in (\theta, 1)$，使 $G'(\eta) = 0$。而 $G'(x) = e^{-x}\left(F'(x) - F(x)\right)$，故 $F'(\eta) - F(\eta) = 0$，即 $f'(\eta) + f''(\eta) - f(\eta) - f'(\eta) = 0$，得 $f''(\eta) = f(\eta)$。

<details class="callout understand" data-callout="understand" open>
<summary class="callout-title">理解</summary>
<div class="callout-content" markdown="block">

中值定理是对下一阶导数的性质描写。利用 $F(x) = f(x) + f'(x)$，有 $F'(x) = f'(x) + f''(x)$，再乘 $e^{-x}$ 统一变量，得到 $f''(\eta) = f(\eta)$。若不这样操作，无法得到统一的 $\eta$。构造 $f(x) - f'(x)$ 也可类似处理，核心是乘一个具体函数来统一导数关系。

</div>
</details>

### 15.7 广义 Rolle 定理

<details class="callout theorem" id="generalized-rolle" data-callout="theorem" open>
<summary class="callout-title">广义 Rolle 定理</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $\mathbb{R}$ 上可导，且 $\lim\limits_{x \to +\infty}f(x) = \lim\limits_{x \to -\infty}f(x) = A$ 存在，则 $\exists \xi \in \mathbb{R}$，$f'(\xi) = 0$。

</div>
</details>

**证明**：① 若 $f(x) \equiv A$，则 $f'(x) = 0$ 恒成立。

② 若 $f(x) \not\equiv A$，则存在 $x_0$ 使 $f(x_0) \neq A$，不妨设 $f(x_0) \gt{} A$。取 $\varepsilon = \dfrac{f(x_0) - A}{2} \gt{} 0$，由双侧极限定义，存在 $M \gt{} \mid{}x_0\mid{}$，当 $\mid{}x\mid{} \ge M$ 时 $\mid{}f(x) - A\mid{} \lt{} \varepsilon$。于是

$$f(-M) \lt{} A + \varepsilon \lt{} f(x_0), \qquad f(M) \lt{} A + \varepsilon \lt{} f(x_0).$$

由[介值定理](#intermediate-value)，存在 $x_2 \in (-M, x_0)$、$x_1 \in (x_0, M)$，使 $f(x_2) = f(x_1) = A + \varepsilon$。在 $[x_2, x_1]$ 上用 Rolle 定理，即得 $\exists \xi \in (x_2, x_1)$，$f'(\xi) = 0$。

### 15.8 导函数的介值定理（达布定理）

<details class="callout theorem" id="darboux" data-callout="theorem" open>
<summary class="callout-title">达布定理</summary>
<div class="callout-content" markdown="block">

设 $f(x)$ 在 $[a, b]$ 上可导。若 $\lambda$ 介于 $f'(a)$ 与 $f'(b)$ 之间，则 $\exists \xi \in (a, b)$，使 $f'(\xi) = \lambda$。
特别地，若 $f'(a) \lt{} 0 \lt{} f'(b)$，则 $\exists \xi \in (a, b)$，$f'(\xi) = 0$。

</div>
</details>

**证明**：构造 $F(x) = f(x) - \lambda x$。设 $f'(a) \lt{} \lambda \lt{} f'(b)$，则 $F'(a) = f'(a) - \lambda \lt{} 0$、$F'(b) = f'(b) - \lambda \gt{} 0$。由单侧导数符号可知 $F$ 在端点附近小于端点值，故最小值不能在端点取得，只能在内部某点 $c \in (a, b)$ 取得。由 [Fermat 定理](#fermat-theorem)，$F'(c) = 0$，即 $f'(c) = \lambda$。

### 15.9 导数极限定理

<details class="callout theorem" id="derivative-limit-theorem" data-callout="theorem" open>
<summary class="callout-title">导数极限定理</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $x_0$ 的某邻域内连续、在去心邻域内可导，且 $\lim\limits_{x \to x_0}f'(x)$ 存在，则 $f$ 在 $x_0$ 处可导，且 $f'(x_0) = \lim\limits_{x \to x_0}f'(x)$。

</div>
</details>

**证明**：对左导数，由 Lagrange 中值定理，存在 $\xi \in (x_0 - \delta, x_0)$，使 $f'(\xi) = \dfrac{f(x_0) - f(x_0 - \delta)}{\delta}$。令 $\delta \to 0^{+}$，则 $\xi \to x_0^{-}$，故 $f'&#95;-(x_0) = \lim\limits_{x \to x_0^{-}}f'(x)$；同理 $f'&#95;+(x_0) = \lim\limits_{x \to x_0^{+}}f'(x)$。因双侧导数极限存在且相等，故 $f'(x_0)$ 存在且等于 $\lim\limits_{x \to x_0}f'(x)$。

### 15.10 导函数无第一类间断点

<details class="callout corollary" id="no-first-kind-discontinuity" data-callout="corollary" open>
<summary class="callout-title">导函数没有第一类间断点</summary>
<div class="callout-content" markdown="block">

若 $f(x)$ 在 $[a, b]$ 上可导，则 $f'(x)$ 在 $[a, b]$ 上不存在第一类间断点；特别地，导函数没有可去间断点。

</div>
</details>

**证明**：若存在可去间断点，由 [导数极限定理](#derivative-limit-theorem)，$f'$ 在该点连续，矛盾。若存在跳跃间断点 $x_0$，设

$$\lim_{x \to x_0^{-}}f'(x) = A, \qquad \lim_{x \to x_0^{+}}f'(x) = B, \qquad A \neq B.$$

由 [达布定理](#darboux)，$f'$ 在 $x_0$ 两侧区间内具有介值性，不能只取接近 $A$ 与接近 $B$ 的两组值而跳过中间值，矛盾。

注意：不能简单说"导函数单调 $\Rightarrow$ 连续"。正确逻辑是导函数有达布介值性，若它单调则不能有跳跃间断，故连续。

### 15.11 导函数的单侧极限与单侧导数

**左极限** $\lim\limits_{x \to x_0^{-}}f'(x)$ 与**左导数** $\lim\limits_{x \to x_0^{-}}\dfrac{f(x) - f(x_0)}{x - x_0}$ 是两个不同的对象。

$f(x)$ 在 $x_0$ 处连续、在去心邻域内可导，且 $\lim\limits_{x \to x_0^{-}}f'(x)$ 存在时：由 Lagrange 中值定理，存在 $c \in (x_0 - \delta, x_0)$，使 $f'(c) = \dfrac{f(x_0) - f(x_0 - \delta)}{\delta}$。令 $\delta \to 0^{+}$，则 $c \to x_0^{-}$，得

$$\lim_{c \to x_0^{-}}f'(c) = \lim_{\delta \to 0^{+}}\frac{f(x_0) - f(x_0 - \delta)}{\delta} = f'_-(x_0).$$

<details class="callout keypoint" id="one-sided-derivative-limit" data-callout="keypoint" open>
<summary class="callout-title">左导数与左极限</summary>
<div class="callout-content" markdown="block">

左导数存在 $\Leftarrow$ 左极限存在，反之不成立：原函数的左导数存在，且等于导函数的左极限；右导数同理。反过来由左导数推不出导函数的左极限存在。

</div>
</details>

### 15.12 逻辑关系

- 可导 $\Rightarrow$ 函数本身连续。
- [达布定理](#darboux) $\Rightarrow$ 导函数有介值性 $\Rightarrow$ 导函数无第一类间断点。
- [导数极限定理](#derivative-limit-theorem) $\Rightarrow$ 导函数无可去间断点。
- 可导 $\Rightarrow$ 导函数无无穷间断点。
- 导函数单调且有达布介值性 $\Rightarrow$ 导函数连续。

<div class="mermaid">
graph TD
    classDef thm fill:#2b3a4a,stroke:#4a6b8c,stroke-width:2px,color:#fff;
    classDef darboux fill:#3a2b4a,stroke:#6c4a8c,stroke-width:2px,color:#fff;
    classDef disc fill:#4a2b2b,stroke:#8c4a4a,stroke-width:2px,color:#fff;

    F[费马定理] --> R[罗尔定理]
    R --> L[拉格朗日中值定理]
    L --> C[柯西中值定理]

    R --> GR[广义罗尔定理]

    L --> DLT[导数极限定理]
    L --> ODLT[单侧导数极限定理]

    ODLT -->|双侧连续<br/>左右极限相等| DLT

    F --> DB[达布定理<br/>导数介值定理]

    DB -.-> D1
    DLT -.-> D1
    ODLT -.-> D1

    D1[第一类 / 可去间断点<br/>导函数不存在]
    D1 --- D2[无穷间断点<br/>导函数不存在]
    D2 --- D3[振荡间断点<br/>可能存在]

    class F,R,GR,L,C,DLT,ODLT thm;
    class DB darboux;
    class D1,D2,D3 disc;
</div>

---

## 16 泰勒公式

### 16.1 带 Lagrange 余项的 Taylor 公式

<details class="callout theorem" id="taylor-lagrange" data-callout="theorem" open>
<summary class="callout-title">Taylor 公式（Lagrange 余项）</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $[a, b]$ 上有直到 $n + 1$ 阶导数，$x_0 \in [a, b]$，则对任意 $x \in [a, b]$，存在 $\xi$ 介于 $x$ 与 $x_0$ 之间，使

$$f(x) = \sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x - x_0)^{k} + \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - x_0)^{n+1}$$

</div>
</details>

$n = 0$ 时即 $f(x) = f(x_0) + f'(\xi)(x - x_0)$，就是 [Lagrange 中值定理](#lagrange-mvt)。$n = 1$ 时

$$f(x) = f(x_0) + f'(x_0)(x - x_0) + \frac{f''(\xi)}{2}(x - x_0)^{2},$$

16.2 与 16.4 用到的都是这个二阶形式。

### 16.2 导数估计：$2A + \frac{B}{2}$

<details class="callout example" data-callout="example" open>
<summary class="callout-title">导数估计：$2A + \frac{B}{2}$</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $[0, 1]$ 上有二阶导数，且 $\mid{}f(x)\mid{} \le A$、$\mid{}f''(x)\mid{} \le B$，求证

$$|f'(x)| \le 2A + \frac{B}{2}.$$

</div>
</details>

**先试单点展开（不可行）**：固定 $x_0 \in (0, 1)$，对 $x \ne x_0$ 用二阶 Taylor 公式，

$$f(x) = f(x_0) + f'(x_0)(x - x_0) + \frac{f''(\xi)}{2}(x - x_0)^{2}.$$

移项取绝对值：

$$|f(x)| \ge |f'(x_0)|\,|x - x_0| - \left(|f(x_0)| + \frac{B}{2}|x - x_0|^{2}\right).$$

记 $h = \mid{}x - x_0\mid{}$，由 $\mid{}f\mid{} \le A$ 得

$$|f'(x_0)| \le \frac{2A}{h} + \frac{B}{2}h.$$

这个不等式对每个可取的 $h$ 都成立，但 **$[0, 1]$ 上 $h = \mid{}x - x_0\mid{} \le \max\lbrace{}x_0, 1 - x_0\rbrace{}$，这个上界在端点附近可以任意小**，右端的最小点 $h^{&#42;} = 2\sqrt{A/B}$ 不一定落在可取范围内（$h^{&#42;} \gt{} 1$ 时固然取不到；即使 $h^{&#42;} \le 1$，$x_0$ 靠近端点时也取不到）。所以这条路在有限区间上走不通。

**正确做法：在两端点展开，相减消去一次项。**

$$f(0) = f(x_0) - f'(x_0)x_0 + \frac{1}{2}f''(\xi_1)x_0^{2},$$

$$f(1) = f(x_0) + f'(x_0)(1 - x_0) + \frac{1}{2}f''(\xi_2)(1 - x_0)^{2}.$$

两式相减，$f(x_0)$ 抵消：

$$f(1) - f(0) = f'(x_0) + \frac{1}{2}\left[f''(\xi_2)(1 - x_0)^{2} - f''(\xi_1)x_0^{2}\right].$$

于是

$$|f'(x_0)| \le |f(1) - f(0)| + \frac{B}{2}\left[(1 - x_0)^{2} + x_0^{2}\right] \le 2A + \frac{B}{2},$$

最后一步用 $(1 - x_0)^{2} + x_0^{2} = 2\left(x_0 - \dfrac{1}{2}\right)^{2} + \dfrac{1}{2} \le 1$。$x_0$ 任意，故结论对 $[0, 1]$ 上每点成立。
<a id="derivative-bound-two-points"></a>

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">一次项相减</summary>
<div class="callout-content" markdown="block">

两次展开的一次项系数是 $-x_0$ 与 $1 - x_0$，相减得 $1$，$f'(x_0)$ 被单独留下；二次项则由 $B$ 控制。

</div>
</details>

### 16.3 反例：Taylor 多项式全为零

<details class="callout example" data-callout="example" open>
<summary class="callout-title">反例：Taylor 多项式全为零</summary>
<div class="callout-content" markdown="block">

若 $f$ 在 $x_0$ 处的任意阶 Taylor 多项式都为零，是否必有 $f(x) \equiv 0$？

</div>
</details>

**否。** 取

$$f(x) = \begin{cases} e^{-\frac{1}{x^{2}}}, & x \ne 0, \\\\ 0, & x = 0. \end{cases}$$

则 $f^{(n)}(0) = 0$ 对一切 $n$ 成立（通项与证明见 [e的负x分之一次方的无穷次可导性](/notes/e-de-fu-x-fen-zhi-yi-ci-fang-de-wu-qiong-ci-ke-dao-xing/)），故以 $0$ 为中心的每阶 Taylor 多项式都是零多项式，但 $f \not\equiv 0$。这与 §14 中 $e^{-1/x}$ 在 $0$ 处各阶导为零是同一现象。

对比谢惠民《数学分析习题课讲义》§7.2.4.9。

**Taylor 只是对一点的"拟合"，其他点相当于"预测"。**（保留）

### 16.4 导数估计：$2\sqrt{M_0M_2}$

<details class="callout example" data-callout="example" open>
<summary class="callout-title">导数估计：$2\sqrt{M_0M_2}$</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $(0, +\infty)$ 上二阶可导，$\mid{}f(x)\mid{} \le M_0$、$\mid{}f''(x)\mid{} \le M_2$，求证

$$|f'(x)| \le 2\sqrt{M_0M_2}.$$

</div>
</details>

**证明**：若 $M_2 = 0$，则 $f'' \equiv 0$，$f'$ 为常数；而 $\mid{}f\mid{} \le M_0$ 在 $(0, +\infty)$ 上成立迫使该常数为 $0$，结论成立。以下设 $M_2 \gt{} 0$。

固定 $x_0 \gt{} 0$。对 $x \gt{} x_0$，由二阶 Taylor 公式

$$f(x) = f(x_0) + f'(x_0)(x - x_0) + \frac{f''(c)}{2}(x - x_0)^{2}, \qquad c \text{ 介于 } x,\ x_0.$$

记 $h = x - x_0 \gt{} 0$，移项取绝对值：

$$|f'(x_0)|\,h \le |f(x)| + |f(x_0)| + \frac{M_2}{2}h^{2} \le 2M_0 + \frac{M_2}{2}h^{2},$$

即

$$|f'(x_0)| \le \frac{2M_0}{h} + \frac{M_2}{2}h.$$

$x$ 只取 $x_0$ 右侧即可，而 $h$ 可取任意大，故上式对**每个** $h \gt{} 0$ 成立。对右端用均值不等式：

$$\frac{2M_0}{h} + \frac{M_2}{2}h \ge 2\sqrt{\frac{2M_0}{h}\cdot\frac{M_2}{2}h} = 2\sqrt{M_0M_2},$$

等号在 $h = 2\sqrt{M_0/M_2}$ 处取到。故 $\mid{}f'(x_0)\mid{} \le 2\sqrt{M_0M_2}$。

（谢惠民《数学分析习题课讲义》§7.2 e.g. 7.2.5。）

---

## 17 凸函数

### 17.1 定义

设 $a \lt{} b$，$t \in (0, 1)$，则 $x = ta + (1 - t)b$ 取遍 $(a, b)$，称 $x$ 为 $a, b$ 的**凸组合**。定义只要求 $f$ 在区间上有定义，**不要求可导**。

<details class="callout definition" id="convex-definition" data-callout="definition" open>
<summary class="callout-title">凸函数</summary>
<div class="callout-content" markdown="block">

若对任意 $t \in (0, 1)$ 与任意 $x_1, x_2 \in (a, b)$，有

$$f(tx_1 + (1 - t)x_2) \le t f(x_1) + (1 - t)f(x_2),$$

则称 $f$ 为 $(a, b)$ 上的**凸函数**；不等号反向（$\ge$）为**凹函数**；换成严格不等号分别为**严格凸**、**严格凹**。

</div>
</details>

几何上，$x_t = tx_1 + (1 - t)x_2$ 处的割线纵坐标为 $y_t = ty_1 + (1 - t)y_2$，凸意味着曲线位于割线**下方**。

注：$f$ 为凹函数 $\iff -f$ 为凸函数。

### 17.2 三点不等式

<details class="callout theorem" id="convex-three-point" data-callout="theorem" open>
<summary class="callout-title">凸函数的三点不等式</summary>
<div class="callout-content" markdown="block">

$f$ 为 $I$ 上的凸函数，当且仅当对 $I$ 上任意三点 $x_1 \lt{} x_2 \lt{} x_3$，

$$\frac{f(x_2) - f(x_1)}{x_2 - x_1} \le \frac{f(x_3) - f(x_1)}{x_3 - x_1} \le \frac{f(x_3) - f(x_2)}{x_3 - x_2}.$$

</div>
</details>

记 $s_{ij} = \dfrac{f(x_j) - f(x_i)}{x_j - x_i}$。中间那个斜率是两端斜率的加权平均：

$$s_{13} = \frac{x_2 - x_1}{x_3 - x_1}s_{12} + \frac{x_3 - x_2}{x_3 - x_1}s_{23},$$

所以只需证 $s_{12} \le s_{23}$。

**从定义推 $s_{12} \le s_{23}$**：两边乘以 $(x_2 - x_1)(x_3 - x_2) \gt{} 0$，

$$f(x_2)(x_3 - x_2) - f(x_1)(x_3 - x_2) \le f(x_3)(x_2 - x_1) - f(x_2)(x_2 - x_1),$$

移项合并 $f(x_2)$：

$$f(x_2)(x_3 - x_1) \le f(x_3)(x_2 - x_1) + f(x_1)(x_3 - x_2),$$

即

$$f(x_2) \le \frac{x_3 - x_2}{x_3 - x_1}f(x_1) + \frac{x_2 - x_1}{x_3 - x_1}f(x_3).$$

而

$$x_2 = \frac{x_3 - x_2}{x_3 - x_1}x_1 + \frac{x_2 - x_1}{x_3 - x_1}x_3, \qquad \frac{x_3 - x_2}{x_3 - x_1} + \frac{x_2 - x_1}{x_3 - x_1} = 1,$$

两个系数都为正，正是凸组合定义中 $t = \dfrac{x_3 - x_2}{x_3 - x_1}$ 的情形。

**反过来**：任取 $x_1 \lt{} x_3$ 与 $t \in (0, 1)$，令 $x_2 = tx_1 + (1 - t)x_3$，则 $x_1 \lt{} x_2 \lt{} x_3$，把 $t = \dfrac{x_3 - x_2}{x_3 - x_1}$ 代回上面的等价形式即得定义中的不等式。

联想：凸多边形。（保留）

### 17.3 可导凸函数的等价刻画

<details class="callout theorem" id="convex-derivative-criterion" data-callout="theorem" open>
<summary class="callout-title">可导凸函数的等价刻画</summary>
<div class="callout-content" markdown="block">

$f$ 在 $(a, b)$ 上可导，则下列命题等价：
(1) $f$ 是凸函数；
(2) $f'(x)$ 单调增；
(3) $f(x) \ge f(x_0) + f'(x_0)(x - x_0)$，$\forall x_0, x \in (a, b)$。

</div>
</details>

**证明 (1) $\Rightarrow$ (2)**：设 $x_1 \lt{} x_2$，$h \gt{} 0$ 且 $x_1 + h \lt{} x_2$。由三点不等式

$$\frac{f(x_1 + h) - f(x_1)}{h} \le \frac{f(x_2) - f(x_1)}{x_2 - x_1} \le \frac{f(x_2) - f(x_2 - h)}{h}.$$

令 $h \to 0^{+}$，得 $f'(x_1) \le f'(x_2)$。

**(2) $\Rightarrow$ (3)**：设 $x \gt{} x_0$。由 [Lagrange 中值定理](#lagrange-mvt)，存在 $\xi \in (x_0, x)$，使

$$f(x) - f(x_0) = f'(\xi)(x - x_0) \ge f'(x_0)(x - x_0).$$

$x \lt{} x_0$ 时，$f'(\xi) \le f'(x_0)$ 而 $x - x_0 \lt{} 0$，不等号方向不变。

**(3) $\Rightarrow$ (1)**：记 $x_t = tx_1 + (1 - t)x_2$。由 (3) 分别取 $x = x_1, x_2$：

$$f(x_1) \ge f(x_t) + f'(x_t)(x_1 - x_t), \qquad f(x_2) \ge f(x_t) + f'(x_t)(x_2 - x_t).$$

两式分别乘 $t$ 与 $1 - t$ 后相加，而

$$t(x_1 - x_t) + (1 - t)(x_2 - x_t) = tx_1 + (1 - t)x_2 - x_t = 0,$$

故 $tf(x_1) + (1 - t)f(x_2) \ge f(x_t)$，即 $f$ 为凸函数。

若 $f$ 二阶可导，则 $f'$ 单增 $\iff f''(x) \ge 0$，于是：

<details class="callout corollary" data-callout="corollary" open>
<summary class="callout-title">二阶导判据</summary>
<div class="callout-content" markdown="block">

$f$ 在 $(a, b)$ 上二阶可导，则 $f$ 凸 $\iff f''(x) \ge 0$；$f$ 凹 $\iff f''(x) \le 0$。

</div>
</details>

### 17.4 拐点

<details class="callout definition" id="inflection-point" data-callout="definition" open>
<summary class="callout-title">拐点</summary>
<div class="callout-content" markdown="block">

若 $f$ 在 $x_0$ 两侧的凹凸性发生改变，则称 $x_0$ 为 $f$ 的**拐点**。不要求 $f$ 在 $x_0$ 处可导。

</div>
</details>

拐点只要求两侧凹凸性改变，$x_0$ 处可以不可导：$f(x) = \sqrt[3]{x}$ 在 $0$ 处左凸右凹，而 $f'(0)$ 不存在。

<details class="callout theorem" data-callout="theorem" open>
<summary class="callout-title">拐点处二阶导为零</summary>
<div class="callout-content" markdown="block">

若 $f$ 在拐点 $x_0$ 处二阶可导，则 $f''(x_0) = 0$。

</div>
</details>

**证明**：不妨设 $x_0$ 左侧凹、右侧凸。

$$f''(x_0) = \lim_{x \to x_0}\frac{f'(x) - f'(x_0)}{x - x_0}.$$

左侧 $f'$ 单减，$x \lt{} x_0$ 时 $f'(x) \ge f'(x_0)$，故差商 $\le 0$，左极限 $\le 0$；右侧 $f'$ 单增，$x \gt{} x_0$ 时 $f'(x) \ge f'(x_0)$，故差商 $\ge 0$，右极限 $\ge 0$。两侧极限都等于 $f''(x_0)$，故 $f''(x_0) = 0$。

**$f''(x_0) = 0$ 只是必要条件，不是充分条件。** $f(x) = x^{4}$ 在 $0$ 处 $f''(0) = 0$，但 $0$ 是极小值点，两侧都凸，不是拐点。

<details class="callout corollary" data-callout="corollary" open>
<summary class="callout-title">三阶导判别</summary>
<div class="callout-content" markdown="block">

若 $f$ 在 $x_0$ 的邻域内二阶可导，$f''(x_0) = 0$，且 $f'''(x_0)$ 存在、$f'''(x_0) \ne 0$，则 $x_0$ 是 $f$ 的拐点。

</div>
</details>

**证明**：不妨设 $f'''(x_0) \gt{} 0$。由

$$f'''(x_0) = \lim_{x \to x_0}\frac{f''(x) - f''(x_0)}{x - x_0} \gt{} 0, \qquad f''(x_0) = 0,$$

得 $x \lt{} x_0$ 时 $f''(x) \lt{} 0$、$x \gt{} x_0$ 时 $f''(x) \gt{} 0$，即左侧凹、右侧凸，$x_0$ 为拐点。

### 17.5 连续性与单侧导数

<details class="callout theorem" id="convex-continuity" data-callout="theorem" open>
<summary class="callout-title">凸函数的连续性</summary>
<div class="callout-content" markdown="block">

开区间 $(a, b)$ 上的凸函数在 $(a, b)$ 内连续，且每一点的左、右导数都存在。

</div>
</details>

**证明**：固定 $x_0 \in (a, b)$，记

$$k(h) = \frac{f(x_0 + h) - f(x_0)}{h}, \qquad h \gt{} 0.$$

由三点不等式，$0 \lt{} h_1 \lt{} h_2$ 时 $k(h_1) \le k(h_2)$，即 $k$ 单调增。又任取 $c \lt{} x_0$，三点不等式给出

$$k(h) \ge \frac{f(x_0) - f(c)}{x_0 - c},$$

故 $k$ 有下界。由单调有界原理，$f'&#95;+(x_0) = \lim\limits_{h \to 0^{+}}k(h)$ 存在。同法可证 $f'&#95;-(x_0)$ 存在。

左右导数存在则连续：$f(x_0 + h) - f(x_0) = k(h)\,h$，而 $h \to 0$ 时 $k(h)$ 有界，故差趋于 $0$。

<details class="callout theorem" id="convex-no-interior-max" data-callout="theorem" open>
<summary class="callout-title">严格凸无内部极大值</summary>
<div class="callout-content" markdown="block">

设 $f$ 在区间 $I$ 上严格凸，则 $f$ 在 $I$ 的内部没有极大值点。

</div>
</details>

**证明**：反设 $x_0 \in I^{\circ}$ 为极大值点。极大值点满足 $f'&#95;-(x_0) \ge 0 \ge f'&#95;+(x_0)$；而凸函数的 $f'$ 单调增，故 $f'&#95;-(x_0) \le f'&#95;+(x_0)$。两者合起来给出 $f'&#95;-(x_0) = f'&#95;+(x_0) = 0$。

于是 $x \lt{} x_0$ 时 $f'(x) \le 0$，$f$ 在 $x_0$ 左侧不增；$x \gt{} x_0$ 时 $f'(x) \ge 0$，$f$ 在右侧不减。故 $x_0$ 是极小值点，与极大值矛盾（严格凸函数不能在 $x_0$ 两侧同时为常数）。

**注意**：若只假设凸（不严格），内部可以有非严格的极大值点，但那里 $f$ 必在一段平台上为常数。例：$f(x) = \max\lbrace{}x, 0\rbrace{}$ 在 $(-1, 1)$ 上凸，$x_0 = -\dfrac{1}{2}$ 的邻域内 $f \equiv 0$。

### 17.6 极值点与交点

<details class="callout corollary" id="convex-extremum-min" data-callout="corollary" open>
<summary class="callout-title">内部极值点</summary>
<div class="callout-content" markdown="block">

凸函数在区间内部的极值点必为最小值点；严格凸函数至多有一个极值点。

</div>
</details>

**证明**：设 $x_0$ 为内部极值点。若 $x_0$ 为极大值点，则 $f'&#95;-(x_0) \ge 0 \ge f'&#95;+(x_0)$，而凸性给出 $f'&#95;-(x_0) \le f'&#95;+(x_0)$，故两者都为 $0$；若 $x_0$ 为极小值点，则 $f'&#95;-(x_0) \le 0 \le f'&#95;+(x_0)$。两种情形都有 $x \lt{} x_0$ 时 $f'(x) \le 0$、$x \gt{} x_0$ 时 $f'(x) \ge 0$（$f'$ 单调增），即 $f$ 在 $x_0$ 左侧不增、右侧不减，$x_0$ 是最小值点。严格凸时至多一个极值点：若有两个最小值点，中间一段为常数，与严格凸矛盾。

<details class="callout corollary" id="convex-line-intersections" data-callout="corollary" open>
<summary class="callout-title">与直线的交点</summary>
<div class="callout-content" markdown="block">

严格凸函数 $f$ 的图像在 $(a, b)$ 内与任一直线至多有两个交点。

</div>
</details>

**证明**：反设与直线 $l(x) = kx + c$ 有三个交点 $x_1 \lt{} x_2 \lt{} x_3$。则 $g = f - l$ 严格凸，且 $g(x_1) = g(x_2) = g(x_3) = 0$。由严格凸性，$x_2 = tx_1 + (1 - t)x_3$（$t \in (0, 1)$）给出

$$g(x_2) \lt{} tg(x_1) + (1 - t)g(x_3) = 0,$$

与 $g(x_2) = 0$ 矛盾。

### 17.7 Young 不等式

<details class="callout theorem" id="young-inequality" data-callout="theorem" open>
<summary class="callout-title">Young 不等式</summary>
<div class="callout-content" markdown="block">

$a, b \gt{} 0$，$p, q \gt{} 1$，$\dfrac{1}{p} + \dfrac{1}{q} = 1$，则

$$ab \le \frac{a^{p}}{p} + \frac{b^{q}}{q}.$$

</div>
</details>

**证明**：$\ln x$ 在 $(0, +\infty)$ 上凹（$(\ln x)'' = -\dfrac{1}{x^{2}} \lt{} 0$）。取 $t = \dfrac{1}{p}$、$1 - t = \dfrac{1}{q}$、$x_1 = a^{p}$、$x_2 = b^{q}$，凹函数定义给出

$$t\ln x_1 + (1 - t)\ln x_2 \le \ln(tx_1 + (1 - t)x_2),$$

即

$$\frac{1}{p}\ln a^{p} + \frac{1}{q}\ln b^{q} \le \ln\left(\frac{a^{p}}{p} + \frac{b^{q}}{q}\right).$$

左边 $= \ln a + \ln b = \ln(ab)$，两边取指数即得。

### 17.8 Jensen 与加权均值

<details class="callout theorem" id="jensen-inequality" data-callout="theorem" open>
<summary class="callout-title">Jensen 不等式</summary>
<div class="callout-content" markdown="block">

$f$ 为区间 $I$ 上的凸函数，$t_i \ge 0$、$\sum\limits_{i=1}^{n}t_i = 1$、$x_i \in I$，则

$$f\left(\sum_{i=1}^{n}t_ix_i\right) \le \sum_{i=1}^{n}t_if(x_i).$$

</div>
</details>

**证明**（对 $n$ 归纳）：$n = 2$ 即定义。设 $n - 1$ 成立。若 $t_n = 1$ 则平凡；否则记 $s = \sum\limits_{i=1}^{n-1}t_i = 1 - t_n \gt{} 0$、$\lambda_i = \dfrac{t_i}{s}$，则 $\sum\limits_{i=1}^{n-1}\lambda_i = 1$，

$$f\left(\sum_{i=1}^{n}t_ix_i\right) = f\left(s\sum_{i=1}^{n-1}\lambda_ix_i + t_nx_n\right) \le s\,f\left(\sum_{i=1}^{n-1}\lambda_ix_i\right) + t_nf(x_n) \le \sum_{i=1}^{n}t_if(x_i).$$

<details class="callout corollary" id="weighted-amgm" data-callout="corollary" open>
<summary class="callout-title">加权均值不等式</summary>
<div class="callout-content" markdown="block">

$a_i \gt{} 0$，$\lambda_i \gt{} 0$，$\sum\limits_{i=1}^{n}\lambda_i = 1$，则

$$a_1^{\lambda_1}a_2^{\lambda_2}\cdots a_n^{\lambda_n} \le \lambda_1a_1 + \lambda_2a_2 + \cdots + \lambda_na_n.$$

</div>
</details>

**证明**：$f(x) = e^{x}$ 凸（$f'' = e^{x} \gt{} 0$）。取 $x_i = \ln a_i$，由 Jensen

$$f\left(\sum_{i=1}^{n}\lambda_i\ln a_i\right) = e^{\ln\left(a_1^{\lambda_1}\cdots a_n^{\lambda_n}\right)} = a_1^{\lambda_1}\cdots a_n^{\lambda_n} \le \sum_{i=1}^{n}\lambda_ie^{\ln a_i} = \sum_{i=1}^{n}\lambda_ia_i.$$

取 $\lambda_i = \dfrac{1}{n}$ 即 $\mathrm{AM} \ge \mathrm{GM}$；§10.1 用柯西归纳法另证过一次（<a href="#amgm">$\mathrm{AM} \ge \mathrm{GM}$</a>）。

### 17.9 Hölder 不等式

<details class="callout theorem" id="holder-inequality" data-callout="theorem" open>
<summary class="callout-title">Hölder 不等式</summary>
<div class="callout-content" markdown="block">

$x_i, y_i \ge 0$，$p, q \gt{} 1$，$\dfrac{1}{p} + \dfrac{1}{q} = 1$，则

$$\sum_{i=1}^{n}x_iy_i \le \left(\sum_{i=1}^{n}x_i^{p}\right)^{1/p}\left(\sum_{i=1}^{n}y_i^{q}\right)^{1/q}.$$

</div>
</details>

**证明**：记 $X = \sum\limits_{i=1}^{n}x_i^{p}$、$Y = \sum\limits_{i=1}^{n}y_i^{q}$。若 $X = 0$ 或 $Y = 0$，则两边为 $0$，结论成立。设 $X, Y \gt{} 0$，令

$$a_i = \frac{x_i^{p}}{X}, \qquad b_i = \frac{y_i^{q}}{Y},$$

则 $\sum a_i = \sum b_i = 1$。由加权均值（$\lambda_1 = \dfrac{1}{p}$、$\lambda_2 = \dfrac{1}{q}$）

$$a_i^{1/p}b_i^{1/q} \le \frac{a_i}{p} + \frac{b_i}{q}.$$

对 $i$ 求和：

$$\sum_{i=1}^{n}a_i^{1/p}b_i^{1/q} \le \frac{1}{p}\sum_{i=1}^{n}a_i + \frac{1}{q}\sum_{i=1}^{n}b_i = \frac{1}{p} + \frac{1}{q} = 1.$$

而 $a_i^{1/p}b_i^{1/q} = \dfrac{x_iy_i}{X^{1/p}Y^{1/q}}$，故 $\sum\limits_{i=1}^{n}x_iy_i \le X^{1/p}Y^{1/q}$。

---

## 18 原函数与不定积分

### 18.1 原函数

<details class="callout definition" id="antiderivative-definition" data-callout="definition" open>
<summary class="callout-title">原函数</summary>
<div class="callout-content" markdown="block">

设 $f$ 在区间 $I$ 上有定义。若存在 $I$ 上的可导函数 $F$，使 $F'(x) = f(x)$，则称 $F$ 为 $f$ 在 $I$ 上的一个**原函数**。

</div>
</details>

原函数是**区间上**的概念，不能说"函数在某点的原函数"。

### 18.2 存在性

<details class="callout theorem" id="antiderivative-existence" data-callout="theorem" open>
<summary class="callout-title">连续则存在原函数</summary>
<div class="callout-content" markdown="block">

若 $f$ 在 $[a, b]$ 上连续，则 $f$ 在 $[a, b]$ 上存在原函数。

</div>
</details>

若 $F' = f$，则 $f$ 作为导函数受 §15.10 的限制：

<details class="callout theorem" data-callout="theorem" open>
<summary class="callout-title">第一类间断点与无原函数</summary>
<div class="callout-content" markdown="block">

若 $f$ 在 $[a, b]$ 上存在第一类间断点，则 $f$ 在 $[a, b]$ 上不存在原函数。

</div>
</details>

**证明**：若 $F$ 是 $f$ 的原函数，则 $F' = f$。由 [导函数无第一类间断点](#no-first-kind-discontinuity)，$f$ 在 $[a, b]$ 上不能有第一类间断点，矛盾。

**注意**：存在原函数的函数只能有第二类间断点。连续是充分条件，不是必要条件。

### 18.3 不定积分

<details class="callout theorem" id="indefinite-integral" data-callout="theorem" open>
<summary class="callout-title">原函数的结构</summary>
<div class="callout-content" markdown="block">

若 $F$ 是 $f$ 的一个原函数，则 $f$ 的全体原函数为 $F(x) + C$（$C \in \mathbb{R}$）。

</div>
</details>

**证明**：$F + C$ 显然也是原函数。反之若 $G' = F' = f$，则 $(G - F)' = 0$，由 [Lagrange 中值定理](#lagrange-mvt) 的常数定理得 $G - F \equiv C$。

<details class="callout definition" data-callout="definition" open>
<summary class="callout-title">不定积分</summary>
<div class="callout-content" markdown="block">

$f$ 在区间 $I$ 上的全体原函数称为 $f$ 的**不定积分**，记作

$$\int f(x)\,dx = F(x) + C.$$

其中 $f$ 称为被积函数，$x$ 称为积分变量。

</div>
</details>

不定积分是求导的逆运算：

$$\frac{d}{dx}\int f(x)\,dx = f(x), \qquad \int F'(x)\,dx = F(x) + C.$$

**注意**：$\displaystyle\int f(x)\,dx$ 是一个**集合**（一族函数），不是单个函数；常数 $C$ 不能漏。

### 18.4 线性性

<details class="callout theorem" id="indefinite-integral-linearity" data-callout="theorem" open>
<summary class="callout-title">不定积分的线性性</summary>
<div class="callout-content" markdown="block">

$$\int\left(af(x) + bg(x)\right)dx = a\int f(x)\,dx + b\int g(x)\,dx.$$

</div>
</details>

**证明**：右边求导得 $af + bg$，故右边是 $af + bg$ 的原函数族；左边按定义就是 $af + bg$ 的全体原函数，两者只差常数，而两边都已含任意常数。

### 18.5 基本积分表

下列公式逐条对右端求导即可验证（$C$ 为任意常数）：

| $\displaystyle\int f(x)\,dx$ | $F(x)$ |
| --- | --- |
| $\displaystyle\int k\,dx$ | $kx + C$ |
| $\displaystyle\int dx$ | $x + C$ |
| $\displaystyle\int x^{\mu}\,dx$ | $\dfrac{x^{\mu+1}}{\mu+1} + C$（$\mu \neq -1$） |
| $\displaystyle\int \dfrac{dx}{x}$ | $\ln\lvert x \rvert + C$ |
| $\displaystyle\int \dfrac{dx}{1 + x^{2}}$ | $\arctan x + C$ |
| $\displaystyle\int \dfrac{dx}{\sqrt{1 - x^{2}}}$ | $\arcsin x + C$ |
| $\displaystyle\int \cos x\,dx$ | $\sin x + C$ |
| $\displaystyle\int \sin x\,dx$ | $-\cos x + C$ |
| $\displaystyle\int \sec^{2}x\,dx$ | $\tan x + C$ |
| $\displaystyle\int \csc^{2}x\,dx$ | $-\cot x + C$ |
| $\displaystyle\int e^{x}\,dx$ | $e^{x} + C$ |
| $\displaystyle\int a^{x}\,dx$ | $\dfrac{a^{x}}{\ln a} + C$（$a \gt{} 0,\ a \neq 1$） |
| $\displaystyle\int \sinh x\,dx$ | $\cosh x + C$ |
| $\displaystyle\int \cosh x\,dx$ | $\sinh x + C$ |

特别地，$\displaystyle\int \frac{dx}{x^{2}} = -\frac{1}{x} + C$、$\displaystyle\int \frac{dx}{2\sqrt{x}} = \sqrt{x} + C$，都是幂函数公式的特例。
<a id="basic-integral-table"></a>

---

## 19 定积分

### 19.1 黎曼和与可积定义

<details class="callout definition" data-callout="definition" open>
<summary class="callout-title">黎曼和</summary>
<div class="callout-content" markdown="block">

设 $f(x)$ 在 $[a,b]$ 上有定义。分割 $T$：$x_0=a\lt{}x_1\lt{}\cdots\lt{}x_{n-1}\lt{}x_n=b$，把 $[a,b]$ 分成 $n$ 个小区间 $[x_{i-1},x_i]$，令 $\Delta x_i=x_i-x_{i-1}$，在 $[x_{i-1},x_i]$ 上任取一点 $\xi_i$，则

$$\sum_{i=1}^{n}f(\xi_i)\Delta x_i$$

即为黎曼和。黎曼和不一定有极限。

</div>
</details>

<details class="callout definition" id="riemann-integrable" data-callout="definition" open>
<summary class="callout-title">黎曼可积</summary>
<div class="callout-content" markdown="block">

记 $\lambda=\max\lbrace{}\Delta x_1,\Delta x_2,\cdots,\Delta x_n\rbrace{}$。若对 $\forall\varepsilon\gt{}0$，$\exists\delta\gt{}0$，使 $\lambda\lt{}\delta$ 时

$$\left|\sum_{i=1}^{n}f(\xi_i)\Delta x_i-I\right|\lt{}\varepsilon,$$

则称 $f(x)$ 在 $[a,b]$ 上黎曼可积，记 $I=\displaystyle\int_a^b f(x)\,dx$。

</div>
</details>

<details class="callout keypoint" id="riemann-sum-dependence" data-callout="keypoint" open>
<summary class="callout-title">黎曼和的依赖</summary>
<div class="callout-content" markdown="block">

$\displaystyle\sum_{i=1}^{n}f(\xi_i)\Delta x_i$ 取决于 $f$、$[a,b]$、$T$、$\xi_i$；但极限只取决于 $f$、$[a,b]$。积分值与积分变量的符号无关（哑变量）：$\displaystyle\int_a^b f(x)\,dx=\int_a^b f(t)\,dt$。

</div>
</details>

### 19.2 可积的必要条件

<details class="callout theorem" id="integrable-necessity" data-callout="theorem" open>
<summary class="callout-title">可积的必要条件</summary>
<div class="callout-content" markdown="block">

若 $f(x)$ 在 $[a,b]$ 可积，则 $f(x)$ 有界。

</div>
</details>

**证明**：取等分分割 $T_n$，$\Delta x=\dfrac{b-a}{n}$。取 $\varepsilon=1$，则 $\exists\delta\gt{}0$，当 $n\gt{}\dfrac{b-a}{\delta}$ 时对任意取点 $\lbrace{}\xi_i\rbrace{}$ 都有 $\left\vert\sum f(\xi_i)\Delta x-I\right\vert\lt{}1$，故 $\left\vert\sum f(\xi_i)\Delta x\right\vert\leqslant\mid{}I\mid{}+1$。

固定一组取点 $\lbrace{}\xi_i\rbrace{}$，对给定的 $i$ 令 $C=\sum\limits_{j\neq i}f(\xi_j)\Delta x$（与第 $i$ 个取点无关）。把 $\xi_i$ 换成 $[x_{i-1},x_i]$ 内任意一点 $\eta$，仍有

$$|f(\eta)|\Delta x\leqslant|I|+1+|C|,\qquad\text{即}\qquad |f(\eta)|\leqslant\frac{|I|+1+|C|}{\Delta x},\quad\ \frac{1}{\Delta x}=\frac{n}{b-a}.$$

右端与 $\eta$ 无关，故 $f$ 在 $[x_{i-1},x_i]$ 有界；对 $i=1,\dots,n$ 逐一成立，故 $f$ 在 $[a,b]$ 有界。

### 19.3 可积的充分条件

<details class="callout theorem" id="integrable-sufficient" data-callout="theorem" open>
<summary class="callout-title">可积的充分条件</summary>
<div class="callout-content" markdown="block">

$f(x)$ 在 $[a,b]$ 上：连续 $\Rightarrow$ 可积；单调 $\Rightarrow$ 可积；有界且间断点有限 $\Rightarrow$ 可积。

</div>
</details>

<details class="callout keypoint" data-callout="keypoint" open>
<summary class="callout-title">分析性质的链</summary>
<div class="callout-content" markdown="block">

在闭区间 $[a,b]$ 上：可导 $\Rightarrow$ 连续 $\Rightarrow$ 黎曼可积 $\Rightarrow$ 有界。前两环见 [可导与连续](#derivative-continuity-warning)、[闭区间连续必有界](#boundedness-theorem)；去掉"闭区间"则后两环不成立（$(0,1)$ 上 $f(x)=1/x$ 连续但不可积、无界）。

</div>
</details>

<details class="callout definition" id="function-classes" data-callout="definition" open>
<summary class="callout-title">函数类</summary>
<div class="callout-content" markdown="block">

$C^{1}[a,b]=\lbrace{}[a,b]\text{ 上可导}\rbrace{}$，$C[a,b]=\lbrace{}[a,b]\text{ 上连续}\rbrace{}$，$R[a,b]=\lbrace{}[a,b]\text{ 上可积}\rbrace{}$，且

$$C^{1}[a,b]\subsetneq C[a,b]\subsetneq R[a,b],\qquad C^{k}[a,b]=\{[a,b]\text{ 上 }k\text{ 阶可导}\}.$$

</div>
</details>

### 19.4 有界不一定可积：Dirichlet 函数

<details class="callout example" id="dirichlet-nonintegrable" data-callout="example" open>
<summary class="callout-title">Dirichlet 函数不可积</summary>
<div class="callout-content" markdown="block">

$$D(x)=\begin{cases}1,&x\in\mathbb{Q}\\\\ 0,&x\notin\mathbb{Q}\end{cases}\quad\text{在 }[0,1]\text{ 不可积}.$$

</div>
</details>

**证明**：对 $[0,1]$ 的任一分割，若所有 $\xi_i$ 取有理数，则 $\sum f(\xi_i)\Delta x_i=1$；若全取无理数，则该和为 $0$。由 $\mathbb{Q}$ 与 $\mathbb{R}\setminus\mathbb{Q}$ 在 $\mathbb{R}$ 上稠密，两种取法对任意细的分割都能实现，故黎曼和极限不唯一，与可积矛盾。

<details class="callout example" data-callout="example" open>
<summary class="callout-title">有原函数但不可积</summary>
<div class="callout-content" markdown="block">

$F(x)=\begin{cases}x^{2}\sin\dfrac{1}{x^{2}},&x\neq0\\\\ 0,&x=0\end{cases}$（$x\in[-1,1]$），则

$$f(x)=F'(x)=\begin{cases}2x\sin\dfrac{1}{x^{2}}-\dfrac{2}{x}\cos\dfrac{1}{x^{2}},&x\neq0\\\\ 0,&x=0\end{cases}$$

$f$ 在 $x=0$ 附近无界，故在 $[-1,1]$ 不可积。

</div>
</details>

### 19.5 达布和与振幅判据

<details class="callout definition" id="darboux-sum" data-callout="definition" open>
<summary class="callout-title">达布大和与达布小和</summary>
<div class="callout-content" markdown="block">

$M_i=\sup\lbrace{}f(x):x\in[x_{i-1},x_i]\rbrace{}$，$m_i=\inf\lbrace{}f(x):x\in[x_{i-1},x_i]\rbrace{}$，

$$\overline{D}(T)=\sum_{i=1}^{n}M_i\Delta x_i,\qquad \underline{D}(T)=\sum_{i=1}^{n}m_i\Delta x_i,$$

且 $\sum m_i\Delta x_i\leqslant\sum f(\xi_i)\Delta x_i\leqslant\sum M_i\Delta x_i$。分割加细时 $\overline{D}(T)$ 单减、$\underline{D}(T)$ 单增。

</div>
</details>

对黎曼和取上下确界，正是达布和；可积性可用振幅刻画：

<details class="callout theorem" id="oscillation-criterion" data-callout="theorem" open>
<summary class="callout-title">可积的振幅判据</summary>
<div class="callout-content" markdown="block">

$f$ 在 $[a,b]$ 可积 $\iff$ $\lim\limits_{\lambda(T)\to0}\sum\limits_{i=1}^{n}\omega_i\Delta x_i=0$，其中 $\omega_i=M_i-m_i$ 为 $f$ 在 $[x_{i-1},x_i]$ 上的振幅。

</div>
</details>

**连续 $\Rightarrow$ 可积**：$f$ 在 $[a,b]$ 连续 $\Rightarrow$ 一致连续（闭区间上连续必一致连续）：$\forall\varepsilon\gt{}0$，$\exists\delta\gt{}0$，使 $\mid{}x_1-x_2\mid{}\lt{}\delta$ 时 $\mid{}f(x_1)-f(x_2)\mid{}\lt{}\varepsilon$。取 $\varepsilon_1=\dfrac{\varepsilon}{2(b-a)}$，当 $\lambda(T)\lt{}\delta$ 时每个子区间上 $\omega_i\lt{}\varepsilon_1$，故

$$\lim_{\lambda(T)\to0}\sum_{i=1}^{n}\omega_i\Delta x_i\ \leqslant\ \sum_{i=1}^{n}\varepsilon_1\Delta x_i=\varepsilon_1(b-a)=\frac{\varepsilon}{2}\lt{}\varepsilon.$$

由 $\varepsilon$ 任意，极限为 $0$。

**单调 $\Rightarrow$ 可积**：$f$ 单调增时，第 $i$ 个小区间上的振幅 $\omega_i=f(x_i)-f(x_{i-1})$（端点值之差），于是

$$\sum_{i=1}^{n}\omega_i\Delta x_i\ \leqslant\ \lambda(T)\sum_{i=1}^{n}\omega_i=\lambda(T)\sum_{i=1}^{n}\bigl(f(x_i)-f(x_{i-1})\bigr)=\lambda(T)\bigl(f(b)-f(a)\bigr)\ \longrightarrow\ 0\quad(\lambda(T)\to0).$$

**有界且间断点有限 $\Rightarrow$ 可积**：设 $f$ 的上界为 $M$、下界为 $m$，有 $N$ 个间断点。当分割充分小时，含间断点的子区间上 $\omega_{j_k}\leqslant M-m$（$k=1,\dots,N$），其余子区间上 $f$ 一致连续、$\omega_i\lt{}\varepsilon_1$。于是

$$\sum_{i=1}^{n}\omega_i\Delta x_i=\sum_{\text{连续}}\omega_i\Delta x_i+\sum_{k=1}^{N}\omega_{j_k}\Delta x_{j_k}\lt{}\varepsilon_1(b-a)+N(M-m)\lambda(T)\lt{}\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon,$$

只需取 $\lambda(T)\lt{}\min\left\lbrace{}\delta,\dfrac{\varepsilon}{2N(M-m)}\right\rbrace{}$。

### 19.6 Lebesgue 判据与零测集

<details class="callout theorem" id="lebesgue-criterion" data-callout="theorem" open>
<summary class="callout-title">Lebesgue 判据</summary>
<div class="callout-content" markdown="block">

设 $f$ 在 $[a,b]$ 有界，则 $f$ 在 $[a,b]$ 可积 $\iff$ $f$ 的不连续点集为零测集。

</div>
</details>

"有界"不能删：$f(x)=1/\sqrt{x}$ 在 $(0,1]$ 处处连续（不连续点集为空、零测），但无界，在 $[0,1]$ 不可积。去掉有界前提后的完整形式 $f$ 可积 $\iff f$ 有界且不连续点零测、必要性与充分性的证明，见 [Lebesgue 判据的完整形式](/notes/ding-ji-fen-le-bei-ge-pan-ju/#Lebesgue 判据的完整形式)。

<details class="callout definition" id="null-set" data-callout="definition" open>
<summary class="callout-title">零测集</summary>
<div class="callout-content" markdown="block">

$E$ 为零测集，若 $\forall\varepsilon\gt{}0$，存在至多可列个开区间 $\lbrace{}I_n\rbrace{}$ 覆盖 $E$，且 $\sum\limits_{n=1}^{\infty}\ell(I_n)\lt{}\varepsilon$。

</div>
</details>

可列集一定是零测集；零测集不一定是可列集，反例：Cantor 集。

**可积 $\neq$ 有原函数**：$\operatorname{sgn}x$ 在 $[-1,1]$ 可积（一个跳跃间断点）但无原函数；$f(x)=1/\sqrt{x}=F'(x)$（$F=2\sqrt{x}$）在 $(0,1)$ 有原函数但在 $[0,1]$ 无界、不可积。可积性对改动零测集上的值不敏感，有原函数性对改动一个点的值就失效，故原函数没有零测集型的等价判据。逐条论证见 [达布性障碍与敏感性](/notes/ding-ji-fen-le-bei-ge-pan-ju/#原函数为什么没有零测集型判据)、[变上限积分的等价刻画](/notes/ding-ji-fen-le-bei-ge-pan-ju/#变上限积分的等价刻画)。

### 19.7 Newton–Leibniz 公式与变上限积分

<details class="callout lemma" data-callout="lemma" open>
<summary class="callout-title">可积函数的原函数一致连续</summary>
<div class="callout-content" markdown="block">

设 $f$ 在 $[a,b]$ 可积，且在 $(a,b)$ 有原函数 $F$，则 $F$ 在 $(a,b)$ 上一致连续。

</div>
</details>

**证明**：$f$ 可积故有界，记 $\mid{}f\mid{}\leqslant M$。对 $(a,b)$ 内任意 $x\lt{}y$，由 [Lagrange 中值定理](#lagrange-mvt)存在 $\xi\in(x,y)$ 使 $F(y)-F(x)=f(\xi)(y-x)$，故 $\mid{}F(y)-F(x)\mid{}\leqslant M\mid{}y-x\mid{}$，即 $F$ 在 $(a,b)$ 上 Lipschitz 连续，从而一致连续。端点处原函数未必有定义，故结论只在 $(a,b)$ 内成立。

<details class="callout theorem" id="newton-leibniz" data-callout="theorem" open>
<summary class="callout-title">Newton–Leibniz 公式</summary>
<div class="callout-content" markdown="block">

设 $f$ 在 $[a,b]$ 可积，且在 $(a,b)$ 上有原函数 $F$（$F$ 在 $[a,b]$ 连续），则

$$\int_a^b f(x)\,dx=F(b)-F(a)=F(x)\bigg|_{a}^{b}.$$

</div>
</details>

意义：把求定积分的问题转化为求原函数的问题。[连续函数必有原函数](#antiderivative-existence)，故连续函数的定积分总可用 Newton–Leibniz 公式算；但可积不一定存在原函数，存在原函数的函数也可能不可积。

<details class="callout theorem" id="variable-upper-limit" data-callout="theorem" open>
<summary class="callout-title">变上限积分</summary>
<div class="callout-content" markdown="block">

$f$ 在 $[a,b]$ 可积时，$F(x)=\displaystyle\int_a^x f(t)\,dt$ 在 $[a,b]$ 上连续；若 $f$ 在 $x_0$ 连续，则 $F$ 在 $x_0$ 可导且 $F'(x_0)=f(x_0)$。

</div>
</details>

于是 $f$ 在 $[a,b]$ 连续时，变上限积分 $F(x)=\displaystyle\int_a^x f(t)\,dt$ 就是 $f$ 的一个原函数——[连续函数一定有原函数](#antiderivative-existence)。开区间情形：$f$ 在 $(a,b)$ 连续、给定 $c\in(a,b)$ 时，$F(x)=\displaystyle\int_c^x f(t)\,dt$ 在 $(a,b)$ 内满足 $F'(x)=f(x)$。

变下限积分：$f$ 在 $[a,b]$ 可积时 $F(x)=\displaystyle\int_x^b f(t)\,dt$ 与变上限有相同的分析性质，且

$$\frac{d}{dx}\int_a^x f(u)\,du=f(x),\qquad \frac{d}{dx}\int_x^b f(u)\,du=-f(x),\qquad \int_x^b f(t)\,dt=-\int_b^x f(t)\,dt.$$

求导通式：

$$\frac{d}{dx}\int_{a(x)}^{b(x)}f(t)\,dt=f\bigl(b(x)\bigr)b'(x)-f\bigl(a(x)\bigr)a'(x).$$

特例 $F(x)=\displaystyle\int_a^{u(x)}f(t)\,dt$ 给出 $F'(x)=f(u(x))u'(x)$；$x^2$ 作上限时 $\dfrac{d}{dx}\displaystyle\int_x^{x^2}f(t)\,dt=f(x^2)\cdot2x-f(x)$。注意只有对 $x$ 求导才动手，$\dfrac{d}{dt}\displaystyle\int_a^x f(t)\,dt=0$ 按字面成立。

### 19.8 定积分的性质

<details class="callout theorem" id="integral-properties" data-callout="theorem" open>
<summary class="callout-title">定积分的基本性质</summary>
<div class="callout-content" markdown="block">

设 $f,g$ 在 $[a,b]$ 可积：

- 线性：$\displaystyle\int_a^b\bigl(C_1f+C_2g\bigr)dx=C_1\int_a^b f\,dx+C_2\int_a^b g\,dx$；
- 保号与保序：$f\geqslant0\Rightarrow\displaystyle\int_a^b f\geqslant0$，$f\leqslant g\Rightarrow\displaystyle\int_a^b f\leqslant\int_a^b g$；
- 绝对值：$\left\vert\displaystyle\int_a^b f\right\vert\leqslant\displaystyle\int_a^b\mid{}f\mid{}$；
- 估值：$m\leqslant f\leqslant M\Rightarrow m(b-a)\leqslant\displaystyle\int_a^b f\leqslant M(b-a)$。

</div>
</details>

$f$ 可积则 $f^{2}$ 可积；若 $\mid{}g\mid{}\gt{}c\gt{}0$（$c$ 为正常数），则 $\dfrac{f}{g}$ 可积。若 $\displaystyle\int_a^b f\gt{}0$，则存在 $[\alpha,\beta]$ 使 $\forall x\in[\alpha,\beta]$ 有 $f(x)\gt{}0$。

区间可加性：$f$ 在 $[a,c]$、$[c,b]$ 可积 $\Rightarrow$ 在 $[a,b]$ 可积，且 $\displaystyle\int_a^b f=\int_a^c f+\int_c^b f$；$f$ 在 $[a,b]$ 可积 $\Rightarrow$ 在任意 $[\alpha,\beta]\subseteq[a,b]$ 可积。$f$ 与 $g$ 除有限个点外相等时，$f$ 可积 $\Rightarrow g$ 可积且积分相等。

复合：$f$ 在 $[a,b]$ 连续、$\varphi$ 在 $[\alpha,\beta]$ 连续且 $\varphi([\alpha,\beta])\subseteq[a,b]$ $\Rightarrow f(\varphi(t))$ 在 $[\alpha,\beta]$ 可积；若 $f$ 仅可积则推不出。

<details class="callout theorem" id="cauchy-schwarz-integral" data-callout="theorem" open>
<summary class="callout-title">Cauchy–Schwarz 不等式</summary>
<div class="callout-content" markdown="block">

$f(x),g(x)$ 在 $[a,b]$ 可积，则

$$\left(\int_a^b f(x)g(x)\,dx\right)^{2}\leqslant\int_a^b f^{2}(x)\,dx\cdot\int_a^b g^{2}(x)\,dx.$$

</div>
</details>

### 19.9 积分中值定理

<details class="callout theorem" id="integral-mean-value" data-callout="theorem" open>
<summary class="callout-title">积分中值定理</summary>
<div class="callout-content" markdown="block">

若 $f(x)$ 在 $[a,b]$ 连续，则 $\exists\xi\in[a,b]$，使得

$$\int_a^b f(x)\,dx=f(\xi)(b-a).$$

称 $f(\xi)=\dfrac{1}{b-a}\displaystyle\int_a^b f(x)\,dx$ 为积分平均值。

</div>
</details>

**例**：$\lim\limits_{n\to\infty}\displaystyle\int_n^{n+1}\dfrac{\sin x}{x}\,dx=0$。由积分中值定理，$\displaystyle\int_n^{n+1}\frac{\sin x}{x}\,dx=\frac{\sin\xi_n}{\xi_n}$（$\xi_n\in(n,n+1)$），故 $\left\vert\frac{\sin\xi_n}{\xi_n}\right\vert\leqslant\frac{1}{n}\to0$。

<details class="callout theorem" id="integral-mean-value-first" data-callout="theorem" open>
<summary class="callout-title">积分第一中值定理</summary>
<div class="callout-content" markdown="block">

若 $f$ 在 $[a,b]$ 连续、$g$ 在 $[a,b]$ 可积且不变号，则 $\exists\xi\in[a,b]$，使得

$$\int_a^b f(x)g(x)\,dx=f(\xi)\int_a^b g(x)\,dx.$$

</div>
</details>

**证明**：不妨设 $g\geqslant0$。记 $m=\min f,\ M=\max f$，则 $mg\leqslant fg\leqslant Mg$，故

$$m\int_a^b g\leqslant\int_a^b fg\leqslant M\int_a^b g.$$

若 $\int_a^b g=0$ 则 $\int_a^b fg=0$，结论成立；否则 $m\leqslant\dfrac{\int fg}{\int g}\leqslant M$，由 [介值定理](#intermediate-value)，存在 $\xi$ 使 $f(\xi)=\dfrac{\int fg}{\int g}$。

<details class="callout theorem" id="integral-mean-value-second" data-callout="theorem" open>
<summary class="callout-title">积分第二中值定理</summary>
<div class="callout-content" markdown="block">

若 $f$ 在 $[a,b]$ 单调、$g$ 在 $[a,b]$ 可积，则 $\exists\xi\in[a,b]$，使得

$$\int_a^b f(x)g(x)\,dx=f(a)\int_a^\xi g(x)\,dx+f(b)\int_\xi^b g(x)\,dx.$$

</div>
</details>

特例：$f\geqslant0$ 单减时 $\displaystyle\int_a^b fg=f(a)\int_a^\xi g$；$f\geqslant0$ 单增时 $\displaystyle\int_a^b fg=f(b)\int_\xi^b g$。

**证明**（$f\geqslant0$ 单减）：取分割 $T$，记 $h(x)=\displaystyle\int_a^x g$（连续）、$\mid{}g\mid{}\leqslant M_1$。$\displaystyle\int_a^b fg=\lim_{\lambda(T)\to0}\sum_{i=1}^n f(x_i)\bigl[h(x_i)-h(x_{i-1})\bigr]$，而

$$\left|\int_a^b fg-\sum_{i=1}^n f(x_i)\bigl[h(x_i)-h(x_{i-1})\bigr]\right|\leqslant M_1\sum_{i=1}^n\omega_i(f)\Delta x_i\to0,$$

最后一步用 [可积的振幅判据](#oscillation-criterion)。 Abel 变换把和式写成

$$\sum_{i=1}^n f(x_i)\bigl[h(x_i)-h(x_{i-1})\bigr]=\sum_{i=1}^{n-1}\bigl[f(x_i)-f(x_{i+1})\bigr]h(x_i)+f(x_n)h(x_n),$$

因 $f$ 单减非负、$h(a)=0$，此和介于 $m f(a)$ 与 $M f(a)$ 之间（$m,M$ 为 $h$ 的最值），故 $\int_a^b fg=f(a)h(\xi)=f(a)\displaystyle\int_a^\xi g$（介值定理）。一般情形对 $f-f(b)$ 用此结论即得。

---

## 20 碎碎念

**$\pm\infty$ 不是实数**：它们只是"无界"的记号，不属于 $\mathbb{R}$；写 $\sup E = +\infty$ 时，意思是 $E$ 无上界。

**保号性**：由 $\varepsilon$–$\delta$（或 $\varepsilon$–$N$）语言推出，证明见 [§7.3](#function-limit-props)。
<a id="sign-preserving-trick"></a>

**分式型极限**：若 $\lim\limits_{x \to a}\dfrac{f(x)}{x - b} = c$，则

$$\lim_{x \to a}f(x) = c\lim_{x \to a}(x - b) = c(a - b).$$

**区间最值**：令 $f'(x) = 0$ 求驻点，与端点值比较；$f''(x) \gt{} 0$ 的驻点是极小值点。
<a id="interval-extremum-comparison"></a>

**隐函数在某点的导数**：若已解出 $\dfrac{dy}{dx} = f(x, y)$，则 $\left.\dfrac{dy}{dx}\right\vert&#95;{(a, b)} = f(a, b)$。演算见 [隐函数求导](/notes/lai-bu-ni-ci-ji-fa/#implicit-example-circle)。
<a id="implicit-derivative-at-point"></a>

---

## 相关笔记

- 主线：[线性代数笔记](/notes/xian-xing-dai-shu-bi-ji/)
- 极限与证明细节：[Stolz定理的证明](/notes/stolz-ding-li-di-zheng-ming/)
- 集合、求和与三角工具：[集合运算律](/notes/ji-he-yun-suan-lv/)、[∑求和运算律](/notes/qiu-he-yun-suan-lv/)、[积化和差 和差化积](/notes/ji-hua-he-cha-he-cha-hua-ji/)
- 可列集专题：[无限可列集等势证明](/notes/wu-xian-ke-lie-ji-deng-shi-zheng-ming/)、[实数集与无理数集不可列证明](/notes/shi-shu-ji-yu-wu-li-shu-ji-bu-ke-lie-zheng-ming/)
- 病态函数：<a href="/notes/e-de-fu-x-fen-zhi-yi-ci-fang-de-wu-qiong-ci-ke-dao-xing/">$e^{-\frac{1}{x}}$的无穷次可导性</a>、[Thomae 函数的连续性](/notes/thomae-han-shu-de-lian-xu-xing/)
