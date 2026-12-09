---
layout: note
title: "第 5 章 · 机器学习基础"
permalink: "/artificial-intelligence-review/ai-courseware/ai-ch5-ml/"
description: "监督学习与典型机器学习方法"
source_note: "人工智能与计算科学 A 课程课件（第5章 机器学习基础.pdf）；本站按原页转换为图文版，内容未改动。"
review_group: "课程课件"
generated_by: convert_ai_courseware.py
home_link: false
---
> **来源标注**：人工智能与计算科学 A 课程课件（第5章 机器学习基础.pdf），按原页转换为图文版；请与教材和课堂讲授核对。

<!-- Page 1 -->

主讲教师：
《人工智能与计算科学》
机器学习基础

![page 1](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-001.jpg)

<!-- Page 2 -->

CONTENTS
目录
 5.1  机器学习的概念
      5.2  监督学习
      5.3  无监督学习
      5.4  强化学习

![page 2](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-002.jpg)

<!-- Page 3 -->

3
机器学习
概念
机器学习是人工智能领域的核心分支，旨在赋予计算机系统
“从数据中自动学习并改进性能”的能力。其本质是通过算
法解析数据、提取模式，并将这些模式转化为可用于预测或
决策的模型。
与传统编程不同，机器学习无需人为显式编写规则，而是让
计算机通过对大量数据的学习自主发现规律。例如，垃圾邮
件识别系统通过分析海量邮件数据中的文本特征，自动训练
出能够区分垃圾邮件与正常邮件的模型。

![page 3](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-003.jpg)

<!-- Page 4 -->

4
机器学习
概念
Tom M. Mitchell在《机器学习》一书中对学习的定义是：对
于某类任务T和性能度P，如果一个计算机程序在T上以P衡量
的性能随着经验E而自我完善，那么我们称这个计算机程序
从经验E中学习。
机器学习的分类方式多样，不同的分类方式反映了机器学习
领域的不同研究角度和应用场景。其中按学习方式分类是最
常见的角度之一，主要包括有监督学习、无监督学习和强化
学习三种类型。

![page 4](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-004.jpg)

<!-- Page 5 -->

5
机器学习
机器学习方法分类
机器学习
监督学习
回归
分类
无监督学习
降维
聚类
强化学习

![page 5](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-005.jpg)

<!-- Page 6 -->

6
机器学习
监督学习的概念
简单来说，监督学习就像是一个学生在学习过程中需要老师
给出正确答案的过程。
��!
��?
问题
答案

![page 6](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-006.jpg)

<!-- Page 7 -->

7
机器学习
监督学习的概念
这里的“监督”意味着在训练阶段，我们会提供给模型一些数
据�i ，并且告诉它这些数据对应的正确结果�i是什么。即监
督学习需要带标签的训练数据才能完成学习。
��!
��?
输入数据
数据标签
带标签的训练数据(�i, �i)

![page 7](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-007.jpg)

<!-- Page 8 -->

8
机器学习
监督学习的概念
学生作为模型�(.)，其目标是通过学习这些输入和输出之间的
关系，来预测未知数据的输出，即从数据中找答案。
�′i = �(�i)!
�(.)

![page 8](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-008.jpg)

<!-- Page 9 -->

9
机器学习
监督学习的概念
监督学习的过程，就是用当前模型的预测�′i = �(�i)与对应值
标签�i做比较，然后根据误差对模型进行不断修正的过程。
��!
�′i = �(�i)?
�(.)
预测
修正

![page 9](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-009.jpg)

<!-- Page 10 -->

10
机器学习
监督学习的类别
常见的监督学习任务有回归和分类：
回归问题
分类问题

![page 10](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-010.jpg)

<!-- Page 11 -->

11
机器学习
回归的概念
回归（Regression）：回归任务就
像是一个预测游戏，你尝试根据一
些已知的信息来猜测一个数值。例
如给定当地房子的面积（ �i ），你
来预测该房子的价格（ �i ）。
在回归问题中，标签的值是连续的。

![page 11](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-011.jpg)

<!-- Page 12 -->

12
机器学习
回归的应用
在回归问题中，我们尝试建立一个模型，该模型能够基于一
个或多个自变量来预测一个因变量。例如房价预测，股票价
格预测等。
房价预测
股票价格预测

![page 12](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-012.jpg)

<!-- Page 13 -->

13
机器学习
分类的概念
分类（Classification）：分类任务
即根据事物的特征来把它们分到不
同类别。例如根据动物的图片（ �i ）
来区分图片中是猫还是狗（�i ） 。
在分类任务中，标签�i 是离散的，
并且预定义了含义，例如0表示猫，
1表示狗。

![page 13](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-013.jpg)

<!-- Page 14 -->

14
机器学习
分类的应用
在分类问题中，我们尝试建立一个模型，该模型能够根据输入
数据的特征将数据分配到预先定义好的类别中。例如检测一封
邮件是否是垃圾邮件，判断患者是否患有疾病等应用场景。
垃圾邮件分类
辅助病患诊断

![page 14](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-014.jpg)

<!-- Page 15 -->

15
机器学习
无监督学习的概念
如果说监督学习是从数据�i中找到标准答案�i。那么无监督学
习在没有标签或正确答案的情况下，自己探索数据的过程。
监督学习
无监督学习

![page 15](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-015.jpg)

<!-- Page 16 -->

16
机器学习
无监督学习的概念
无监督学习是机器学习中独特且关键的分支，无需人工标注标
签，专注挖掘数据内在潜藏的结构、模式与关系。
总的来说，无监督学习就像一个数据侦探，能帮我们从看似混
乱的数据里找出内在的规律和联系，为各行业的数据分析与决
策提供有力支持。

![page 16](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-016.jpg)

<!-- Page 17 -->

17
机器学习
无监督学习的概念
常见的无监督学习任务包括降维、聚类：

降维
聚类

![page 17](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-017.jpg)

<!-- Page 18 -->

18
机器学习
无监督学习的概念
无监督学习通过降维简化数据复杂度，就像给数据减肥，把复
杂的数据去掉一些没用的信息，让它变得简单好处理，比如把
高清大图压缩成小图，还能保持主要画面内容。
借聚类实现数据自然分组，就是把相似的数据归到一个小组，
比如把购物网站的用户按购买习惯分成不同的群体，这样商家
就能针对不同群体推荐商品；还能应用于异常检测、关联规则
挖掘等。

![page 18](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-018.jpg)

<!-- Page 19 -->

19
机器学习
降维的概念
降维（Dimensionality Reduction）：事物
可以用不同的属性描述，事物的属性或
特性叫做特征（feature），例如人的身
高、年龄、性别。而从许多特征中挑出
最有用的特征，或者将多种特征合并简
化的过程即降维。

![page 19](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-019.jpg)

<!-- Page 20 -->

20
机器学习
聚类的概念
聚类（Clustering）：将事物根
据其特征分组成多个簇，使得
同一个簇内的事物相似度高，
不同簇内的事物相似度低的过
程即聚类。

![page 20](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-020.jpg)

<!-- Page 21 -->

21
机器学习
强化学习的概念
强化学习作为机器学习的重要分支，其核心思想源于生物行
为主义理论与优化控制理论的融合——智能体通过与环境的
持续交互，基于行为结果的奖励反馈调整策略，最终实现累
积奖励最大化的目标。

![page 21](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-021.jpg)

<!-- Page 22 -->

22
机器学习
强化学习的概念
强化学习就像学习骑自行车的过程。其核心是智能体（Agent）
通过与环境（ Environment ）的交互来学习最佳策略
（Policy），即在给定状态下选择最佳动作的规则。

![page 22](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-022.jpg)

<!-- Page 23 -->

23
机器学习
强化学习的要素
强化学习过程
强化学习的要素包括：
•
环境（Environment）
•
智能体（Agent）
•
状态(State)
•
动作(Action)
•
奖励(Reward)
他们的关系如右图所示。

![page 23](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-023.jpg)

<!-- Page 24 -->

24
机器学习
强化学习的要素
理解这五大要素的内涵与交互关系，是掌握强化学习算法设
计的关键。接下来将通过一个简单的示例来逐一解析：
•
作为交互舞台的环境如何建模动态系统？
•
承担决策任务的智能体具有怎样的架构设计？
•
状态如何表征环境信息？
•
动作空间包含哪些决策选项？
•
以及核心驱动信号奖励如何定义任务目标。
通过拆解这些基础要素，我们将揭开强化学习“从试错到最
优”的学习机制本质。

![page 24](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-024.jpg)

<!-- Page 25 -->

25
机器学习
强化学习的要素
强化学习过程
假设你正在学习如何骑自行车，
此时：
•
你就是智能体。
•
自行车和周围环境（比如路面、
障碍物、天气等）就是环境。
•
当你骑自行车时的每一刻（是
否保持平衡）就是一个状态。

![page 25](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-025.jpg)

<!-- Page 26 -->

26
机器学习
强化学习的要素
强化学习过程
•
你选择的每一个操作（比如转
动方向、加速、减速等）就是
动作。
•
你保持平衡或者摔倒后得到的
经验或感觉就是奖励。保持平
衡可以理解为正奖励，摔倒了
可以理解为负奖励。

![page 26](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-026.jpg)

<!-- Page 27 -->

CONTENTS
目录
 5.1  机器学习的概念
      5.2  监督学习
      5.3  无监督学习
      5.4  强化学习

![page 27](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-027.jpg)

<!-- Page 28 -->

28
监督学习
概览
监督学习
回归
线性回归
多项式回归
LASSO回归
岭回归
分类
K近邻
决策树
支持向量机
下划线表示拓展内容

![page 28](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-028.jpg)

<!-- Page 29 -->

29
监督学习
本节要点：
•
什么是回归分析？
•
什么是线性回归、多项式回归？
•
什么是过拟合？
•
如何避免回归中的过拟合？
•
什么是分类？
•
K最近邻算法的核心思想？
•
如何选择最合适的K值？
•
什么是决策树？

![page 29](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-029.jpg)

<!-- Page 30 -->

30
回归分析
回归分析概念
回归（Regression）：回归分析是
一种监督学习方法，用于研究自变
量与因变量之间的关系，并据此预
测因变量的值。
即回归任务的目标是从离散的数据
点中找到数据之间的关联，得到连
续的线，一旦我们有了这根线，就
可以用它来预测新的数据点大概会
落在哪里。

![page 30](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-030.jpg)

<!-- Page 31 -->

31
回归分析
线性回归概述
线性回归：最简单的回归算
法，用于根据已知数据预测
与之线性相关的未知数据。
例如给定当地房子的面积，
你来预测该房子的价格。
核心目标：是寻找一个或多
个自变量与因变量之间的线
性关系。
一元线性回归
（一个自变量）
多元线性回归
（多个自变量）

![page 31](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-031.jpg)

<!-- Page 32 -->

32
回归分析
一元线性回归公式
只涉及一个自变量和一个因变量
一元线性回归：
一元线性回归
�= β0 + β1�+ ϵ
其中：�是因变量， �是自变量，�0
是截距项，�1,  是自变量的系数，�
是误差项。

![page 32](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-032.jpg)

<!-- Page 33 -->

33
回归分析
多元线性回归公式
类似地，多元线性回归的模型函数
如下：
 �= β0 + β1�1 + β2�2 + … + β���+ �
其中：� 是因变量，�1, �2, …, �� 是自
变量，�0 是截距项，�1, �2, …, �� 是
各自变量的系数，� 是误差项。
多元线性回归

![page 33](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-033.jpg)

<!-- Page 34 -->

34
回归分析
如何求解β0, β1?
线性回归的目标是得到一条直线，使得直线与现有所有数据点
(�i, �i)之间的误差ϵ平方和，即残差平方和（RSS）最小:

绿线表示误差
误差平方和
RSS(β0, β1) =
�=1
�
(��−β0 −β1��)2

![page 34](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-034.jpg)

<!-- Page 35 -->

35
回归分析
如何求解β0, β1?
利用梯度下降法，迭代优化残差平
方和（RSS）不断趋于最小（曲线
底部），使得RSS最小的β0, β1值组
合即最终结果。

RSS(β0, β1) =
�=1
�
(��−β0 −β1��)2
红线表示RSS值
虚线表示梯度方向
更详细的求解和实践可参考链接：
http://zh.gluon.ai/chapter_deep-learning-basics/linear-regression.html

![page 35](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-035.jpg)

<!-- Page 36 -->

36
回归分析
线性回归梯度下降法演示
Demo website：
https://mlu-explain.github.io/linear-regression/
误差平方和
线性回归结果公式
β0, β1
线性回归逐渐
拟合数据点

![page 36](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-036.jpg)

<!-- Page 37 -->

37
回归分析
从线性到多项式回归
线性回归缺陷：虽然很简单有效，但当数据之间的关系不是
直线时，线性回归无法很好地描述变量之间的关系。对此，
我们可以使用多项式回归来拟合更复杂的曲线。

多项式回归
线性回归

![page 37](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-037.jpg)

<!-- Page 38 -->

38
回归分析
从线性到多项式回归
多项式回归公式如下：
多项式回归通过提高阶次能学
习复杂数据中的潜在关系。
�= β0 + β1�+ β2�2 + … + β���+ ϵ
其中：� 是因变量，�1, �2, …, ��是自变量，
β0 是截距项，β1, β2, …, β�是各自变量的系
数，ϵ 是误差项。
从左上到右下，分别是1次多项式、2次
多项式......10次多项式对有噪音的正弦
曲线的拟合
更详细的实践可参考链接：
https://aibydoing.com/notebooks/chapter01-04-lab-
polynomial-regression-implementation-and-applications
https://ai-edu.openai.wiki/ 基础教程09.1

![page 38](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-038.jpg)

<!-- Page 39 -->

39
回归分析
过拟合
随着多项式阶次的提高，会出
现过拟合（Overfitting）的现
象。即模型过于复杂，除了数
据潜在的关系外，还学习了数
据中的噪声和异常值，导致不
利于泛化。
相关的概念还有欠拟合、良好
拟合。
从左上到右下，分别是1次多项式、2次
多项式......10次多项式对有噪音的正弦
曲线的拟合
逐渐过拟合！

![page 39](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-039.jpg)

<!-- Page 40 -->

40
回归分析
欠拟合
欠拟合（Underfitting）当模型
过于简单，不能捕捉数据中的
基本关系时，就发生了欠拟合。
这意味着模型在训练数据上的
表现不佳，通常在测试数据上
的表现也很差。
从左上到右下，分别是1次多项式、2次
多项式......10次多项式对有噪音的正弦
曲线的拟合
欠拟合

![page 40](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-040.jpg)

<!-- Page 41 -->

41
回归分析
拟合良好
拟合良好（Good Fit）：当模
型能够准确捕捉数据中的基本
关系，并且在训练数据和验证
数据上都有良好表现时，我们
认为模型拟合良好。
如何实现拟合良好？可以采用
岭回归和 LASSO 回归。
从左上到右下，分别是1次多项式、2次
多项式......10次多项式对有噪音的正弦
曲线的拟合
拟合良好
更详细岭回归和 LASSO 回归介绍参考链接：
https://aibydoing.com/notebooks/chapter01-06-lab-
implementation-of-ridge-regression-and-lasso-regression

![page 41](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-041.jpg)

<!-- Page 42 -->

42
在处理具有大量特征的数据集时，我们常常会遇到一个问题：
并非所有特征都对预测结果有重要贡献，有些甚至是噪声。
Lasso回归是线性回归的一个改进版本，它通过在损失函数中
增加一个L1正则化项来解决这个问题。
这个L1正则化项会“惩罚”过大的模型权重，其独特之处在于
它能够将某些不重要特征的权重精确地压缩到零。
L1正则化项（惩罚项）
其中：
�为控制正则化强弱的系数
��为各自变量系数
线性回归原有损失
回归分析
LASSO回归
Loss =   (�−�) + �
�=1
�
 ��

![page 42](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-042.jpg)

<!-- Page 43 -->

43
因此，LASSO回归不仅可以像线性回归一样进行预测，还能同
时实现特征选择，帮助我们识别哪些特征是真正重要的，并构
建一个更简洁、更鲁棒的模型，有效防止过拟合。
适用场景：
•
当特征数量远远超过样本数量时。
•
当希望得到一个包含较少特征的模型，以提高模型解释性。
•
当我们相信只有少数几个特征对响应变量有显著影响时。
回归分析
LASSO回归

![page 43](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-043.jpg)

<!-- Page 44 -->

44
分类任务
分类概念
分类（Classification）：与回归任
务预测连续数值不同，分类任务的
目标是预测一个离散的、定性的类
别标签。
从判断一封邮件是否为垃圾邮件，
到识别一张图片中的动物是猫还是
狗，都属于分类的范畴。它是监督
学习中应用最广泛的任务之一。

![page 44](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-044.jpg)

<!-- Page 45 -->

45
分类任务
分类概念
分类任务旨在建立一个模型，该模型可以将输入的特征映射到
一个预定义的、离散的类别中。如果分类的目标只有两个类别，
则称为二元分类；如果类别超过两个，则称为多元分类。
二元分类
多元分类

![page 45](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-045.jpg)

<!-- Page 46 -->

46
分类任务
K最近邻算法
K最近邻（K-Nearest Neighbor，
KNN）：是最简单的机器学习
分类算法，逻辑上十分简洁。
其核心思想是“近朱者赤，近
墨者黑”，即未知样本的类别
可以根据距离最近的已知样本
来判断。
KNN示意图

![page 46](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-046.jpg)

<!-- Page 47 -->

47
分类任务
K最近邻算法步骤
算法的具体流程主要是以下的 4 个步骤：
1. 数据准备
2. 计算距离
3. 寻找最近邻
4. 决策分类

![page 47](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-047.jpg)

<!-- Page 48 -->

48
分类任务
K最近邻算法步骤
1) 数据准备：通过数据清洗，数据处理，将每条数据整理成向
量。
1. 数据准备
2. 计算距离
3. 寻找最近邻
4. 决策分类

![page 48](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-048.jpg)

<!-- Page 49 -->

49
分类任务
K最近邻算法步骤
2) 计算距离：计算测试数据与训练数据之间的距离。距离常用
欧式距离
1. 数据准备
2. 计算距离
3. 寻找最近邻
4. 决策分类
�(�, �) =
(�2 −�1)2 + (�2 −�1)2

![page 49](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-049.jpg)

<!-- Page 50 -->

50
分类任务
K最近邻算法步骤
3) 寻找邻居：找到与测试数据距离最近的 k 个训练数据样本。
1. 数据准备
2. 计算距离
3. 寻找最近邻
4. 决策分类

![page 50](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-050.jpg)

<!-- Page 51 -->

51
分类任务
K最近邻算法步骤
4) 决策分类：从 k个邻居选取最多的类别作为测试数据的类别。
1. 数据准备
2. 计算距离
3. 寻找最近邻
4. 决策分类

![page 51](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-051.jpg)

<!-- Page 52 -->

52
分类任务
K值的选择
K-NN算法中k的取值对最终结果
以及准确率有重要影响。
不同的k值分类结果不同，因此
需要确定k值的最佳选择，以使
得测试准确率最大。
更详细的实践可参考链接：：
https://aibydoing.com/notebooks/chapter02-03-lab-
implementation-and-applications-of-the-k-nearest-
neighbors-algorithm

![page 52](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-052.jpg)

<!-- Page 53 -->

53
分类任务
K值的选择
一个常见的做法是留出法，步骤如下：
•
将训练样本数据按照一定比例比如
6:4 ，拆分成训练数据和验证数据。
•
从选取一个较小的k值开始，不断增
大k值，然后在验证数据集上计算误
差。
•
从中找到一个对应最小误差的k值，
即为最佳k值
当 k=4 和 k=6 时，模型准确率
相当。这里选择 k=4，也就是更
简单的模型。

![page 53](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-053.jpg)

<!-- Page 54 -->

54
分类任务
K最近邻算法演示
•
这里提供一个k-NN
算法的示例，鼠标移
动点即待分类的点。
•
进入下面链接即可体
验k-NN算法。
Demo website：
https://sahandbabali.github.io/Interactive-K-Nearest-
Neighbors-Demo/

![page 54](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-054.jpg)

<!-- Page 55 -->

55
分类任务
决策树
决策树是机器学习里一种结构直观的监督学习模型，它的运
作逻辑就像我们日常生活中做决策时层层递进的思考过程。
这种模型呈现出树状结构，从根节点开始，依据不同特征对
数据进行递归划分，每一次划分都像是在回答一个“是不
是”“有没有”的问题，直到抵达叶节点，得出最终的分类
结果或者回归预测值，就好比通过一系列问题判断“今天是
否适合出门”一样清晰明了。

![page 55](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-055.jpg)

<!-- Page 56 -->

56
分类任务
决策树示例
假设我们有一组数据，其中包
含天气，温度，湿度和是否出
门的特征，以及是否锻炼的目
标变量。我们可以使用决策树
算法来建立一个模型，预测一
个人是否会锻炼，根据他们的
天气，温度，湿度和是否出门
的信息。

![page 56](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-056.jpg)

<!-- Page 57 -->

57
分类任务
决策树总结
决策树的优势很突出，它的决策流程完全透明，每一步的判断
依据都可以被解释，这让它在医疗诊断、金融风控等需要明确
决策逻辑的场景中备受青睐。而且它不需要对数据进行标准化
处理，既能处理“性别”这类离散特征，也能应对“温度”
这类连续特征，适用范围比较广泛。
不过它也存在不足，单独使用时容易因为过度拟合训练数据而
在新数据上表现不佳，面对高维稀疏的数据时效果也会打折扣，
并且可能会受到噪声或无关特征的干扰。

![page 57](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-057.jpg)

<!-- Page 58 -->

CONTENTS
目录
 5.1  机器学习的概念
      5.2  监督学习
      5.3  无监督学习
      5.4  强化学习

![page 58](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-058.jpg)

<!-- Page 59 -->

59
无监督学习
概览
无监督学习
降维
PCA
SVD
局部线性嵌入
t-SNE
聚类
K-Means
均值漂移
下划线表示拓展内容

![page 59](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-059.jpg)

<!-- Page 60 -->

60
无监督学习
本节要点
•
什么是降维？
•
降维有什么用途？
•
什么是聚类分析？
•
K均值算法的流程是怎样的？
•
K均值算法的核心思想？
•
如何选择最合适的K值？

![page 60](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-060.jpg)

<!-- Page 61 -->

61
降维
降维的概念
降维（Dimensionality Reduction）：事物
可以用不同的属性描述，事物的属性或
特性叫做特征（feature），例如人的身
高、年龄、性别。而从许多特征中挑出
最有用的特征，或者将多种特征合并简
化的过程即降维。
降维的目的通常是为了简化模型、避免
维度灾难，提高计算效率和泛化能力。

![page 61](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-061.jpg)

<!-- Page 62 -->

62
降维
PCA
PCA（principle component analysis），
顾名思义， PCA 能从冗余特征中提取
主要成分，即找到一个投影方向，将高
维的数据映射到低维上，并期望在所投
影的维度上数据的方差最大。
它的目标使用较少的数据维度，同时保
留住较多的原数据点的特性。
二维点在三个方向的一维投影结果

![page 62](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-062.jpg)

<!-- Page 63 -->

63
不同投影方向投影的结
果大不相同，进入下面
链接可操作实践。
PCA演示
降维
Demo website：
https://www2.imm.dtu.dk/courses/0245
0/DemoPCA.html

![page 63](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-063.jpg)

<!-- Page 64 -->

64
降维
为什么找方差最大的方向？
直观视角：降维后方差越大，数据越容易区分。
容易区分
不易区分
二维点在三个方向的一维投影结果

![page 64](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-064.jpg)

<!-- Page 65 -->

65
降维
为什么找方差最大的方向？
信息论视角：方差越大，信息越
多。如果降维后的信息量越多，
意味着降维丢失的信息越少，即
降维后与原数据差别最小。
红线表示降维前后之间的误差
方差最大的方向误差和最小
Reference：
Shlens J. A tutorial on principal component analysis[J].
arXiv preprint arXiv:1404.1100, 2014.

![page 65](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-065.jpg)

<!-- Page 66 -->

66
降维
如何找方差最大的方向？
为了得到投影后方差最大的方向，我们首先可以对数据中心化
处理，即减去各维度的均值：
�centered = �−�
其中， � 是n× �原始数据矩阵，� 是样本数，� 是样本特征维度， � 是�× 1维度的矩阵，表示
每个维度特征的均值。

![page 66](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-066.jpg)

<!-- Page 67 -->

67
降维
如何找方差最大的方向？
•
我们假定单位向量��（维度d × 1 ）是方差最大的方向。
•
那么我们可以将�centered投影到��，即矩阵相乘得到维度
�× 1的向量�centered��，每一个值为�个样本投影到��方
向后的长度。
•
现在，我们的目标是这些长度的方差最大，由于已经中心
化过为0均值，我们直接计算方差为标量��为：
��=
1
�−1 �centered��−0
� �centered��−0
1 × �
�× 1

![page 67](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-067.jpg)

<!-- Page 68 -->

68
降维
如何找方差最大的方向？
即单位向量�� 满足：
被矩阵�线性变换后方向不变的
向量为矩阵�特征向量，特征值
则表示在特征向量方向上向量
经过�线性变换后的伸缩幅度
���= ����
更详细的介绍请参考：
https://aibydoing.com/notebooks/chapter03-04-lab-
principle-and-applications-of-principal-component-analysis
且λ�最大，即�� 为最大特征值的
特征向量。
更多细节可参考以下链接。

![page 68](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-068.jpg)

<!-- Page 69 -->

69
降维
如何降维
如果选择前k个最大的特征值对应
的特征向量，构成变换矩阵�=
 ��, ��, …, ��  。即可将原始数据
投影到新的k维的低维空间上：
红线表示降维前后之间的误差
方差最大的方向误差和最小
更详细的介绍请参考：
https://aibydoing.com/notebooks/chapter03-04-lab-
principle-and-applications-of-principal-component-analysis
�reduced = �centered�
�reduced 是 �×� 是，�centered 是特征维度从原
来的�  降维到 �  后的数据矩阵

![page 69](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-069.jpg)

<!-- Page 70 -->

70
降维
PCA方法总结
PCA的目标是找到数据变化最大的方向，这对应于协方差矩阵
的最大特征值及其对应的特征向量。因此，我们会对协方差矩
阵的特征值进行排序，并选择最大的特征值及其对应的特征向
量作为第一主成分。如果需要进一步降维，我们可以选择次大
的特征值及其对应的特征向量作为第二主成分，以此类推。
通过主成分分析这种降维算法入手，将数据投影到低维空间，
将数据降维到其最重要的特征，简化数据复杂性、便于数据可
视化以及提高模型性能，也帮助我们更好的理解降维任务。

![page 70](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-070.jpg)

<!-- Page 71 -->

71
聚类
聚类的概念
聚类（Clustering）：将事物根
据其特征分组成多个簇，使得
同一个簇内的事物相似度高，
不同簇内的事物相似度低的过
程即聚类。

![page 71](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-071.jpg)

<!-- Page 72 -->

72
聚类
聚类方法
聚类算法将无标签数据按相似性分组，使其更容易理解和分
析，通过挖掘数据的内在结构，我们不仅能够发现隐藏的模
式与规律，提升数据分析效率，更重要的是，还能在分组的
同时，揭示数据的自然族群特征与分布规律。
下面我们将详细介绍两种经典的聚类方法：
•
K-Means算法
•
均值漂移算法

![page 72](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-072.jpg)

<!-- Page 73 -->

73
聚类
K均值
K均值（K-means）是最简单的
聚类分析算法，它将数据集中的
样本划分成K个簇（clusters），
使得每个样本与其所属簇的中心
（即质心）的距离之和最小。
进入下方链接即可实践：
Demo website：
http://alekseynp.com/viz/k-means.html

![page 73](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-073.jpg)

<!-- Page 74 -->

74
K均值算法
聚类
K均值的算法流程可总结为5步。
K均值算法示意图
更详细的实践可参考链接：
https://aibydoing.com/notebooks/chapter
0 3 - 0 1 - l a b - c l u s t e r i n g - m e t h o d s -
implementation-and-applications

![page 74](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-074.jpg)

<!-- Page 75 -->

75
K均值算法
聚类
1) 选择K值：确定要分成的簇的数量。此处K=2，对5个数据点
进行聚类。
K均值算法示意图

![page 75](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-075.jpg)

<!-- Page 76 -->

76
K均值算法
聚类
2) 初始化质心：常用质心初始化方式有两种，其一为随机选
择位置初始化，其二为随机选择数据点作为初始质心。
K均值算法示意图

![page 76](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-076.jpg)

<!-- Page 77 -->

77
K均值算法
聚类
3) 分配数据点：将每个数据点分配到最近的质心所代表的簇。
K均值算法示意图

![page 77](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-077.jpg)

<!-- Page 78 -->

78
K均值算法
聚类
4) 更新质心：重新计算每个簇的质心，通常是簇内所有点坐标
的均值。
K均值算法示意图
其中：
μ�是第 � 个簇的质心。
 ��  是簇 �� 中数据点的数量
（即该簇中有多少个数据点）。
�是簇 ��中的任意数据点坐标。
μ�=
1
 ��
�∈��
�
质心更新公式：

![page 78](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-078.jpg)

<!-- Page 79 -->

79
K均值算法
聚类
5) 迭代优化：重复步骤3和4，即分配数据点和更新质心两个
步骤，直到满足以下任一条件：质心的位置变化非常小或不再
变化，或达到预设迭代次数。
K均值算法示意图

![page 79](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-079.jpg)

<!-- Page 80 -->

CONTENTS
目录
 5.1  机器学习的概念
      5.2  监督学习
      5.3  无监督学习
      5.4  强化学习

![page 80](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-080.jpg)

<!-- Page 81 -->

81
强化学习
概览
强化学习
基本概念
要素
环境
智能体
状态
动作
奖励
方法
基于Q-learning方法
近端策略优化
下划线表示拓展内容

![page 81](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-081.jpg)

<!-- Page 82 -->

82
强化学习
本节要点
•
什么是强化学习？
•
强化学习要素有哪些，发挥着什么作用？
•
如何通过Q-learning解决多步决策问题？

![page 82](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-082.jpg)

<!-- Page 83 -->

83
强化学习
强化学习概念
强化学习（Reinforcement Learning）：
关注如何在环境中采取行动以最大
化某种累积奖励。智能体根据环境
对行为的反馈（奖励或惩罚）来调
整自己的行为策略，以期在未来获
得更大的累积奖励。
强化学习的核心是智能体通过与环
境的交互来学习最佳策略，在给定
状态下选择最佳动作的规则。

![page 83](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-083.jpg)

<!-- Page 84 -->

84
强化学习
强化学习要素
强化学习系统的有效运行依赖于五
个核心要素的协同作用。要素不仅
定义了智能体与环境的交互规则，
更构建了从感知输入到动作输出的
完整逻辑链条：智能体通过感知环
境状态，在动作空间中选择行为，
环境则以奖励信号反馈行为效果，
形成“感知—决策—反馈”的循环
优化机制。接下来将逐一介绍。

![page 84](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-084.jpg)

<!-- Page 85 -->

85
强化学习
强化学习要素
1)环境:是一个复杂的、动态变化的外部系统，它包含智能体
需要与之交互的所有事物。智能体处于这个系统中，能够感知
这个系统并且能够基于感知到的状态做出一定的行动。环境受
到智能体动作的影响，并产生新的状态和奖励作为反馈。

![page 85](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-085.jpg)

<!-- Page 86 -->

86
强化学习
强化学习要素
2)智能体:是强化学习中的核心部分，是一个嵌入到环境中的
系统，通过不断学习和优化其行为策略来最大化长期奖励，智
能体能够通过采取行动来改变环境的状态。智能体也通过感知
环境的状态，选择并执行动作，然后根据环境的反馈来调整自
己的策略。

![page 86](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-086.jpg)

<!-- Page 87 -->

87
强化学习
强化学习要素
3)状态:在强化学习中，状态是环境完整信息，为智能体决策
提供依据，但现实中无法直接获取。观察值是状态的一个不完
整或受限的视图，智能体需要学会从有限的观察值中推断出环
境的真实状态，或是直接基于观察值做出决策。

![page 87](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-087.jpg)

<!-- Page 88 -->

88
强化学习
强化学习要素
4)动作:动作是智能体与环境互动的语言。所有可能动作的集
合构成了该环境的动作空间。这个空间可能是离散的，也可能
是连续的，智能体的目标就是在这个动作空间中寻找那些能够
引领它走向成功的“最有利的动作”。

![page 88](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-088.jpg)

<!-- Page 89 -->

89
强化学习
强化学习要素
5)奖励:是环境对智能体行为的即时反馈，是强化学习的核心
驱动力。这个信号可能是正向的，表示智能体的行为值得鼓励；
也可能是负向的，表示需要改进。

![page 89](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-089.jpg)

<!-- Page 90 -->

90
强化学习
强化学习要素
强化学习通过这些基本元素构建了一个闭环的学习系统。智能
体在这个系统中不断试错、学习，逐步优化自己的行为策略，
以期在复杂多变的环境中取得更好的表现。

![page 90](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-090.jpg)

<!-- Page 91 -->

91
强化学习
强化学习方法
强化学习的核心目标是通过算法设计让智能体掌握最优策略，
这一目标的实现依赖于两类经典技术路径：
•
基于价值函数的间接优化
•
基于策略梯度的直接优化
前者通过评估状态——动作对的价值引导决策，后者则直接参
数化策略并优化累积奖励期望，两类方法在理论框架与工程实
现上各有侧重，共同构成强化学习的核心技术体系。

![page 91](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-091.jpg)

<!-- Page 92 -->

92
强化学习
Q-learning
我们玩游戏时摸索通关技巧只能在一次次尝试中发现“做什么
动作能拿到高分”，而Q-learning就是这种摸索过程中最经典的
一种“记笔记”方法。通过剖析核心思想与算法结构揭示强化
学习“试错探索”的关键技术逻辑。
Q-learning作为基于价值函数方法的经典范式，通过构建动作价
值函数指导智能体选择当前最优动作，其表格型与深度神经网
络版本分别适用于离散状态空间与复杂高维场景。

![page 92](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-092.jpg)

<!-- Page 93 -->

93
强化学习
Q-learning
我们用一个极简的机器人走迷
宫游戏演示一下如何通过Q-lear
ning来解决多步决策问题，如右
图所示，机器人在任意一点，
往每个方向走的奖励可以设置
为：如果可以通过但不是终点，
得1分，不能通过，得-1分，如
果可以通过并且是终点，得100
分（其中6号位置即为终点）。

![page 93](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-093.jpg)

<!-- Page 94 -->

94
强化学习
Q-learning
我们可以分析机器人在各个
位置上能够做出的选择，并
且记录下来形成如右图所示
的奖励得分表。
用�(�1, �2)表示奖励得分,�1
和�2均表示位置。
奖励得分表，第一行和第一列均为顶点索引

![page 94](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-094.jpg)

<!-- Page 95 -->

95
强化学习
Q-learning
假定当前状态为�，选择的动作为�，这个得分用Q(�, �)来表
示，那么如何去评价这个选择的好坏呢？我们可以把多步决
策问题拆分成多个步骤来分析：
第一步：机器人在�时，选择�动作以后会达到新的状态�′；
第二步：机器人在新状态�′时，选择新的�′动作以后会达到新状态�′′；
第三步：机器人在新状态�′′时，选择新的�′′动作后会达到新状态�′′′；
…

![page 95](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-095.jpg)

<!-- Page 96 -->

96
强化学习
Q-learning
这边我们可以发现规律，我们只选择前两步构建关系式，可以
得到状态转移方程：
Q(�, �) = �(�, �) + �⋅max (Q(�′, �′))
其中，�为超参数，一般设置为0.8，r(�, �)则表示奖励得分。
假设当前机器人在2号结点处，朝着3号结点走，此时如何计算
Q(2,3)？

![page 96](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-096.jpg)

<!-- Page 97 -->

97
强化学习
Q-learning
状态转移方程：
Q(�, �) = �(�, �) + �⋅max (Q(�′, �′))
依照上述状态转移方程和右侧奖励
得分表，奖励r(2,3) = 1，此时�′ =
3 ，�′ 可以选择0 、2 、4 ，计算
max Q(3, �′) ，也就是从Q(3,0)、
Q(3,2)、Q(3,4)寻找最大值。
奖励得分表

![page 97](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-097.jpg)

<!-- Page 98 -->

98
强化学习
Q-learning
这里的Q(3,0)、Q(3,2)、Q(3,4)
又是怎么计算呢？这里可以将它
们都初始化为0，通过不断的迭
代来更新每个值，最后得到机器
人在任何位置选择任何一个动作
时的得分情况，如右图所示，这
样机器人就可以选择得分最高的
方式走到终点。
最终得分表

![page 98](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-098.jpg)

<!-- Page 99 -->

99
强化学习
Q-learning总结
Q-learning凭借其无需环境先验知识的特性，在强化学习领域
展现出强大的适应性与通用性。它通过迭代更新Q值函数，
为智能体在复杂动态环境中寻找最优策略提供了有效途径。
无论是在理论研究的深入探索，还是在实际应用的广泛拓展
中，Q-learning都为解决序列决策问题提供了坚实的方法支撑，
持续推动着人工智能在各个领域的创新发展。

![page 99](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-099.jpg)

<!-- Page 100 -->

100
总结
机器学习基础
•
机器学习包括监督学习、无监督学习、强化学习三大类。
•
监督学习与无监督学习的核心差异在于学习时有无标签。
•
欠拟合发生在模型过于简单，无法捕捉数据中的基本关系
时。
•
过拟合则是模型过于复杂，它不仅学习了数据的潜在关系，
还学习了数据中的噪声和异常值，这导致模型在新数据上
的泛化能力下降。

![page 100](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-100.jpg)

<!-- Page 101 -->

101
总结
监督学习
•
监督学习包括回归、分类两类任务。
•
回归分析的目标是建立自变量与因变量的关系。
•
分类任务的目标是学习如何根据数据的特征来预测其所属
的类别。

![page 101](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-101.jpg)

<!-- Page 102 -->

102
总结
无监督学习
•
无监督学习包括降维、聚类两类任务。
•
降维减少数据集中的特征数量，同时尽量保留重要信息的过
程。
•
聚类将数据集中的样本分组，使得同一组内的样本相似度高，
不同组的样本相似度低。

![page 102](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-102.jpg)

<!-- Page 103 -->

103
总结
强化学习
•
强化学习的基本概念。
•
智能体与环境交互的五大核心要素： 环境、智能体、状态、
动作和奖励。
•
Q-learning算法及如何解决多步决策问题。

![page 103](/assets/review/ai-courseware/ai-ch5-ml/extracted/image-103.jpg)
