---
layout: note
title: "第 4 章 · 符号智能"
permalink: "/artificial-intelligence-review/ai-courseware/ai-ch4-symbolic/"
description: "符号表示、知识推理与专家系统"
source_note: "人工智能与计算科学 A 课程课件（第4章 符号智能.pdf）；本站按原页转换为图文版，内容未改动。"
review_group: "课程课件"
generated_by: convert_ai_courseware.py
home_link: false
---
> **来源标注**：人工智能与计算科学 A 课程课件（第4章 符号智能.pdf），按原页转换为图文版；请与教材和课堂讲授核对。

<!-- Page 1 -->

《人工智能与计算科学》
主讲教师：
符号智能

![page 1](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-001.jpg)

<!-- Page 2 -->

CONTENT
目录
 4.1  搜索与问题求解
      4.2  知识表示与推理

![page 2](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-002.jpg)

<!-- Page 3 -->

CONTENT
目录
 4.1.1  引言
      4.1.2  搜索的基本概念
 4.1.3  状态空间表示
      4.1.4  搜索策略

![page 3](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-003.jpg)

<!-- Page 4 -->

4
 计算机问题求解
图灵机模型
 计算机
程序
输入数据
输出数据

![page 4](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-004.jpg)

<!-- Page 5 -->

5
人工智能是什么?
人工智能发展历史与概况
Q. What is artificial intelligence?
A. It is the science and engineering of making intelligent
machines, especially intelligent computer programs. It is related
to the similar task of using computers to understand human or
other intelligence, but AI does not have to confine itself to
methods that are biologically observable.
Q. Yes, but what is intelligence?
A.Intelligence is the computational part of the ability to achieve
goals in the world. Varying kinds and degrees of intelligence
occur in people, many animals and some machines.
              John McCarthy coined the phrase AI in 1956
原文引自：http://www.formal.stanford.edu/jmc/whatisai/whatisai.html

![page 5](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-005.jpg)

<!-- Page 6 -->

6
搜索与问题求解
搜索
状态
解

![page 6](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-006.jpg)

<!-- Page 7 -->

7
搜索与问题求解
迷宫问题
迷宫
• 走迷宫是一种常见的游戏。
右图是一个9个格子的迷宫。
• �0是迷宫的入口，��是迷宫
的出口。
• 我们需要从入口开始，找到
一条到达出口的路径。
• 路径越短越好。

![page 7](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-007.jpg)

<!-- Page 8 -->

8
搜索与问题求解
复杂的迷宫？
迷宫问题
• 走迷宫是一种常见的游戏。
右图是一个9个格子的迷宫。
• �0是迷宫的入口，��是迷宫
的出口。
• 我们需要从入口开始，找到
一条到达出口的路径。
• 路径越短越好。

![page 8](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-008.jpg)

<!-- Page 9 -->

9
搜索与问题求解
八数码问题
八数码问题
• 在 3×3 的棋盘上，摆有
八个棋子，每个棋子上标
有 1 至 8 的某一数字。
• 棋盘中留有一个空格。空
格周围的棋子可以移到空
格中。
• 找到一种最少步骤的移动
方法，实现从初始布局到
目标布局的转变。

![page 9](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-009.jpg)

<!-- Page 10 -->

10
搜索与问题求解
传教士和野人问题
传教士与野人
• 有三个传教士和三个野人
过河。只有一条能装下两
个人的船。在河的一方或
者船上，如果野人的人数
大于传教士的人数，那么
传教士就会被吃掉。
• 能不能提出一种安全的渡
河方法呢？

![page 10](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-010.jpg)

<!-- Page 11 -->

CONTENT
目录
 4.1.1  引言
      4.1.2  搜索的基本概念
 4.1.3  状态空间表示
      4.1.4  搜索策略

![page 11](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-011.jpg)

<!-- Page 12 -->

12
搜索与问题求解
搜索与问题的解
搜索是人工智能技术中进行问题求解的基本技术，不管是符
号智能还是计算智能以及统计智能和交互智能，不管是解决
具体应用问题，还是智能行为本身，最终往往都归结为某种
搜索，都要用某种搜索算法来实现。
问题的解：就是从初始状态到目标状态的一组行动序列。
最优解：所有解里面代价最小的解即为最优解。

![page 12](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-012.jpg)

<!-- Page 13 -->

13
搜索与问题求解
搜索要考虑的问题
•
搜索过程是否一定能找到一个解。
•
当搜索过程找到一个解时，如何判断这个解是最优解。
•
搜索过程的时间与空间复杂性如何。
•
搜索过程是否会终止运行或是否会陷入死循环。

![page 13](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-013.jpg)

<!-- Page 14 -->

14
搜索与问题求解
搜索问题的5个组成部分
•
状态空间：对智能体和环境当前情形的描述。（初始状态、目
标状态）
•
动作：从当前时刻所处状态转移到下一时刻所处状态所进行操
作。
•
状态转移：智能体选择了一个动作之后，其所处状态相应变化。
•
路径/代价：一个完整的状态序列。该状态序列被一系列操作所
连接。如一条完整的路径。
•
目标测试：评估当前状态是否为所求解的目标状态。

![page 14](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-014.jpg)

<!-- Page 15 -->

15
搜索与问题求解
八数码问题
•
状态：8个数字方块和空格在棋盘上的分布
•
初始状态：8数码一开始的初始分布
•
动作：移动空格
•
目标测试：检查是否达到目标状态
•
路径代价：每一步代价为1

![page 15](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-015.jpg)

<!-- Page 16 -->

CONTENT
目录
 4.1.1  引言
      4.1.2  搜索的基本概念
 4.1.3  状态空间表示
      4.1.4  搜索策略

![page 16](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-016.jpg)

<!-- Page 17 -->

17
搜索与问题求解
如何让计算机知道问题是什么？
状态空间表示法：状态、操作、状态空间
状态：表示问题求解过程中每一步问题状况的数据结构，一
般用一组数据表示
��= {��0, ��1,  …}
式中每个元素为集合的分量，称为状态变量
•
每个分量给与确定的值时，得到一个具体的状态
•
任何一种类型的数据结构都可以用来描述状态，只要他有
利于问题求解

![page 17](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-017.jpg)

<!-- Page 18 -->

18
搜索与问题求解

![page 18](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-018.jpg)

<!-- Page 19 -->

19
搜索与问题求解

![page 19](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-019.jpg)

<!-- Page 20 -->

20
搜索与问题求解
如何让计算机知道问题是什么？
算符（操作）：当对一个问题状态使用某个可用操作时，它
将引起该状态中某些分量值的变化，从而使问题从一个具体
状态变为另一个具体状态。
•
算符可理解为状态集合上的一个函数，它描述了状态之间
的关系。
•
算符可以是某种操作、规则、行为、变化、函数、算子、
过程等。
•
算符也成为操作，问题的状态也只能经过定义在其上的这
种操作而改变。

![page 20](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-020.jpg)

<!-- Page 21 -->

21
搜索与问题求解

![page 21](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-021.jpg)

<!-- Page 22 -->

22
搜索与问题求解

![page 22](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-022.jpg)

<!-- Page 23 -->

23
搜索与问题求解
如何让计算机知道问题是什么？
状态空间：利用状态变量和操作符号，表示系统或问题的有
关知识的符号体系，状态空间是一个四元组：
 �, �, �0, �
其中， �表示集合状态， �表示操作算子的集合， �0是包含
问题的初始状态，�是的非空子集，是若干具体状态或满足
某些性质的路径信息描述。

![page 23](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-023.jpg)

<!-- Page 24 -->

24
搜索与问题求解
八数码状态空间的表示
状态集 ：所有摆法
S
操作算子：
将空格向上移Up
将空格向左移Left
将空格向下移Down
将空格向右移Right

![page 24](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-024.jpg)

<!-- Page 25 -->

25
搜索与问题求解
八数码状态空间的表示

![page 25](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-025.jpg)

<!-- Page 26 -->

26
搜索与问题求解
状态空间的图表示
状态图
状态空间的图示形式称
为状态空间图。其中图
的节点表示状态，图的
边表示算符。
（状态）
（操作算子）

![page 26](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-026.jpg)

<!-- Page 27 -->

CONTENT
目录
 4.1.1  引言
      4.1.2  搜索的基本概念
 4.1.3  状态空间表示
      4.1.4  搜索策略

![page 27](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-027.jpg)

<!-- Page 28 -->

28
搜索与问题求解
搜索策略
• 盲目的图搜索策略
• 启发式图搜索策略

![page 28](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-028.jpg)

<!-- Page 29 -->

29
搜索与问题求解
回溯策略
迷宫问题
• 从初始状态出发，不停地、试探性地
寻找路径，直到它到达目的或“不可
解结点”，即“死胡同”为止。
• 若它遇到不可解结点就回溯到路径中
最近的父结点上，查看该结点是否还
有其他的子结点未被扩展。若有，则
沿这些子结点继续搜索；如果找到目
标，就成功退出搜索，返回解题路径。

![page 29](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-029.jpg)

<!-- Page 30 -->

30
搜索与问题求解
回溯搜索算法
PS（path states）表：保存当前搜索路径上的状态。如果找
到了目的，PS就是解路径上的状态有序集。
NPS（new path states）表：新的路径状态表。它包含了等待
搜索的状态，其后裔状态还未被搜索到，即未被生成扩展 。
NSS（no solvable states）表：不可解状态集，列出了找不到
解题路径的状态。如果在搜索中扩展出的状态是它的元素，
则可立即将之排除，不必沿该状态继续搜索。

![page 30](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-030.jpg)

<!-- Page 31 -->

31
搜索与问题求解

![page 31](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-031.jpg)

<!-- Page 32 -->

32
搜索与问题求解

![page 32](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-032.jpg)

<!-- Page 33 -->

33
搜索与问题求解

![page 33](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-033.jpg)

<!-- Page 34 -->

34
搜索与问题求解

![page 34](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-034.jpg)

<!-- Page 35 -->

35
搜索与问题求解

![page 35](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-035.jpg)

<!-- Page 36 -->

36
搜索与问题求解

![page 36](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-036.jpg)

<!-- Page 37 -->

37
搜索与问题求解
图搜索算法（深度优先、宽度优先、最好优先搜索等）回溯思想：
•
用未处理状态表（NPS）使算法能返回（回溯）到其中任一状
态。
•
用一张“死胡同”状态表（NSS）来避免算法重新搜索无解的
路径。
•
在PS 表中记录当前搜索路径的状态，当满足目的时可以将它
作为结果返回。
•
为避免陷入死循环必须对新生成的子状态进行检查，看它是否
在该三张表中 。

![page 37](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-037.jpg)

<!-- Page 38 -->

38
搜索与问题求解
宽度优先搜索(breadth-first search，
广度优先搜索): 以接近起始节点的程
度（深度）为依据，进行逐层扩展的
节点搜索方法。
特点:
•
每次选择深度最浅的节点首先扩
展，搜索是逐层进行的；
•
一种高价搜索，但若有解存在，
则必能找到它。
0S
1
2
3
4
5
6
7
8
9
10

![page 38](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-038.jpg)

<!-- Page 39 -->

39
搜索与问题求解
•
open表（NPS表）：已经生成出
来但其子状态未被搜索的状态。
•
closed表（ PS表和NSS表的合
并）：记录了已被生成扩展过的
状态。
0S
1
2
3
4
5
6
7
8
9
10

![page 39](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-039.jpg)

<!-- Page 40 -->

40
搜索与问题求解
以八数码问题为例 （宽度优先搜索）
初始状态
目标状态

![page 40](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-040.jpg)

<!-- Page 41 -->

41
搜索与问题求解

![page 41](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-041.jpg)

<!-- Page 42 -->

42
搜索与问题求解
深度优先搜索（Depth-first Search): 首先扩展最新产生的节点, 深
度相等的节点按生成次序的盲目搜索。
特点：扩展最深的节点的结果使得搜索沿着状态空间某条单一的路
径从起始节点向下进行下去；仅当搜索到达一个没有后裔的状态时，
才考虑另一条替代的路径。

![page 42](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-042.jpg)

<!-- Page 43 -->

43
搜索与问题求解
在深度优先搜索中，当搜索到某一个状态时，它所有的子状态以
及子状态的后裔状态都必须先于该状态的兄弟状态被搜索。
为了保证找到解，应选择合适的深度限制值，或采取不断加大深
度限制值的办法，反复搜索，直到找到解。

![page 43](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-043.jpg)

<!-- Page 44 -->

44
搜索与问题求解
深度优先搜索并不能保证第一次搜索到的某个状态时的路径是到
这个状态的最短路径。
对任何状态而言，以后的搜索有可能找到另一条通向它的路径。
如果路径的长度对解题很关键的话，当算法多次搜索到同一个状
态时，它应该保留最短路径。

![page 44](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-044.jpg)

<!-- Page 45 -->

45
搜索与问题求解
初始状态
目标状态
以八数码问题为例 （深度优先搜索-有深度限制）

![page 45](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-045.jpg)

<!-- Page 46 -->

46
搜索与问题求解

![page 46](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-046.jpg)

<!-- Page 47 -->

47
搜索与问题求解
搜索策略
• 盲目的图搜索策略
• 启发式图搜索策略

![page 47](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-047.jpg)

<!-- Page 48 -->

48
搜索与问题求解
什么是启发式信息
用来简化搜索过程有关具体问题领域的特性的信息叫做启发
信息。
启发式图搜索策略（利用启发信息的搜索方法）的特点：重
排OPEN表，选择最有希望的节点加以扩展。
种类：A、A*算法等。

![page 48](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-048.jpg)

<!-- Page 49 -->

49
搜索与问题求解
运用启发式策略的两种基本情况
•
一个问题由于存在问题陈述和数据获取的模糊性，可能会
使它没有一个确定的解。
•
虽然一个问题可能有确定解，但是其状态空间特别大，搜
索中生成扩展的状态数会随着搜索的深度呈指数级增长。

![page 49](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-049.jpg)

<!-- Page 50 -->

50
搜索与问题求解
运用启发式策略的两种基本情况
•
一个问题由于存在问题陈述和数据获取的模糊性，可能会
使它没有一个确定的解。
•
虽然一个问题可能有确定解，但是其状态空间特别大，搜
索中生成扩展的状态数会随着搜索的深度呈指数级增长。

![page 50](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-050.jpg)

<!-- Page 51 -->

51
搜索与问题求解
求解问题中能利用的大多是非完备的启发信息：
•
求解问题系统不可能知道与实际问题有关的全部信息，因而无
法知道该问题的全部状态空间，也不可能用一套算法来求解所
有的问题。
•
有些问题在理论上虽然存在着求解算法，但是在工程实践中，
这些算法不是效率太低，就是根本无法实现。
一字棋：9！，西洋跳棋：1078，国际象棋：10120，围棋：10761。
假设每步可以搜索一个棋局，用极限并行速度（10-104年/步）来处理，搜
索一遍国际象棋的全部棋局也得1016年即1亿亿年才可以算完！

![page 51](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-051.jpg)

<!-- Page 52 -->

52
搜索与问题求解
估价函数
估价函数（evaluation function）：估算节点“希望”程度的量度。
估价函数值� �  ：从初始节点经过节点�到达目标节点的路径的
最小代价估计值，其一般形式是
� � = � � + ℎ �
� � ：从初始节点 S0 到节点�的实际代价 ；
ℎ � ：从节点�到目标节点 Sg 的最优路径的估计代价，称为启发
函数。

![page 52](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-052.jpg)

<!-- Page 53 -->

53
搜索与问题求解
估价函数
ℎ � 比重大：降低搜索工作量，但可能导致找不到最优解；
ℎ � 比重小：一般导致工作量加大，极限情况下变为盲目搜索，
但可能可以找到最优解。
实现A算法的关键是� � 的计算，其中� � 可以通过已有的搜索
结果计算得到，启发函数ℎ � 则需要根据问题定义。

![page 53](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-053.jpg)

<!-- Page 54 -->

54
搜索与问题求解
八数码问题的启发函数
启发函数1: 取一棋局与目标棋局相比，其位置
不符的数码数目，例如 h(S0) = 5;
启发函数2: 各数码移到目标位置所需移动的距
离的总和,例如 h(S0) =6;
启发函数3：对每一对逆转数码乘以一个倍数,
例如3倍，则h (S0) =3;
启发函数4：将位置不符数码数目的总和与3倍
数码逆转数目相加，例如 h (S0) =8。
2
1
3
7
6
4
8
5
1
2
3
8
4
7
6
5
初始棋局
目标棋局

![page 54](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-054.jpg)

<!-- Page 55 -->

55
搜索与问题求解
八数码问题
令ℎ � =不在位将牌的个数
2
8
3
1
6
4
7
5
1
2
3
8
4
7
6
5
初始状态
目标状态

![page 55](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-055.jpg)

<!-- Page 56 -->

56
搜索与问题求解
A*算法
在A算法中，如果启发函数ℎ � 满足如下条件
ℎ � ≤ℎ∗ �
则可以证明当问题有解时，A算法一定可以得到一个耗散值最
小的结果，也即最佳解。满足该条件的A算法称为A*算法。

![page 56](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-056.jpg)

<!-- Page 57 -->

57
搜索与问题求解
A*算法
如果启发函数h(n)满足以下条件：
ℎ �� −ℎ �� ≤� ��, �� 且ℎ � = 0
其中��是��的子节点，�是目标节点，� ��, �� 是��与��之间的
耗散值。
则称启发函数h(n)满足单调限制条件。

![page 57](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-057.jpg)

<!-- Page 58 -->

58
搜索与问题求解
思考题
汉诺塔问题由三根柱子和若干个直径大小不一的圆盘组成，圆
盘通常从大到小叠放在其中一根柱子上，形成一个圆盘塔。目
标是将这个塔从初始柱子移动到目标柱子，且满足以下规则：
1.每次只能移动一个圆盘。
2.圆盘只能放在柱子顶端。
3.不能将大圆盘放在小圆盘上面。
思考：
• 如何表示状态空间？
• 如何用宽度优先搜索解决问题？

![page 58](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-058.jpg)

<!-- Page 59 -->

CONTENT
目录
 4.1  搜索与问题求解
      4.2  知识表示与推理

![page 59](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-059.jpg)

<!-- Page 60 -->

CONTENT
目录
 4.2.1 知识表示
      4.2.2 知识推理

![page 60](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-060.jpg)

<!-- Page 61 -->

61
知识表示
知识
我们听说过搜狗的机器人汪仔，也见过许多智能问答系统，那
么请思考一个问题：
如果汪仔和问答系统没有掌握类似人的相关知识，如何具有智
能？

![page 61](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-061.jpg)

<!-- Page 62 -->

62
知识表示
知识表示基本概念
知识表示就是把人类知识符号化或模型化，转换为机器内部的
一种数据结构，使得计算机能够方便地存储、处理和利用。
知识表示方法：
•
一阶谓词逻辑表示法
•
产生式表示方法
•
语义网络表示方法
•
框架表示方法

![page 62](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-062.jpg)

<!-- Page 63 -->

63
知识表示
一阶谓词逻辑
• 人类的一条知识一般可以由具有完整意义的一句话或几句话表示出来，
用形式化方法描述，即为：用一个或多个谓词方式表示对象属性。这
里的对象属性具有层次，在谓词用法中，这种层次叫做“阶”。
• 所谓“一阶谓词”就是指刻画个体属性的谓词，例如“超重”、“蓝
色”、“等于”这类谓词都适用于个体概念，因为他允许使用量化陈
述的公式。
• 所以一阶谓词逻辑是使用于数学、哲学、语言学及计算机科学中的一
种形式系统。
• 一阶谓词逻辑是一种最早应用于人工智能中的表示方法。

![page 63](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-063.jpg)

<!-- Page 64 -->

64
知识表示
知识的谓词逻辑表示
对于多个具有逻辑关系的一阶谓词，常用谓词连接词将他们
关联。
•
“杜甫是诗人”这一知识，或者说这一事实，可以用一阶
谓词表示为：POET(dupu)，POET表示谓词名“诗人”，
dupu表示个体“杜甫”。
•
“9>6”这一知识，可用一阶谓词表示为：GREATER(9, 6)。

![page 64](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-064.jpg)

<!-- Page 65 -->

65
知识表示
知识的谓词逻辑表示
一阶谓词的一般形式为：P(x1, x2, …, xn)
其中，P是谓词名，x1, x2, …, xn是个体。
常用谓词连接词：
否定（ ¬ ）：表示否定后面的命题；
合取（∧）：表示连接的两个命题具有“与”关系；
析取（∨）：表示连接的两个命题具有“或”关系；
蕴涵（→）：表示条件关系，如P→Q，即表示“如果P，则Q”。

![page 65](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-065.jpg)

<!-- Page 66 -->

66
知识表示
知识的谓词逻辑表示
用这些谓词连接词可以表达更复杂的谓词逻辑公式。
既可以表示事物的状态、属性和概念等事实性知识，
也可以表示事物间具有确定因果关系的规则性知识
。
•
事实性知识的谓词逻辑表示法：通常由合取符号(∧)和析
取符号(∨)两种连接词联接形成谓词公式。
•
“规则性知识谓词逻辑表示法：通常由蕴涵符号(→)联接
形成谓词公式，也称为蕴涵式。

![page 66](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-066.jpg)

<!-- Page 67 -->

67
知识表示
知识的谓词逻辑表示
谓词逻辑真值表

![page 67](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-067.jpg)

<!-- Page 68 -->

68
知识表示
知识的谓词逻辑表示
[例4-1] 请用谓词公式表示事实性知识：“张智是学生，王能
也是学生”。
按上述的一般谓词形式和谓词连接词可表示如下：
ISSTUDENT（zhangzhi） ∧ ISSTUDENT（wangneng）
这里，ISSTUDENT（x）是一个谓词，表示x是学生；谓词
连接词“∧”将两个谓词连接，表示“张智是学生并且王能
也是学生”这一事实性知识。

![page 68](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-068.jpg)

<!-- Page 69 -->

69
知识表示
知识的谓词逻辑表示
[例4-2] 请用谓词公式表示规则：如果张智大于18岁，则张智成
年。
与[例4-1]同理可以表示为：
GREATER（zhangzhi，18）→ISADULT（zhangzhi）
谓词GREATER（zhangzhi，18）表示“张智大于18岁”的事实，
谓词ISADULT（zhangzhi）表示了“张智成年”的事实，而符
号“→”将两个谓词连接，则构成了条件关系：“如果张智大
于18岁，则张智成年”，这就表示了规则性知识的谓词逻辑。

![page 69](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-069.jpg)

<!-- Page 70 -->

70
知识表示
知识的谓词逻辑表示
用谓词公式表示知识通常分为以下三个步骤：
① 根据知识定义谓词和相关个体，确定每个谓词及个体的确切
含义；
② 根据所要表达的事物或概念，为每个谓词中的变元（变量）
赋值；
③ 根据所要表达知识的语义，用适当的联接词将各个谓词联接
起来，形成谓词公式。

![page 70](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-070.jpg)

<!-- Page 71 -->

71
知识表示
知识的谓词逻辑表示
[例4-3]  设有一组事实性知识如下：
张辉是一名计算系的学生，但他不喜欢编程序。
李鹏比他父亲长得高。
人人爱劳动。
请用谓词公式表示这些知识。
按照表示知识的步骤，分为三步完成。

![page 71](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-071.jpg)

<!-- Page 72 -->

72
知识表示
知识的谓词逻辑表示
第一步：首先需要定义的谓词如下：
COMPUTER（x）：x是计算机系的学生。
LIKE（x，y）：x喜欢y。
HIGHER（x，y）：x比y长得高。
LOVE（x，y）：x爱y。
MAN（x）：x是人。
以上谓词涉及的个体确切含义有：张辉(zhanghui)，编程序
(programming)，李鹏(lipeng)，以father(lipeng)表示李鹏的父亲。

![page 72](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-072.jpg)

<!-- Page 73 -->

73
知识表示
知识的谓词逻辑表示
第二步：将这些个体代入谓词中，得到
COMPUTER(zhanghui),LIKE(zhanghui,programming),
HIGHER(lipeng,father（lipeng）), LOVE(x,labour)
第三步：根据题中语义，用逻辑联接词将谓词连接，就得到了
表示上述知识的谓词公式如下：
COMPUTER(zhanghui) ∧ ¬ LIKE(zhanghui, programming)
HIGHER(lipeng, father(lipeng))
(∀x)MAN(x) →LOVE(x,labour)

![page 73](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-073.jpg)

<!-- Page 74 -->

74
知识表示
一阶谓词表示法的优点和缺点
优点：
    ①自然性。谓词逻辑表达与自然语言接近。
    ②精确性。只有“真”和“假”两种结果。
    ③易实现。比较容易转换为计算机的内部形式。
    ④严密性。谓词逻辑具有严密的推理规则。
缺点：
    ①不适合表示不确定性和模糊性的知识。
    ②难以表示启发性知识及元知识。
    ③随着知识数目的增大，推理规则可能出现组合式爆炸。

![page 74](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-074.jpg)

<!-- Page 75 -->

75
知识表示
其他表示方法
产生式表示方法，表示具有因果关系的规则知识。例如：“IF
某动物会飞 AND 会下蛋 THEN该动物是鸟”，这就是因果关系
非常明显的知识，所以用“IF   THEN  ”这样的规则表示。
语义网络表示方法，用实体及其语义关系来表达知识的一种有
向网络图，他既可以表示独立的事实性知识，也可以表示事实
性知识之间的复杂联系。具有直观、自然、便于联想、表达能
力强且灵活、符合人类的思维习惯等诸多优点。

![page 75](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-075.jpg)

<!-- Page 76 -->

76
知识表示
其他表示方法
[例4-4]  关于“鸟、喜鹊、翅膀、巢”有两个知识：“喜鹊是鸟
，所有鸟都有翅膀。”；“A是一只喜鹊，并且有一个叫做
NEST-1的巢。”这是两个独立的事实，但是他们之间有联系，
请用语义网络表示方法描述。

![page 76](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-076.jpg)

<!-- Page 77 -->

77
知识表示
情景问题
对于我们前面提到的计算机处理家庭日常问题，比如家用电器
故障、断电等日常问题的处理，你能想到多少条知识呢？适合
用哪种知识表示方法来表示呢？还有一种框架表示方法 ，请扫
描电子文档或查阅其它资料，判断是否适合我们的问题表示？

![page 77](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-077.jpg)

<!-- Page 78 -->

CONTENT
目录
 4.2.1 知识表示
      4.2.2 知识推理

![page 78](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-078.jpg)

<!-- Page 79 -->

79
知识推理
基本概念
知识表示是把知识用某种模式表示出来存储到计算机中，但是
这距离人工智能的要求还远远不够，还需要进行知识求解。推
理是求解的一种基本方法，是从已知事实出发，运用已掌握的
知识，推导出其中蕴含的事实性结论，或归纳出某些新的结论
的过程。
知识推理方法：
•
确定性推理
•
不确定性推理

![page 79](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-079.jpg)

<!-- Page 80 -->

80
知识推理
知识推理方法分类
l
确定性推理：推理时所用的知识与证据都是确定的，推出的
结论也是确定的，其真值或者为真或者为假。
l
不确定性推理：推理时所用的知识与证据不都是确定的，推
出的结论也是不确定的。
似然推理
近似推理或模糊推理
不确定性推理
（概率论）
（模糊逻辑）

![page 80](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-080.jpg)

<!-- Page 81 -->

81
知识推理
确定性推理
确定性推理是指推理时所用的知识都是准确的，进行逻辑推理之
后形成的结论也是准确的（或为真，或为假）。确定性推理主要
有自然演绎推理和归结演绎推理。
•
所谓自然演绎推理就是从一组已知为真的事实出发，直接运用
经典逻辑中的推理规则推出结论的过程称为自然演绎推理。
•
自然演绎推理证明过程自然，易于理解，推理规则丰富。但缺
点是容易产生组合爆炸，即：推理过程中得到的中间结论一般
按指数规律递增，难以实现。所以就有归结演绎推理。

![page 81](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-081.jpg)

<!-- Page 82 -->

82
知识推理
确定性推理
假言三段论法（又称假言推理或基于规则的演绎推理），
其基本形式为：P→Q, Q→R ⇒ P→R
表示如果谓词公式P→Q和Q→R均为真，则谓词公式P→R也为真。
假言推理可表示为：P, P→Q ⇒ Q
式中表示：如果谓词公式P和P→Q均为真，则推出Q也为真。
拒绝式的一般形式为：P→Q, ¬ Q ⇒ ¬ P
式中表示：如果谓词公式P→Q为真且Q为假，则推出P也为假。

![page 82](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-082.jpg)

<!-- Page 83 -->

83
知识推理
确定性推理
[例4-5]  设有下列事实性知识：
张辉喜欢所有编程的课，所有程序设计语言课都是编程的课，C
是一门程序设计语言课。
求证：张辉喜欢C这门课。
证明：
首先定义谓词：
PROG（x）：x是编程的课。
LIKE（x，y）：x喜欢y。
LANG（x）：x是一门程序设计语言课。

![page 83](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-083.jpg)

<!-- Page 84 -->

84
知识推理
确定性推理
将已知事实代入谓词中，得到谓词公式如下：
PROG (x) → LIKE(zhanghui, x)
(∀x) (LANG (x) →PROG（x）)
LANG (C)
应用自然演绎推理：
LANG (y) →PROG（y）全程固化
LANG (C)，LANG (y) →PROG（y）⇒ PROG (C) 假言推理
PROG (C)，PROG (x) → LIKE(zhanghui, x) ⇒ LIKE(zhanghui, C) 假言推理
所以，张辉喜欢C这门课。

![page 84](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-084.jpg)

<!-- Page 85 -->

85
知识推理
不确定性推理
不确定性推理是指推理时所用的知识与证据不都是准确的，推理
规则是不确定的，推理的结论也是不完全准确的。用于解决某些
难以用确定性推理解决的问题。
简单实用的不确定性推理方法有：
•
可信度方法
•
证据理论
•
模糊推理

![page 85](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-085.jpg)

<!-- Page 86 -->

86
知识推理
不确定性推理
①可信度方法
C-F模型是基于可信度表示的不确定性推理的基本方法。从不
确定的初始证据出发，不断运用相关的不确性知识，逐步推出
最终结论和该结论可信度的过程。比较直观、易于理解，领域
专家凭经验就可以给出其度量值。
②证据理论
用集合表示命题的一种处理不确定性的理论，通过概率分配函
数、信任函数和似然函数等描述和处理不确定性。

![page 86](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-086.jpg)

<!-- Page 87 -->

87
知识推理
不确定性推理
③模糊推理
用于处理由于事物自身所具有的模糊性引起的不确定性，其基
本思想就是把推理模式中用词语描述的一组推理规则转换成描
述中变项之间的一种模糊关系。例如，用“IF…THEN”规则
描述控制逻辑，这些规则中的变量值可能有模糊的边界。

![page 87](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-087.jpg)

<!-- Page 88 -->

88
知识推理
练习与思考
1.如何根据不同知识的特点选择合适的知识表示方法？
2.已知如下事实：
•
如果断电，电灯和电器会停止工作；
•
保险熔断会引起断电；
•
过量用电会引起保险熔断；
•
如果灯泡故障，应该更换灯泡；
通过推理求证过量用电会引起电灯停止工作。

![page 88](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-088.jpg)

<!-- Page 89 -->

89
总结
搜索与问题求解
•
搜索是人工智能技术中进行问题求解的基本技术。
•
问题的解就是从初始状态到目标状态的一组行动序列。
•
搜索要考虑的问题包括，是否有解，是否最优解，搜索过程
的复杂度。
•
搜索策略包括盲目的图搜索和启发式图搜索

![page 89](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-089.jpg)

<!-- Page 90 -->

90
总结
知识表示与推理
•
知识表示就是把人类知识符号化或模型化，转换为机器内部
的一种数据结构，使得计算机能够方便地存储、处理和利用。
•
“一阶谓词”就是指刻画个体属性的谓词，优点包括：自然
性、精确性、易实现、严密性；缺点包括：不适合表示不确
定性和模糊性知识、难以表示启发性知识、随着知识数目的
增大，推理规则可能出现组合式爆炸。
•
知识推理包括确定性推理和不确定性推理。

![page 90](/assets/review/ai-courseware/ai-ch4-symbolic/extracted/image-090.jpg)
