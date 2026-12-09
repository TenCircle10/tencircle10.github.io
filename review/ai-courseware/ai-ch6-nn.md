---
layout: note
title: "第 6 章 · 神经网络与深度学习"
permalink: "/artificial-intelligence-review/ai-courseware/ai-ch6-nn/"
description: "神经网络结构与深度学习基础"
source_note: "人工智能与计算科学 A 课程课件（第6章 神经网络与深度学习.pdf）；本站按原页转换为图文版，内容未改动。"
review_group: "课程课件"
generated_by: convert_ai_courseware.py
home_link: false
---
> **来源标注**：人工智能与计算科学 A 课程课件（第6章 神经网络与深度学习.pdf），按原页转换为图文版；请与教材和课堂讲授核对。

<!-- Page 1 -->

主讲教师：
《人工智能与计算科学》
神经网络与深度学习

![page 1](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-001.jpg)

<!-- Page 2 -->

CONTEXT
目录
 6.1  人工神经网络的概念
      6.2  前馈神经网络
      6.3  反馈神经网络
      6.4  深度学习

![page 2](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-002.jpg)

<!-- Page 3 -->

3
概览
人工神经网络
基本概念
生物神经元
人工神经元
激活函数
损失函数
梯度下降
拓扑结构

![page 3](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-003.jpg)

<!-- Page 4 -->

4
概念
人工神经网络
人工神经网络（artificial neural network，ANNs），简称神经网
络（neural network，NNs），是一种模仿生物神经网络（例如
大脑）的结构和功能的计算模型。
生物神经网络（大脑）
人工神经网络

![page 4](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-004.jpg)

<!-- Page 5 -->

5
生物神经网络的构成
生物神经元
微观层面上，大脑由一千多亿个神经元交织在一起的网状结构
组成，虽然复杂，但每个神经元其实是结构简单的“小开关”。
生物神经网络（大脑）
生物神经元

![page 5](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-005.jpg)

<!-- Page 6 -->

6
人工神经网络的构成
生物神经元
类似地，人工神经网络也是由大量的人工神经元构成的。虽然
单个人工神经元结构简单，但它们相互连接，可以通过训练学
习解决复杂的问题。
人工神经网络
人工神经元
�(·)

![page 6](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-006.jpg)

<!-- Page 7 -->

7
生物神经元&人工神经元
生物神经元
人工神经元同样也是对生物神经元的模仿。
生物神经元结构包括：树突、细胞体、轴突等。
这些结构可以大致对应人工神经元中的：加权输入，求和，输
出激活值。
 生物神经元的基本结构
 人工神经元结构模型
�(·)

![page 7](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-007.jpg)

<!-- Page 8 -->

8
生物神经元&人工神经元
生物神经元
•
单个生物神经元的工作方式可以想象成一个小开关，它在接
收到足够多的信号后才会激活。
•
类似地，人工神经元收到的加权输入足够大才会激活。
 生物神经元的基本结构
 人工神经元结构模型
�(·)

![page 8](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-008.jpg)

<!-- Page 9 -->

9
人工神经元的结构
人工神经元
人工神经元具体包括以下结构：1）输入，2）权重， 3）加权
求和，4）偏置，5）激活函数，6）输出。
 人工神经元的基本结构
激活函数
1x
2x
nx
1
iw
in
w
iy
i-
2
iw
 �(·)
i
Net
…
i
Σ
1
(
)
n
i
ij
j
i
j
i
i
Net
w x
y
f Net
-
-
-
-
-
-
其中：　为偏置值，可以调整激活阈值
���为表示神经元�到神经元�的连接权重
 �(·)为激活函数（非线性函数）
i-

![page 9](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-009.jpg)

<!-- Page 10 -->

10
人工神经元的结构
人工神经元
1）输入端（Inputs）是神经元接收信号的地方，输入都连接着
不同的信息源，这些输入往往是上一个神经元的输出。
 人工神经元的基本结构
激活函数
1x
2x
nx
1
iw
in
w
iy
i-
2
iw
 �(·)
i
Net
…
i
Σ

![page 10](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-010.jpg)

<!-- Page 11 -->

11
人工神经元的结构
人工神经元
2）每个输入端都有一个与之相关联的权重（Weights）。权重
就像调整音量旋钮一样，可以调整每个输入信号的强度。
 人工神经元的基本结构
激活函数
1x
2x
nx
1
iw
in
w
iy
i-
2
iw
 �(·)
i
Net
…
i
Σ

![page 11](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-011.jpg)

<!-- Page 12 -->

12
人工神经元的结构
人工神经元
3）加权求和（Weighted Sum）：每个输入信号都会乘以其权
重，然后这些加权后的信号被加在一起。
 人工神经元的基本结构
激活函数
1x
2x
nx
1
iw
in
w
iy
i-
2
iw
 �(·)
i
Net
…
i
Σ

![page 12](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-012.jpg)

<!-- Page 13 -->

13
人工神经元的结构
人工神经元
4）偏置（Bias）是一个调整输入信号总和的数值。它的作用
就像是一个调整杆，可以微调神经元的激活阈值。
 人工神经元的基本结构
激活函数
1x
2x
nx
1
iw
in
w
iy
i-
2
iw
 �(·)
i
Net
…
i
Σ

![page 13](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-013.jpg)

<!-- Page 14 -->

14
人工神经元的结构
人工神经元
5）激活函数（Activation Function）是神经元的核心，它决定
神经元是否应该被激活。只有当偏置调整后的加权求和结果满
足一定条件时，激活函数才会让神经元产生输出。
 人工神经元的基本结构
激活函数
1x
2x
nx
1
iw
in
w
iy
i-
2
iw
 �(·)
i
Net
…
i
Σ

![page 14](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-014.jpg)

<!-- Page 15 -->

15
人工神经元的结构
人工神经元
5）激活函数在网络的每个神经元中引入非线性。如果没有激
活函数，无论神经网络有多少层，整个网络都可以被简化为一
个线性模型，这将大大限制网络的表达能力和学习能力。
 人工神经元的基本结构
激活函数
1x
2x
nx
1
iw
in
w
iy
i-
2
iw
 �(·)
i
Net
…
i
Σ

![page 15](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-015.jpg)

<!-- Page 16 -->

16
人工神经元的结构
人工神经元
5）常见的激活函数有逻辑函数（sigmoid, σ ）和线性整流函
数（Rectified Linear Unit，ReLU）。
σ(�) =
1
1 + �−�

ReLU(�) =max (0, �)

![page 16](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-016.jpg)

<!-- Page 17 -->

17
人工神经元的结构
人工神经元
6）输出端（Output）是神经元产生结果的地方。根据激活函
数的决定，输出端会产生一个信号，这个信号可以是数字、也
可对应类别标签或其他形式的数据。
 人工神经元的基本结构
激活函数
1x
2x
nx
1
iw
in
w
iy
i-
2
iw
 �(·)
i
Net
…
i
Σ

![page 17](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-017.jpg)

<!-- Page 18 -->

18
人工神经网络如何学习？
人工神经网络学习的过程可以想象成学生在
考试的过程：
•
首先，学生答题。即给定输入，神经网
络前向传播，得到输出。
•
然后，老师批卷。即将神经网络的输出，
与标准答案对比，进行评分，评分结果
由损失函数决定。
•
最后，学生复习优化。即将损失值梯度
反向传播，使用梯度下降法来优化网络。
人工神经网络
前向/反向传播示例：
https://shuaili8.github.io/Teac
hing/VE445/L6%20backpropa
gation%20demo.html

![page 18](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-018.jpg)

<!-- Page 19 -->

19
学习的目标：损失函数
•
损失函数（Loss Function），也称为代价函数或目标函数，
是衡量神经网络预测值与实际观测值差异的函数。
•
人工神经网络的学习目标就是不断最小化损失函数值。
•
以二分类为例，常用交叉熵损失函数（Cross-Entropy）：
人工神经网络
CE =−(��log (��) + (1 −��)log (1 −��))
其中，
 ��是真实标签，取值为0或1，代表两个类别。
�� 是模型预测的概率。

![page 19](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-019.jpg)

<!-- Page 20 -->

20
学习的目标：损失函数
•
二分类的交叉熵损失函数的
可视化：
人工神经网络
CE =−(��log (��) + (1 −��)log (1 −��))
其中，
��取值为0时，黄色项为0，蓝色项随预测值��靠近
0而减小，即损失最小化会约束预测值��接近于0。
��取值为1时，蓝色项为0，黄色项随预测值��靠近
1而减小，损失最小化会约束预测值��接近于1。
所以可以看到，CE会约束预测值��接近真值��

![page 20](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-020.jpg)

<!-- Page 21 -->

21
学习的目标：损失函数
•
类似地，对于多分类问题，交叉熵的公式为：
•
它通常与softmax函数结合使用，鼓励模型输出接近
真实标签的概率，用于多分类问题。
人工神经网络
CE =−
�=1
�
���log (���)
其中，
�是类别数量，
��� 是第  �  个样本属于类别  � 的指示变量，如果样本属于该类别则为1，否则
为0，
��� 是模型预测样本属于类别  �  的概率。

![page 21](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-021.jpg)

<!-- Page 22 -->

22
人工神经网络
学习的方法：梯度下降法
•
梯度下降算法可以想象成你在玩
一个下山的游戏。
•
神经网络的参数的值就像山上不
同的位置，我们需要找到使损失
值最小的参数值，即山脚。
•
梯度下降法就是每一步都走最陡
峭向下的方向（梯度方向），这
样就能最快到达山脚。
红线表示loss值
虚线表示梯度方向
梯度下降实践：
https://aibydoing.com/notebooks/chapter02-02-challenge-gradient-
descent-method-implementation-and-applications

![page 22](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-022.jpg)

<!-- Page 23 -->

23
人工神经网络
学习的方法：梯度下降法
•
梯度下降算法对于模型的更新具体公式如下
•
其中， � 代表数据样本总数， θ 表示模型参数， η为学习
率，  �(�); �(�) 代表第�个训练样本对，∇� θ; �(�); �(�)  是在
参数 θ下针对样本  �(�); �(�)  和损失函数 � 计算的梯度。
∇�(θ�) = 1
�
�=1
�
∇� θ�; �(�); �(�)
θ�+1 = θ�−η∇�(θ�)

![page 23](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-023.jpg)

<!-- Page 24 -->

24
人工神经网络
人工神经网络拓扑结构
人工神经网络依据其拓扑结构可分为：
•
前馈网络：信息在前馈网络中是单
向流动的，从输入层经过隐藏层，
最终到达输出层。
•
反馈网络  ：反馈网络具有循环连
接，允许信息在网络中循环传递，
从而形成一种动态的记忆机制。
前馈神经网络
反馈神经网络
接下来的章节将介绍这两类网络。

![page 24](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-024.jpg)

<!-- Page 25 -->

CONTEXT
目录
 6.1  人工神经网络的概念
      6.2  前馈神经网络
      6.3  反馈神经网络
      6.4  深度学习

![page 25](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-025.jpg)

<!-- Page 26 -->

26
前馈神经网络
概览
前馈神经网络
概述
感知机
组成结构
多层感知机
应用场景
卷积神经网络
组成结构
应用场景

![page 26](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-026.jpg)

<!-- Page 27 -->

27
前馈神经网络
本节要点
•
有哪些典型的前馈神经网络？
•
卷积神经网络由什么构成？
•
卷积层的输出大小如何计算？
•
池化层有什么用？
•
全连接层与卷积层的区别？

![page 27](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-027.jpg)

<!-- Page 28 -->

28
前馈神经网络
概述
前馈神经网络（Feedforward
Neural Network，FNN）是一种
基础的人工神经网络结构，其信
息流动是单向的，从输入层
（Input Layer）经过一个或多个
隐藏层（Hidden Layers）最终到
达输出层（Output Layer）。各
神经元之间不存在反馈。
前馈神经网络
-
-
入
输
出
输
输入层
隐含层
输出层

![page 28](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-028.jpg)

<!-- Page 29 -->

29
前馈神经网络
感知器
美国学者F.Rosenblett提出了用于模式分类的感知器（Perceptron）
模型。将单层感知器堆叠起来可以得到学习能力更强的多层感
知器网络。
单层感知器
多层感知器
更多感知机相关实践可参考：
https://aibydoing.com/notebooks/chapter06-02-lab-perceptron-and-artificial-neural-networks

![page 29](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-029.jpg)

<!-- Page 30 -->

30
前馈神经网络
感知器
•
单层感知器能够轻
松解决线性可分的
模式分类 问题。
•
如右图所示，单层
感知器可以迅速找
到两类数据的线性
边界。
Demo website：
https://playground.tensorflow.org/

![page 30](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-030.jpg)

<!-- Page 31 -->

31
前馈神经网络
感知器
•
但单层感知器不能
解决 “异或”问
题。因为其分类边
界是线性的。
•
如右图所示，单层
感知器无法找到两
类数据的分类边界。
Demo website：
https://playground.tensorflow.org/

![page 31](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-031.jpg)

<!-- Page 32 -->

32
前馈神经网络
感知器
•
多层感知器分类边
界是非线性的，能
解决 “异或”问题。
•
如右图所示，两层
感知器迅速学习找
到了异或数据的分
类边界。
Demo website：
https://playground.tensorflow.org/

![page 32](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-032.jpg)

<!-- Page 33 -->

33
前馈神经网络
感知器
•
除了异或问题，两
层感知机还能解决
类似复杂程度的数
据模式。
•
如右图所示，两层
感知器迅速学习找
到数据的分类边界。
Demo website：
https://playground.tensorflow.org/

![page 33](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-033.jpg)

<!-- Page 34 -->

34
前馈神经网络
感知器
•
但随着数据复杂程
度的提高，需要更
多层的感知器才能
解决。
•
如右图所示，两层
感知器的学习陷入
停滞。
Demo website：
https://playground.tensorflow.org/

![page 34](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-034.jpg)

<!-- Page 35 -->

35
前馈神经网络
感知器
•
由于其更强大的非线
性表征能力，七层感
知器则能够逐步学会
两层感知器学习不了
的复杂的螺旋分布数
据的分类。
Demo website：
https://playground.tensorflow.org/

![page 35](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-035.jpg)

<!-- Page 36 -->

36
前馈神经网络
卷积神经网络
卷积神经网络（CNN）也是一类前馈神经网络。最早取得成
功的卷积神经网络LeNet ，由Yann LeCun等人于1998年提出。
Reference：
LeCun Y, Bottou L, Bengio Y, et al. Gradient-based learning applied to document recognition[J]. Proceedings
of the IEEE, 1998, 86(11): 2278-2324.
池化层
池化层

![page 36](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-036.jpg)

<!-- Page 37 -->

37
前馈神经网络
卷积神经网络
LeNet主要用于手写数字识别
任务，在当时达到了较好的精
度，是深度学习和计算机视觉
领域的一个重要里程碑。
Reference：
LeCun Y, Bottou L, Bengio Y, et al. Gradient-based learning applied to document recognition[J]. Proceedings
of the IEEE, 1998, 86(11): 2278-2324.

![page 37](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-037.jpg)

<!-- Page 38 -->

38
前馈神经网络
卷积神经网络
卷积神经网络一般由以下结构组成：1）卷积层（后面常跟
随激活函数），2）池化层，3）全连接层。
Reference：
LeCun Y, Bottou L, Bengio Y, et al. Gradient-based learning applied to document recognition[J]. Proceedings
of the IEEE, 1998, 86(11): 2278-2324.
池化层
池化层

![page 38](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-038.jpg)

<!-- Page 39 -->

39
前馈神经网络
卷积层
•
卷积层的作用是提取特
定的特征，例如特定的
纹理或者边缘。
•
卷积核的输出图像常被
称为特征图（feature
map）。
•
根据卷积核的不同，提
取到的特征也不相同。
卷积核
输出图像
输入图像

![page 39](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-039.jpg)

<!-- Page 40 -->

40
前馈神经网络
卷积层
卷积神经网络中，常使用二维离散卷积，用于
提取输入数据（通常是图像）的特征。卷积操
作即将卷积核在输入数据上滑动，并计算卷积
核与输入数据的局部区域之间的点积：
(�∗�)(�, �) =
�

�
�(�−�, �−�) ⋅�(�, �)
其中：
•
�(�, �)是输入，例如图像；�(�, �)是卷积核
•
(�, �)是输出特征图的坐标；(�, �)是卷积核的坐标

![page 40](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-040.jpg)

<!-- Page 41 -->

41
前馈神经网络
卷积层
一个卷积计算的过程示例如下：
卷积核�(�, �)
输入�(�, �)
卷积输出(�∗�)(�, �)

![page 41](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-041.jpg)

<!-- Page 42 -->

42
前馈神经网络
卷积层输出尺寸的计算
假设图像的宽度为�，高度为�，卷积核宽和高均为�，则：
•
输出的特征图宽度为�−�+ 1
•
输出特征图的高度为�−�+ 1
卷积核�(�, �)
输入�(�, �)
卷积输出(�∗�)(�, �)

![page 42](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-042.jpg)

<!-- Page 43 -->

43
前馈神经网络
卷积层输出尺寸的计算
可以看到，随着每次卷积计算操作，图像信息会不断的因卷
积而被缩小，最后甚至缩小到1。
对此，常采用填充来解决该问题。
卷积核�(�, �)
输入�(�, �)
卷积输出(�∗�)(�, �)

![page 43](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-043.jpg)

<!-- Page 44 -->

44
前馈神经网络
卷积层的填充
填充（padding）是在图像边
缘填充一定的像素点，在卷
积计算时，卷积核能把输入
图像边缘像素也当做中心点。
右图所示，对5×5的输入做
卷积时，在周围加入一圈1
个像素的0作为填充，卷积
计算后，输出也为5×5。
填充示意图

![page 44](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-044.jpg)

<!-- Page 45 -->

45
前馈神经网络
卷积层输出尺寸的计算（带填充）
假设图像矩阵为�  ×�   ，
卷积核为� ×�  ，若在宽
和高的单侧均填充� 个像
素点，则输出特征图的大小
为
填充为1、2示意图
(�+ 2�−�+ 1，�+ 2�−�+ 1)

![page 45](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-045.jpg)

<!-- Page 46 -->

46
前馈神经网络
卷积层的步幅
卷积计算中还有一个重要
参数是步幅（stride），步
幅是卷积过程中，卷积核
滑动时，两个连续窗口之
间的距离。
随着步幅增大，卷积层输
出尺寸变小。
步幅为1、2示意图

![page 46](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-046.jpg)

<!-- Page 47 -->

47
前馈神经网络
卷积层输出尺寸的计算（带步幅）
假如输入图像的宽度为�，高度
为�，卷积核尺寸为�，步幅为�，
填充为�，计算输出特征图尺寸
为：
�′、 �′为输出特征图的宽和高。
�′ = �−�+ 2�
�
+ 1
�′ = �−�+ 2�
�
+ 1
步幅为1、2示意图

![page 47](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-047.jpg)

<!-- Page 48 -->

48
前馈神经网络
卷积层输出尺寸的计算示例
例如，对于输入图像的宽高为
5，卷积核尺寸为3，步幅为2，
填充为1，计算输出特征图宽
高尺寸为：
5 −3 + 2
2
+ 1 = 3
步幅为2示意图

![page 48](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-048.jpg)

<!-- Page 49 -->

49
前馈神经网络
多通道卷积层
目前为止，我们都假定输入为单通道，实际上更常用的是多
通道卷积。例如，当对一个RGB颜色通道的图像应用一个卷
积核时，可以设计为不针对不同通道有不同权重的卷积核。
多通道卷积示意图

![page 49](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-049.jpg)

<!-- Page 50 -->

50
前馈神经网络
多通道卷积层
再将三个通道的输出结果相加，就得到了多通道卷积的最终
结果。
多通道卷积示意图

![page 50](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-050.jpg)

<!-- Page 51 -->

51
前馈神经网络
多通道多卷积核卷积层
固定的卷积核完成某一
种特征的提取，所以当
需要同时提取多种特征
时，需要为每个通道创
建卷积核形成多通道多
卷积核卷积层，此时输
出通道数为卷积核数。
使用多个多通道卷积示意图

![page 51](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-051.jpg)

<!-- Page 52 -->

52
前馈神经网络
池化层
•
卷积层提取的特征在空
间上往往比较冗余，池
化（pooling）的目的是
对提取特征的简化。
•
例如步幅为2，窗口大小
为2的池化层可以对特征
进行2倍下采样。
平均池化和最大池化

![page 52](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-052.jpg)

<!-- Page 53 -->

53
前馈神经网络
池化层
•
池化常采用窗口内的统
计信息（如平均值，最
大值）来刻画该区域中
像素的分布。
•
根据使用统计信息的不
同，相应地，称之为平
均池化和最大池化。
平均池化和最大池化

![page 53](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-053.jpg)

<!-- Page 54 -->

54
前馈神经网络
池化层
平均池化（average pooling）计算区域子块所包含所有像素点的
均值，将均值作为平均池化结果。
平均池化和最大池化

![page 54](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-054.jpg)

<!-- Page 55 -->

55
前馈神经网络
池化层
最大池化（max pooling）与平均池化的唯一区别在于是从输
入特征图的某个区域子块中选择值最大的像素点作为最大池
化结果。
平均池化和最大池化

![page 55](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-055.jpg)

<!-- Page 56 -->

56
前馈神经网络
全连接层
全连接层（Fully Connected
Layer）是神经网络中的一
种常见层类型。在全连接
层中，每个输入神经元都
与每个输出神经元相连，
因此得名“全连接”。
全连接层
卷积层（一维）

![page 56](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-056.jpg)

<!-- Page 57 -->

57
前馈神经网络
全连接层
全连接层的与全局输入关联的特性使得其通常用于整合和转换
特征，以及在网络的末端进行最终的分类或回归预测。
池化层
池化层

![page 57](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-057.jpg)

<!-- Page 58 -->

58
前馈神经网络
卷积神经网络分类演示
下面网页可体验卷积神经网络完成手写数字识别
Website：
https://cs.stanford.edu/people/karpathy/convnetjs/demo/mnist.html

![page 58](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-058.jpg)

<!-- Page 59 -->

CONTEXT
目录
 6.1  人工神经网络的概念
      6.2  前馈神经网络
      6.3  反馈神经网络
      6.4  深度学习

![page 59](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-059.jpg)

<!-- Page 60 -->

60
反馈神经网络
概览
反馈神经网络
概述
循环神经网络
组成结构
核心内容
变体优化
长短期记忆网络
门控循环单元
下划线表示拓展内容

![page 60](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-060.jpg)

<!-- Page 61 -->

61
反馈神经网络
本节要点
RNN与前馈神经网络的核心区别？
LSTM与RNN的核心差异是什么？

![page 61](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-061.jpg)

<!-- Page 62 -->

62
反馈神经网络
概述
和前馈神经网络信息单向流动不同的是：反馈神经网络在输
出层到输入层存在反馈，即每一个输入节点都有可能接受来
自外部的输入和来自输出神经元的反馈。
反馈神经网络
输
入
输
出

![page 62](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-062.jpg)

<!-- Page 63 -->

63
反馈神经网络
循环神经网络
•
循环神经网络（Recurrent Neural
Network，RNN）是一种对序列数据
建模的神经网络。基本结构包括：
•
输入层：接收当前时间步的输入数据。
•
隐藏层：包含循环，可以存储和传递
信息。
•
输出层：根据隐藏层的状态生成输出。
RNN示意图
输入层
隐藏层
输出层

![page 63](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-063.jpg)

<!-- Page 64 -->

64
反馈神经网络
循环神经网络
•
RNN的核心思想是网络的隐
藏状态（hidden state）可以
在时间上传递，这样网络就
能够记住之前的信息。
•
简单来说，前馈神经网络的
隐藏层状态仅由输入决定。
循环神经网络的隐藏层状态
由此刻的输出和上一刻的隐
藏层状态同时决定。
RNN示意图
输入层
隐藏层
输出层

![page 64](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-064.jpg)

<!-- Page 65 -->

65
反馈神经网络
循环神经网络
通过传递隐藏状态，RNN可以将此刻之前的序列信息传递到
此刻，从而影响此刻的输出。
RNN展开示意图

![page 65](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-065.jpg)

<!-- Page 66 -->

66
反馈神经网络
长短期记忆神经网络
长短期记忆网络
（Long Short-Term
Memory，简称LSTM）
与普通RNN相比，主
要的区别在于更加复
杂的隐藏状态产生机
制。
Reference：
Hochreiter S, Schmidhuber J. Long short-term memory[J]. Neural computation, 1997, 9(8): 1735-1780.
Graves A, Graves A. Long short-term memory[J]. Supervised sequence labelling with recurrent neural
networks, 2012: 37-45.
LSTM组成与RNN一致，内部设计更复杂
输入层
隐藏层
输出层

![page 66](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-066.jpg)

<!-- Page 67 -->

67
反馈神经网络
长短期记忆神经网络
具体而言，LTSM引入了额外的
记忆（memory）参数，来更好
地保存长距离的序列依赖关系。
同时引入遗忘门、输入门、和输
出门，能够有选择性地控制信息
的流动。
Reference：
Hochreiter S, Schmidhuber J. Long short-term memory[J]. Neural computation, 1997, 9(8): 1735-1780.
Graves A, Graves A. Long short-term memory[J]. Supervised sequence labelling with recurrent neural
networks, 2012: 37-45.
LSTM示意图
遗忘门
输入门
输出门

![page 67](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-067.jpg)

<!-- Page 68 -->

68
反馈神经网络
LSTM与RNN
为了对比LSTM与RNN，此处将他们的核心差异，即隐藏状
态的产生方式展开，RNN展开如下，箭头      表示全连接层：
展开
tanh
ht
xt
RNN
ht-1
xt-1
RNN
ht-1
xt-1
输入层
隐藏层
输出层

![page 68](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-068.jpg)

<!-- Page 69 -->

69
反馈神经网络
LSTM与RNN
LSTM展开如下，可以看到LSTM和RNN的宏观结构一致，
只是内部的计算更精巧复杂：
展开
输入层
隐藏层
输出层
-
×
tanh
+
-
-
×
×
tanh
ht
xt
-
tanh
×
+
-
-
×
×
tanh
ht-1
xt-1
-
tanh
×
+
-
-
×
×
tanh
ht+1
xt+1
LSTM
LSTM

![page 69](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-069.jpg)

<!-- Page 70 -->

CONTEXT
目录
 6.1  人工神经网络的概念
      6.2  前馈神经网络
      6.3  反馈神经网络
      6.4  深度学习

![page 70](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-070.jpg)

<!-- Page 71 -->

71
深度学习
概览
深度学习
概述
基本概念
核心基础
典型应用
图像分类
图像分割

![page 71](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-071.jpg)

<!-- Page 72 -->

72
深度学习
本节要点
深度学习的基本概念
深度学习的核心基础知识
深度学习在计算机视觉领域的典型应用

![page 72](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-072.jpg)

<!-- Page 73 -->

73
深度学习
基本概念
深度学习是机器学习的
重要分支，是一种基于
人工神经网络的智能计
算方法。它通过构建具
有多层非线性变换结构
的神经网络，从原始数
据中自动学习多层次的
特征表示，实现对复杂
模式的识别与预测。

![page 73](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-073.jpg)

<!-- Page 74 -->

74
深度学习
基本概念
深度学习是机器学习的一个子集，与众不同之处在于，深度学
习算法可以自动从图像、视频或文本等数据中学习特征，无需
引入人类领域的知识。深度学习中的“深度”一词表示用于识
别数据模式的多层算法或神经网络。深度学习高度灵活的架构
可以直接从原始数据中学习，这类似于人脑的运作方式，获得
更多数据后，其预测准确度也将随之提升。
此外，深度学习是在语音识别、语言翻译和物体检测等任务中
实现高精密和高准确性的主要技术。

![page 74](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-074.jpg)

<!-- Page 75 -->

75
深度学习的核心基础包括卷积神经网络、反向传播算法、梯度下
降优化等关键技术，构成其技术体系的基石，正是这些基础技术
支撑图像分类、人机对话等各类高级人工智能任务的实现。
深度学习
核心基础
神经网络
反向传播
梯度下降

![page 75](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-075.jpg)

<!-- Page 76 -->

76
图像分类
基本概念
…
乌鸦
狗
猫
…
图像分类是计算机视觉领域的基础任务，其本质是通过算法让计
算机自动识别图像中的核心内容，并将图像归类到预定义的类别
体系中。简单来说，就是给定一张输入图像，通过分析图像的像
素分布、颜色特征、纹理结构、形状信息等视觉特征，最终输出
该图像所属的类别标签（如图中的“乌鸦”“狗”“猫”等）。

![page 76](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-076.jpg)

<!-- Page 77 -->

77
图像分类
AlexNet
AlexNet由Hinton和他的学生Alex Krizhevsky设计的，由8层组成：
5个卷积层和3个全连接层，以巨大优势赢得了2012年ImageNet比
赛的冠军。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 77](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-077.jpg)

<!-- Page 78 -->

78
图像分类
AlexNet
AlexNet与LeNet设计理念相似，但又有明显的不同：AlexNet层
数更多，且改用ReLU作为激活函数，下面将展示AlexNet的细节。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 78](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-078.jpg)

<!-- Page 79 -->

79
图像分类
AlexNet
LeNet（左）和AlexNet（右），
虚线框的层不算入层数统
计中。
括号内的数字为输入图像的
尺寸、卷积层的通道数和全
连接层的节点数。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 79](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-079.jpg)

<!-- Page 80 -->

80
图像分类
AlexNet
随后使用了的池化技术，利用步
长小于窗口的池化层保留更多的
信息。
在特征图压缩后，后续的卷积层
窗口尺度缩减为5×5和3×3。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 80](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-080.jpg)

<!-- Page 81 -->

81
图像分类
AlexNet
随后使用了的池化技术，利用步
长小于窗口的池化层保留更多的
信息。
在特征图压缩后，后续的卷积层
窗口尺度缩减为5×5和3×3。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 81](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-081.jpg)

<!-- Page 82 -->

82
图像分类
AlexNet-激活函数
AlexNet使用更为简单的ReLU
激活函数替换Sigmoid激活函数。
相较于Sigmoid复杂的幂运算，
ReLU的计算显得更加简单。
同时，ReLU可以使训练更加
容易。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 82](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-082.jpg)

<!-- Page 83 -->

83
图像分类
AlexNet-Dropout
AlexNet为对抗过拟合在前两个全连接层后加入了随机失活层
（Dropout），增强了模型的泛化能力。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 83](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-083.jpg)

<!-- Page 84 -->

84
图像分类
AlexNet-Dropout
Dropout在训练过程中，每次迭代
中的某一层神经网络，先随机选
择中的一些神经元并将其临时丢
弃，然后再进行本次训练和优化。
由于是随机丢弃，故而每次迭代
都在训练不同的子网络。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 84](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-084.jpg)

<!-- Page 85 -->

85
图像分类
AlexNet-Dropout
Dropout的一个简单理解是：我
们在前向传播的时候，让某个神
经元的激活值以一定的概率p停
止工作。
这样可以使模型泛化性更强，因
为它不会太依赖某些局部的特征。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 85](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-085.jpg)

<!-- Page 86 -->

86
图像分类
AlexNet
在网络最后的是3个全连接层，用
于汇聚特征信息。
当时算力和容量十分有限，GTX
580仅具备3GB显存，由于全连接
层参数量过大，原版AlexNet采用
双GPU结构。现在GPU显存充裕，
一般模型很少需要跨GPU分解模型。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 86](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-086.jpg)

<!-- Page 87 -->

87
图像分类
AlexNet
AlexNet由Hinton和他的学生Alex Krizhevsky设计的，由8层组成：
5个卷积层和3个全连接层，以巨大优势赢得了2012年ImageNet比
赛的冠军。
Reference：
Krizhevsky A, Sutskever I, Hinton G E. Imagenet classification with deep convolutional neural networks[J].
Advances in neural information processing systems, 2012, 25.

![page 87](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-087.jpg)

<!-- Page 88 -->

88
图像分类
ResNet
何恺明等人2015年提出的ResNet在ImageNet比赛上夺魁。因为它
简单且实用，其后许多目标检测和图像分类任务都是在ResNet的
基础上完成的，ResNet也是计算机视觉领域重要的基础网络。
Reference：
He K, Zhang X, Ren S, et al. Deep residual learning for image recognition[C]//Proceedings of the IEEE
conference on computer vision and pattern recognition. 2016: 770-778.

![page 88](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-088.jpg)

<!-- Page 89 -->

89
图像分类
ResNet
VGG等深度网络的成功让研究者认为，增加网络深度后，网络
可以进行更加复杂的特征提取，更深的模型可以取得更好的结果。
Reference：
He K, Zhang X, Ren S, et al. Deep residual learning for image recognition[C]//Proceedings of the IEEE
conference on computer vision and pattern recognition. 2016: 770-778.

![page 89](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-089.jpg)

<!-- Page 90 -->

90
图像分类
ResNet
但是，随着网络深度的增加，模型精度并不总是提高的，网络加
深后不仅测试误差变高了，它的训练误差也变高了，这种的现象
称为退化问题。
Reference：
He K, Zhang X, Ren S, et al. Deep residual learning for image recognition[C]//Proceedings of the IEEE
conference on computer vision and pattern recognition. 2016: 770-778.

![page 90](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-090.jpg)

<!-- Page 91 -->

91
图像分类
ResNet
退化问题原因是更深的网络会伴随梯度消失、梯度爆炸等问题无
法收敛。
Reference：
He K, Zhang X, Ren S, et al. Deep residual learning for image recognition[C]//Proceedings of the IEEE
conference on computer vision and pattern recognition. 2016: 770-778.

![page 91](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-091.jpg)

<!-- Page 92 -->

92
图像分类
ResNet
为解决该问题，ResNet引入了残差结构来优化梯度传播，通过一
条支路将输入和处理后的特征图相加，即构成残差结构。
Reference：
He K, Zhang X, Ren S, et al. Deep residual learning for image recognition[C]//Proceedings of the IEEE
conference on computer vision and pattern recognition. 2016: 770-778.

![page 92](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-092.jpg)

<!-- Page 93 -->

93
图像分类
ResNet小结
ResNet是当前计算机视觉领域的基础网络结构，其提出的残差结
构使得训练深度网络成为可能。后续的各类深度网络，都离不开
残差结构。
Reference：
Szegedy C, Liu W, Jia Y, et al. Going deeper with convolutions[C]//Proceedings of the IEEE conference on
computer vision and pattern recognition. 2015: 1-9.

![page 93](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-093.jpg)

<!-- Page 94 -->

94
总结
人工神经网络的概念
•
人工神经元是构成人工神经网络的基本单元，模仿生物神经
元的简单计算模型。
•
人工神经元的基本组成包括输入、权重、加权求和、偏置、
激活函数、输出。
•
人工神经网络根据其拓扑结构可分为前馈和反馈神经网络。

![page 94](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-094.jpg)

<!-- Page 95 -->

95
总结
前馈神经网络
•
前馈神经网络中，信息在前馈网络中是单向流动的，从输入
层经过隐藏层，最终到达输出层。
•
常见的前馈神经网络包括感知器，卷积神经网络。
•
卷积神经网络基本组成包括卷积层，池化层，全连接层。
•
卷积层的作用是提取特定特征。
•
池化层的作用是降低特征的冗余度。
•
全连接层的作用是聚合全局特征。

![page 95](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-095.jpg)

<!-- Page 96 -->

96
总结
反馈神经网络
•
反馈神经网络中，反馈网络具有循环连接，允许信息在网络
中循环传递，从而形成一种动态的记忆机制。
•
常见的反馈神经网络包括循环神经网络，长短期记忆神经网
络。
•
循环神经网络的隐藏层状态由此刻的输出和上一刻的隐藏层
状态同时决定。
•
LTSM引入了额外的记忆（memory）参数，同时包含引入遗
忘门、输入门、和输出门三个结构。

![page 96](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-096.jpg)

<!-- Page 97 -->

97
总结
深度学习
•
深度学习是机器学习的子集，可以自动从数据中学习特征。
•
深度学习核心基础包括：神经网络、反向传播和梯度下降。
•
深度学习在视觉领域应用广泛，具体任务有图像分类、图像
分割等。
•
图像分类经典模型有AlexNet、ResNet等。
•
图像分割经典模型有FCN、Unet等。

![page 97](/assets/review/ai-courseware/ai-ch6-nn/extracted/image-097.jpg)
