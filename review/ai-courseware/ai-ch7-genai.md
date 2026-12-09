---
layout: note
title: "第 7 章 · 生成式人工智能"
permalink: "/artificial-intelligence-review/ai-courseware/ai-ch7-genai/"
description: "生成模型与 AI 智能体"
source_note: "人工智能与计算科学 A 课程课件（第7章 生成式人工智能.pdf）；本站按原页转换为图文版，内容未改动。"
review_group: "课程课件"
generated_by: convert_ai_courseware.py
home_link: false
---
> **来源标注**：人工智能与计算科学 A 课程课件（第7章 生成式人工智能.pdf），按原页转换为图文版；请与教材和课堂讲授核对。

<!-- Page 1 -->

《人工智能与计算科学》
生成式人工智能
主讲教师：

![page 1](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-001.jpg)

<!-- Page 2 -->

CONTENT
目录
 7.1  概述
      7.2  生成式对抗网络
      7.3  Transformer模型
      7.4  视觉与扩散模型
      7.5  大语言模型
      7.6  AI智能体

![page 2](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-002.jpg)

<!-- Page 3 -->

3
生成式AI能生成各种类型的文本，例如新闻、故事、诗歌、产品描述、宣传文案等内容。
生成内容具有逻辑性、连贯性和自然性，可以提高工作效率，节省时间和人力成本。
生成式AI创作的藏头诗
生成式AI创作的宣传文案
生成式AI基本概念
生成式AI基本概念

![page 3](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-003.jpg)

<!-- Page 4 -->

4
生成式AI能用于视频生成，使得视频创作变得前所未有的简单和高效。
“一位时尚的女性走在东京街头，
周围是温暖闪亮的霓虹灯和活力
四射的城市标识。她穿着一件黑
色皮夹克，一条长长的红色连衣
裙，搭配黑色靴子，并背着一个
黑色手提包。她戴着墨镜，涂着
红色口红。她步履自信，悠然自
得地走着。街道潮湿而反光，呈
现出丰富多彩的灯光的镜面效果。
许多行人在街上走动。”
生成式AI基本概念

![page 4](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-004.jpg)

<!-- Page 5 -->

5
AI创作的函数图像
检索匹配以回答问题
早期的生成式AI技术主要依据事先指定的模板或者规则,进行简单的内容制作与输出，与灵活且真
实的内容生成有较大的差距。
基于模板与规则
AIGC技术升级步入深化阶段

![page 5](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-005.jpg)

<!-- Page 6 -->

6
AlexNet网络结构
博弈学习范式
深度神经网络在学习范式和网络结构上的不断迭代极大的提升了人工智能算法的学习能力，从而
推动了生成式AI技术的快速发展。
基于深度神经网络
AIGC技术升级步入深化阶段

![page 6](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-006.jpg)

<!-- Page 7 -->

7
根据文本生成图像
生成分子结构确定新药物
深度学习算法在感知、认知、模仿、生成等方向的基础能力决定了生成式AI技术所具有的强大生
产力。生成式AI技术可以与各行各业的特异性场景深度融合，对不同行业都具有强力的驱动作用。
与特异性场景的深度融合
AIGC技术升级步入深化阶段

![page 7](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-007.jpg)

<!-- Page 8 -->

8
视觉大模型提升AIGC感知能力
-性能优异
-易扩展
-高效并行计算
Swin Transformer
ViTAE Transformer
......
VIT网络结构
AIGC大模型架构潜力凸显

![page 8](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-008.jpg)

<!-- Page 9 -->

9
语言大模型增强AIGC认知能力
-海量无标注文本数据预训练
-少量精标数据微调
-构建语义理解增强、逻辑可抽象
学习、适用多种任务的通用大语言
模型
AIGC大模型架构潜力凸显

![page 9](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-009.jpg)

<!-- Page 10 -->

10
生成式AI技术如果只能生成单一模态的内容，那么其应用场景将极为有限、不足以推动内容生产方式
的革新。多模态大模型的出现，则让融合性创新成为可能，极大丰富了生成式AI技术可应用的广度。
多模态大模型升级AIGC内容创作能力
AIGC大模型架构潜力凸显

![page 10](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-010.jpg)

<!-- Page 11 -->

11
AI 智能体
AI Agent可看作能感知环境及需求、
进行决策和执行动作的智能体。
拥有25个Agent的西部小镇
-自主理解
-规划决策
-执行任务
AI

![page 11](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-011.jpg)

<!-- Page 12 -->

CONTENT
目录
 7.1  概述
      7.2  生成式对抗网络
      7.3  Transformer模型
      7.4  视觉与扩散模型
      7.5  大语言模型
      7.6  AI智能体

![page 12](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-012.jpg)

<!-- Page 13 -->

13
“
”
非监督学习及GAN
•
非监督学习：训练集没有标注，学习的结果是数据的隐含规律，表现形
式可以使数据按相似性分组、数据的分布、数据分量间的关联规则，最
主要的是探讨非监督学习中的聚类问题。
•
GAN 是Ian Goodfellow在2014年的经典之作，在许多地方作为非监督
深度学习的代表作给予推广。
•
GAN解决了非监督学习中的著名问题：给定一批样本，训练一个系统，
能够生成(generate)类似的新样本。

![page 13](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-013.jpg)

<!-- Page 14 -->

14
Auto Encoder形式
Reference:https://en.wikipedia.org/wiki/Autoencoder
Reference:http://speech.ee.ntu.edu.tw/~tlkagk/
缺点：多样性差
通过控制输入向量，生成不同的类别的图像

![page 14](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-014.jpg)

<!-- Page 15 -->

15
GAN
对抗网络：使用两个网络互相竞争，称之为对抗式(adversarial)结构

![page 15](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-015.jpg)

<!-- Page 16 -->

16
GAN生成过程演示
NN
Generato
r
v1
Discri-
minator
v1
Real images:
NN
Generato
r
v2
Discri-
minator
v2
NN
Generato
r
v3
Discri-
minator
v3
Reference:http://speech.ee.ntu.edu.tw/~tlkagk/

![page 16](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-016.jpg)

<!-- Page 17 -->

17
把有监督学习的CNN与无监督学习的GAN整合到一起提出了
Deep Convolutional Generative Adversarial Networks - DCGANs，是
生成器和判别器分别学到对输入图像层次化的表示。
1. 从大量的无标记数据（图像、语音）学习到有用的特征，利
用无标记数据初始化DCGANs的生成器和判别器的参数，再用
于有监督场景
2. 稳定训练DCGANs
深度卷积对抗生成网络(DCGAN)
2015年的DCGAN把类似的理念应用到人脸图像上。通过对编码（输入的随机向量）进行代数运算，控制生成人脸图
像的属性。

![page 17](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-017.jpg)

<!-- Page 18 -->

CONTENT
目录
 7.1  概述
      7.2  生成式对抗网络
      7.3  Transformer模型
      7.4  视觉与扩散模型
      7.5  大语言模型
      7.6  AI智能体

![page 18](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-018.jpg)

<!-- Page 19 -->

19
篮球
应该
打
怎么
1 h
 2
h
 3
h
 4
h
词嵌入
前向循环神经网络
反向循环神经网络
隐层向量
N
-
注：如果为自回归语言模型，
则只包含前向循环网络。
基于循环神经网络建模句子
自注意力机制

![page 19](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-019.jpg)

<!-- Page 20 -->

20
基于循环神经网络实现句子建模的缺点
（1）无法较好地处理长距离依赖问题
循环神经网络通过逐词建模的方式对句子进行建模，无法较好处理长距离单词之间的依赖关系。
篮球
应该
打 （歧义词）
怎么
词嵌入
前向循环神经网络
1 h
---
 2
h
---
 3
h
---
 4
h
---
如何更好地建模它
们之间的依赖关系？
自注意力机制

![page 20](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-020.jpg)

<!-- Page 21 -->

21
基于循环神经网络实现句子建模的缺点
（2）无法并行计算、计算效率较低
循环神经网络中，位置i的隐层状态的计算    ，需要依赖前一位置i-1的隐层状态       。
篮球
应该
打
怎么
词嵌入
前向循环神经网络
1 h
---
 2
h
---
 3
h
---
 4
h
---
 ih
---
-1
 i
h
-
自注意力机制

![page 21](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-021.jpg)

<!-- Page 22 -->

22
基于自注意力机制（Self-attention）的神经网络-Transformer
1.
更好地建模单词之间的长距离依赖关系
2.
更好地实现并行计算，提升计算效率
u 代表论文：
A. Vaswani et al. Attention Is All You Need. Advances in Neural Information Processing
Systems 30 (NIPS 2017) December 4-7, 2017, Long Beach, CA, USA, Pages 6000–6010
自注意力机制

![page 22](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-022.jpg)

<!-- Page 23 -->

23
Transformer的提出背景
•
序列到序列学习（Seq2Seq）
   输入为一段序列，输出为一段序列;输入序列和输出序列的长度大概率不相等。
ü 机器翻译任务中，输入为源语言句子，输出为目标语言句子。
ü 自动摘要任务中，输入为原始文档，输出为摘要内容。
•
编码解码框架（Encoder-Decoder）
   编码器：编码输入序列
   解码器：生成输出序列
自注意力机制

![page 23](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-023.jpg)

<!-- Page 24 -->

24
多头注意力（Multi-Head Attention）
缩放点积注意力 (Scaled Dot-Product Attention)
自注意力机制

![page 24](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-024.jpg)

<!-- Page 25 -->

25
篮球
应该
打
怎么
1 h
 2
h
 3
h
 4
h
词嵌入
多头自注意力机制
隐层向量
�1
�2
�3
�4
自注意力机制

![page 25](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-025.jpg)

<!-- Page 26 -->

26
自注意力机制的优势：
（1）能够较好地建模单词间的长距离依赖关系
句子中任何两个单词之间通过自注意力机制，能够直接进行连接。
篮球
应该
打
怎么
词嵌入
�1
�2
�3
�4
 4
h
自注意力机制

![page 26](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-026.jpg)

<!-- Page 27 -->

27
自注意力机制的优势：
（2）能够实现并行计算，提升计算效率
篮球应该
打
怎么
�1
�2
�3
�4
1 h
编码“篮球”
篮球应该
打
怎么
�1
�2
�3
�4
编码“应该”
 2
h
篮球应该
打
怎么
�1
�2
�3
�4
编码“怎么”
 3
h
篮球应该
打
怎么
�1
�2
�3
�4
编码“打”
 4
h
完全并行
自注意力机制

![page 27](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-027.jpg)

<!-- Page 28 -->

28
Transformer解码器
��
��
��
��
N层
多头自注意力子层
前馈网络层
残差连接+层归一化
残差连接+层归一化
N层
掩码多头自注意力子层
前馈网络层
残差连接+层归一化
残差连接+层归一化
编码-解码注意力子层
残差连接+层归一化
softmax
How    to   play  basketball <e>
篮球应该怎么打
<s>  How      to   play  basketball
+位置向量
+位置向量
Transformer介绍

![page 28](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-028.jpg)

<!-- Page 29 -->

29
篮球
应该
怎么
打
词向量
+位置向量
多头自注意力子层
残差连接+层归一化
前馈网络子层
残差连接+层归一化
��
��
��
��
N层
Transformer编码器
Transformer介绍

![page 29](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-029.jpg)

<!-- Page 30 -->

30
为什么要增加位置向量？
•
句子中单词的位置关系对于句子语义有重要作用
•
自注意力机制不采用循环结构或者卷积结构，不包含位置信息
句子1： A队 打败 了 B队
句子2： B队 打败 了 A队
语义不等价
Transformer介绍

![page 30](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-030.jpg)

<!-- Page 31 -->

31
篮球
应该
打
怎么
词嵌入
�1
�2
�3
�4
位置向量
增加位置向量
查询n个单词的词向量(�1, �2, . . . , ��)，添对应的位置向量 (�1, �2, …, ��)
�1
�2
�3
�4
�1
′
�2
′
�3
′
�4
′
(�1
′ , �2
′ , . . . , ��′ ) = (�1, �2, . . . , ��) + (�1, �2, . . . , ��)
Transformer介绍

![page 31](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-031.jpg)

<!-- Page 32 -->

32
解码器
•
由N层组成，每一层包括3个子层：
Ø 掩码多头自注意力子层；
Ø 编码-解码注意力子层；
Ø 前馈网络子层
•
每个子层之间采用了残差连接(residual connection)
和层归一化 (layer normalization)方法。
N层
掩码多头自注意力子层
前馈网络层
残差连接+层归一化
残差连接+层归一化
编码-解码注意力子层
残差连接+层归一化
softmax
How    to   play  basketball <e>
<s>  How      to   play  basketball
+位置向量
Transformer介绍

![page 32](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-032.jpg)

<!-- Page 33 -->

33
编码-解码注意力子层
•
对于某一个目标端单词而言，只与源端单词的隐层状态做注意力计算。
•
编码-解码注意力子层能够在解码过程中利用源语言信息。
•
做法：注意力计算中查询向量（q）来自目标端单词的隐层状态，而键向量（k）和值向量（v）
源自源端隐层状态。
Transformer介绍

![page 33](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-033.jpg)

<!-- Page 34 -->

34
篮球应该怎么打
��
��
��
��
N层
多头自注意力子层
前馈网络层
残差连接+层归一化
残差连接+层归一化
N层
掩码多头自注意力子层
前馈网络层
残差连接+层归一化
残差连接+层归一化
编码-解码注意力子层
残差连接+层归一化
softmax
How    to   play  basketball <e>
<s>  How      to   play  basketball
+位置向量
+位置向量
Transformer介绍

![page 34](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-034.jpg)

<!-- Page 35 -->

35
1）能够直接建模任意两个词汇之间的语义关系，提升词汇间远程依赖关系的建模能力。
2）可以同时对所有源端单词和目标端单词进行编码和解码，提升模型并行计算能力。
截止到目前， Transformer已经不仅仅用在机器翻译任务，目前已
经在自然语言处理、计算机视觉和语音识别以及预训练语言模型等多
个任务中均有着重要应用。
Transformer介绍
模型优点

![page 35](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-035.jpg)

<!-- Page 36 -->

CONTENT
目录
 7.1  概述
      7.2  生成式对抗网络
      7.3  Transformer模型
      7.4  视觉与扩散模型
      7.5  大语言模型
      7.6  AI智能体

![page 36](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-036.jpg)

<!-- Page 37 -->

37
     计算机视觉是研究用计算机和成像设备来模拟人或生物视觉系统功能的技术学科
     目标是从图像或图像序列中获取对外部世界的认知和理解，即利用二维图像恢复三维环境中
物体的几何信息，比如形状、位置、姿态、运动等，并能对其进行描述、识别与理解。
红外摄像机
医学常用
核磁共振
X射线成像
计算机视觉系统概念

![page 37](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-037.jpg)

<!-- Page 38 -->

38
计算机视觉系统的组成
图像信息的获取
图像的处理和分析
输出显示模块
功
能
计
算
机
视
觉
硬
件
光源及
控制器
相机
与镜头
图像采集卡
或视觉系统
视觉分析
软件
计算机视觉系统概念

![page 38](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-038.jpg)

<!-- Page 39 -->

39
图像采集
图像预处理
模型训练
特征工程
评价模型
针对不同类型的任务，我们需要获取大量的相应图像数据。
为采集数字图像，采集装置需要包括传感器和数字化器两种器件。
CCD摄像机   ：具有非常快的快门速度
CMOS摄像机：低功耗，小尺寸，总体成本低
CID摄像机     ：光敏度低，不会产生图像浮散
常用的采集装置
计算机视觉处理流程

![page 39](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-039.jpg)

<!-- Page 40 -->

40
图像采集
图像预处理
模型训练
特征工程
评价模型
灰度映射、 直方图修正
01
02
03
图像预处理
  的目的
纠正几
何失真
提高视
觉质量
降低噪
声干扰
图像坐标变换
空域滤波
使图像满足后继处理的要求，如：二次取样保证图像坐标的正确，平滑去噪等。
计算机视觉处理流程

![page 40](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-040.jpg)

<!-- Page 41 -->

41
图像预处理——图像坐标变换
原图
平移变换
尺度变换
旋转变换
组合变换
斜切变换
图像预处理——灰度映射
原图
图像求反
动态范围压缩
原图
对比度增强
计算机视觉系统概念

![page 41](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-041.jpg)

<!-- Page 42 -->

42
图像采集
图像预处理
模型训练
特征工程
评价模型
传统特征提取方法
[1] SIFT（尺度不变特征变换）
[2] HOG（方向梯度直方图）
[3] 其他传统特征提取的方法（SURF、 ORB、LBP、HAAR）
特征描述子
从图像中提取各种复杂度的特征，如:线，边缘提取和脊侦测，边角检测、斑点检测等局部化的
特征点检测。
计算机视觉处理流程

![page 42](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-042.jpg)

<!-- Page 43 -->

43
图像采集
图像预处理
模型训练
特征工程
评价模型
使用大量训练数据（训练集）对选择的模型进行训练，模型通过不断调整参数最终达到最
优的效果。
大量训练数据
输入
模型
优化学习方法
计算机视觉处理流程

![page 43](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-043.jpg)

<!-- Page 44 -->

44
图像采集
图像预处理
模型训练
特征工程
评价模型
模型的泛化能力测试 — 使用模型没有见过的图片
评价指标 — 准确率
训练完成的模型
测试图片1
测试图片2
测试图片3
测试图片4
猫
狗
猫
狗
准确率=
分类正确数量
总数量
=
�
�
计算机视觉处理流程

![page 44](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-044.jpg)

<!-- Page 45 -->

45
可以从图中看出，GAN有两个重要组成部分G和D。
G：generator生成器，也就是努力练球的你。
D：discriminator判别器，也就是严格的教练。
整体来看，GAN 的整个训练过程可以看作是在寻找 G 和 D 之间的平衡点 ：G 利用输入的随机噪声 z 生成图片，并让生
成的图片尽可能接近真实数据。D 是一个二分类器，用来判断输入的图片是真实数据还是 G 生成的假样本，若是真实数
据则 D 输出为 1，生成的假样本则输出为 0。当 D无法判断输入的数据是来自真实数据还是 G 的时候，说明 G 生成的图
像已经足够逼真。
基于GAN的图像生成

![page 45](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-045.jpg)

<!-- Page 46 -->

46
扩散模型
训练阶段：
•向真实动作序列添加噪声 →
模型学习“如何还原原始动作”
生成阶段：
•从纯噪声开始 → 逐步迭代去噪 →
生成逼真的动作
概念：
高斯噪声：高斯噪声的幅度分布
遵循正态分布，
加噪公式：
可经数学推导直接得到第t次加噪
后的图像，仅取决于输入图像
去噪方法：
使用神经网络学习拟合还原图像
的噪声函数

![page 46](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-046.jpg)

<!-- Page 47 -->

47
视频生成模型
Sora也将自身使用的Spacetime
patches视为创意的核心，从输入视频
剪辑中均匀采样 n个帧，使用与ViT相
同的方法独立地嵌入这n个2D帧，最
终得到三维的patch块，以此为基础理
解视频中的时空信息。
Sora从大型语言模型中汲取灵感，LLM
范式的成功部分是由于使用token优雅
地统一各种文本形式。
从模型架构上来看，Sora 是一个融
合了Transformer与Diffusion 两者的
模型（Diffusion-Transformer）。通
过 Transformer 的注意力机制充分结
合提示词来处理含噪点的patches，
并在每一步预测出能使最终图像更清
晰的当前步噪声。

![page 47](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-047.jpg)

<!-- Page 48 -->

48
Sora
Sora能从文本生成持续数十秒、真实感极
高的视频序列，具备理解物理世界和复杂
行为的能力。
✅ 标志着未来虚拟现实中“动作真
实性”的生成，不再是拼接骨架，
而是感知驱动的场景级行为建模。
✅ Sora代表的是动作生成的“大一
统方向” —— 从理解语义，到合
成行为，再到环境响应。

![page 48](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-048.jpg)

<!-- Page 49 -->

CONTENT
目录
 7.1  概述
      7.2  生成式对抗网络
      7.3  Transformer模型
      7.4  视觉与扩散模型
      7.5  大语言模型
      7.6  AI智能体

![page 49](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-049.jpg)

<!-- Page 50 -->

50
自然语言处理（Natural Language Processing）简称为NLP，是研究能实现人与计算机之间
用自然语言进行有效通信的各种理论和方法。
自然语言处理的技术发展经历了基于规则、基于统计学习和基于深度学习三个阶段。
规则驱动
数据驱动
1990年~2012年
基于统计的学习方法
2012年~至今
基于深度学习的方法
1990年以前
基于规则的方法
自然语言处理概念

![page 50](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-050.jpg)

<!-- Page 51 -->

51
自然语言处理发展中面临的困境
中文分词（segmentation）困难
/ 来到杨过曾经生活过的地方，小龙女说：“我也想过过过儿过过的生活”。
/ 另一个宿舍的人说你们宿舍的地得扫了。
/ 校长说衣服上除了校徽别别别的。
/ 来到儿子等校车的地方，邓超对孙俪说：“我也想等等等等等过的那辆车”。
自然语言处理概念

![page 51](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-051.jpg)

<!-- Page 52 -->

52
自然语言处理发展中面临的困境
歧义（ambiguity）困难
/结构歧义： 今天中午吃馒头。 / 今天中午吃食堂 。
/ 指代歧义：他快抱不起儿子了，因为他太胖了。
/ 语义歧义：他说:“她这个人真有意思(funny)”。她说:“他这个人怪有意思(funny)”。于是人们以为他们有了
意思(wish)，并让他向她意思意思(express)。他火了:“我根本没有那个意思(thought)”! 她也生气
了:“你们这么说是什么意思(intention)”? 事后有人说:“真有意思(funny)”。
自然语言处理概念

![page 52](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-052.jpg)

<!-- Page 53 -->

53
自然语言处理发展中面临的困境
未知语言现象
/ 新词：不明觉厉 / 累觉不爱 / 十动然拒
/ 旧词新意：母鸡 / 白骨精 / 潜水
/ 新用法新结构：C位出道 / ORZ / 热skr人了
自然语言处理概念

![page 53](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-053.jpg)

<!-- Page 54 -->

54
基于规则的方法
通过词汇、形式文法等制定的规则引入语言学知识，从而完成相
应的自然语言处理任务
数据构建
规则库
人工
规则构建
规则引擎
数据
规则使用
效果评价
效果评价
错误发现

![page 54](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-054.jpg)

<!-- Page 55 -->

55
基于规则的方法
•
对于机器翻译任务可以构造如下规则库：
•
IF 源语言主语 = 我 THEN 英语译文主语 =I
•
IF 英语译文主语 =I THEN 英语译文 be 动词为 am/was
•
IF 源语言 = 苹果 AND 没有修饰量词 THEN 英语译文 =apples
•
基于规则的方法可以说是在试图模拟人类完成某个任务时的思维过程
•
优点：直观、可解释、不依赖大规模数据。利用规则所表达出来的语
言知识具有一定的可读性，不同的人之间可以相互理解。
•
缺点：覆盖率差、大规模规则构建代价大、难度高等

![page 55](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-055.jpg)

<!-- Page 56 -->

56
基于机器学习的方法
将自然语言处理任务转化为某种分类任务

![page 56](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-056.jpg)

<!-- Page 57 -->

57
基于机器学习的方法
分为四个步骤：数据构建、数据预处理、特征构建以及模型学习：
(1)数据构建阶段主要工作是针对任务的要求构建训练语料，也称为
语料库（Corpus）
(2)数据预处理阶段主要工作是利用自然语言处理基础算法对原始输
入，从词汇、句法、结构、语义等层面进行处理，为特征构建提
供基础。
(3)特征构建阶段主要工作是针对不同任务从原始输入、词性标注、
句法分析、语义分析等结果和数据中提取对于机器学习模型有用
的特征。
(4)模型学习阶段主要工作是根据任务，选择合适的机器学习模型，
确定学习准则，采用相应的优化算法，利用语料库训练模型参数。

![page 57](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-057.jpg)

<!-- Page 58 -->

58
基于机器学习的方法
• 以人工特征构建为核心，针对所需的信息利用自然语言处理基础
算法对原始数据进行预处理，并需要选择合适的机器学习模型，
确定学习准则，以及采用相应的优化算法
• 整个流程中需要人工参与和选择的环节非常多，从特征设计到模
型，再到优化方法以及超参数，并且这些选择非常依赖经验，缺
乏有效的理论支持
• 对于复杂的自然语言处理任务需要在数据预处理阶段引入很多不
同的模块，这些模块之间需要单独优化，其目标并不一定与任务
总体目标一致，多模块的级联会造成错误传播

![page 58](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-058.jpg)

<!-- Page 59 -->

59
基于深度学习的方法
将特征学习和预测模型融合，通过优化算法使得模型自动地学习
出好的特征表示，并基于此进行结果预测

![page 59](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-059.jpg)

<!-- Page 60 -->

60
基于深度学习的方法
• 基于深度学习方法的流程简化很多，通常仅包含数据构建、数据
预处理和模型学习三个部分
• 在数据预处理方面也大幅度简化，仅包含非常少量的模块
• 通过多层的特征转换，将原始数据转换为更抽象的表示。这些学
习到的表示可以在一定程度上完全代替人工设计的特征，这个过
程也叫做表示学习（Representation Learning）
• 首先利用自监督任务对模型进行预训练，通过海量的语料学习到
更为通用的语言表示，然后根据下游任务对预训练网络进行调整。
这种预训练范式在几乎所有自然语言处理任务上都表现非常出色

![page 60](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-060.jpg)

<!-- Page 61 -->

61
基于大模型的方法
将大量各类型自然语言处理任务，统一为生成式自然语言理解框架
大规模语言模型构建
通用能力注入
特定任务使用
图书
互联网
大模型
百科
阅读理解
情感分析
信息抽取
分类
任务指令构造
任务数据
结果

![page 61](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-061.jpg)

<!-- Page 62 -->

62
基于大模型的方法
• ChatGPT 所展现出来的通用任务理解能力和未知任务泛化能力，
使得未来自然语言处理的研究范式可能进一步发生变化
• 在大规模语言模型构建阶段，通过大量的文本内容，训练模型长
文本的建模能力，使得模型具有语言生成能力，并使得模型获得
隐式的世界知识
• 在通用能力注入阶段，利用包括阅读理解、情感分析、信息抽取
等现有任务的标注数据，结合人工设计的指令词对模型进行多任
务训练，从而使得模型具有很好的任务泛化能力
• 特定任务使用阶段则变得非常简单，由于模型具备了通用任务能
力，只需要根据任务需求设计任务指令，将任务中所需处理的文
本内容与指令结合，然后就可以利用大模型得到所需结果

![page 62](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-062.jpg)

<!-- Page 63 -->

63
本来面貌
形式
• 直接检索
• 词性标注
表示理解
语义
• 请查询一下
  我的套餐余量
• 我还有多少流量
无中生有
推理
• 飞桨称第二
  谁敢称第一？
• 情感：正向
弦外之音
语用
• 言外之意
• 反语
当前阶段
自然语言处理概念

![page 63](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-063.jpg)

<!-- Page 64 -->

64
语料库：
为一个或多个应用专门收集
有一定结构
可被计算机程序检索
具有一定规模
获取语料
语料预处理
模型训练
特征工程
评价模型
自然语言处理流程

![page 64](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-064.jpg)

<!-- Page 65 -->

65
获取语料
语料预处理
模型训练
特征工程
评价模型
获取语料的方式
积累的已有的语料
公开的语料库
爬虫抓取
自然语言处理流程

![page 65](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-065.jpg)

<!-- Page 66 -->

66
获取语料
语料预处理
模型训练
特征工程
评价模型
1
语料
清洗
保留有用的数据，
删除噪声数据
2
分词
将文本划分成
一个个词语
4
去停
用词
去掉对文本信息
没有贡献的字词
3
词性
标注
给词语标上标签
自然语言处理流程

![page 66](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-066.jpg)

<!-- Page 67 -->

67
将分好的词语表示成计算机能识别的计算类型。
杭州  [0, 0, 0, 0, 1, 0, ……，0, 0, 0, 0]
上海  [0, 1, 0, 0, 0, 0, ……，0, 0, 0, 0]
宁波  [1, 0, 0, 0, 0, 0, ……，0, 0, 0, 0]
北京  [0, 0, 0, 0, 0, 0, ……，1, 0, 0, 0]
one-hot编码
杭州  [0.25, 0.77, 0.12]
上海  [0.11, 0.23, 0.85]
宁波  [0.56, 0.82, 0.33]
北京  [0.39, 0.66, 0.78]
词嵌入
获取语料
语料预处理
模型训练
特征工程
评价模型
自然语言处理流程

![page 67](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-067.jpg)

<!-- Page 68 -->

68
one-hot编码：深度学习应用于自然语言处理之前，传统的词表达通常采用one-hot方式。
每个词语的向量维度等于语料库的大小，向量中一位为1，其余位置为0。
杭州   [1, 0, 0, 0, 0, 0]
上海   [0, 1, 0, 0, 0, 0]
宁波   [0, 0, 1, 0, 0, 0]
宠物   [0, 0, 0, 1, 0, 0]
武汉   [0, 0, 0, 0, 1, 0]
北京   [0, 0, 0, 0, 0, 1]
杭州
上海
宁波
北京
武汉
宠物
缺陷1
维数灾难。
缺陷2
无法计算出词语间的关联关系。
自然语言处理流程

![page 68](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-068.jpg)

<!-- Page 69 -->

69
神经网络
显示
百度
深度学习
平台
飞桨
输入层
处理层
输出层
词嵌入：根据上下文环境建立对于词语的含义表达。
       截至2022年5月，飞桨已累计凝聚477万开发者、服务18万企事业单位、创建56万AI模型。7月，中国信通院最新报
告显示，百度飞桨深度学习平台居中国市场应用规模第一。
代表“飞桨”的词向量，例如[0.21, 0.92, 0.56]，
向量大小可自定义。
自然语言处理流程

![page 69](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-069.jpg)

<!-- Page 70 -->

70
使用大量训练数据（训练集）对选择的模型进行训练，模型通过不断调整参数最终达到最优的效果。
大量训练数据
输入
模型
优化学习方法
获取语料
语料预处理
模型训练
特征工程
评价模型
自然语言处理流程

![page 70](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-070.jpg)

<!-- Page 71 -->

71
模型的泛化能力测试 — 使用模型没有见过的文本数据和标签对（测试集）
评价指标 — 准确率（测试集）
训练完成的模型
测试邮件1
测试邮件2
测试邮件3
测试邮件4
垃圾
非垃圾
非垃圾
垃圾
准确率=
分类正确数量
总数量
=
�
�
获取语料
语料预处理
模型训练
特征工程
评价模型
自然语言处理流程

![page 71](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-071.jpg)

<!-- Page 72 -->

72
机器性能的上限
分析与明
确问题
数据采集与标注
数据集
预处理
数据集
划分
模型选择
与训练
模型优化
模型测试
机器反复训练的过程
药瓶瑕疵检
测任务分析
与明确问题
（目标检测）
带瑕疵的医用药瓶图
像数据采集与标注
医用药瓶数据
集预处理
数据集
划分
目标检测模型
选择与训练
模型优化
药瓶瑕疵检测
模型出炉
机器反复训练的过程
机器性能的上限
医
用
药
瓶
缺
陷
检
测
数据采集难
数据标注代价高
模型训练成本高，收益低
人工智能的传统开发范式

![page 72](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-072.jpg)

<!-- Page 73 -->

73
大模型时代所提出的AI开发新模式可以概括为两步：预训练与精调。
大模型时代的开发范式

![page 73](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-073.jpg)

<!-- Page 74 -->

74
NLP大模型
以文心一言、ChatGPT为
代表的语言类大模型，模
拟、延申人类语言能力。
典型场景：具备通识知识
的问答模型。
CV大模型
针对目标检测、图像分割、
图像分类等任务进行拓展
和提升，突破标注的限制。
典型场景：无标注通用分
割模型。
多模态大模型
以图像、文字、数值、语
音等多个模态的数据为基
础，进行感知和理解。
典型场景：文心一言、
GPT4等。
科学计算大模型
通过计算机高效计算完成
复现、预测和发现客观世
界运动规律及演化特征的
全过程。
典型场景：分子结构推演。
大模型的种类

![page 74](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-074.jpg)

<!-- Page 75 -->

75
大模型的涌现能力被定义为“在小型模型中不存在，但在大型模型中产生的能力”。
显著特点：当规模达到一定水平时，性能显著提高，超出随机水平。
n 上下文学习（in-context learning，ICL）能力
n 指令遵循（instruction-following，IF）能力
n 逐步推理，即思维链 (Chain of Thought，CoT)能力
大模型出现的三种典型涌现能力：
大模型的涌现能力

![page 75](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-075.jpg)

<!-- Page 76 -->

76
上下文学习（in-context learning，ICL）能力
ICT能力是由GPT-3正式引入：假设已经为大模型提供了一个自然语言指令和几个任务演示，
它可以通过完成输入文本的单词序列的方式来为测试实例生成预期的输出，无需额外训练。
在测试阶段，通过上
下文的类比进行学习
•
在GPT系列模型中，1750亿的GPT-3模型
在一般情况下表现出ICL能力，但15亿的
GPT-2没有。
•
与具体下游任务相关，130亿的GPT-3在简
单算术任务上展现ICL能力，但1750亿参
数的GPT-3在波斯语QA上无法很好工作。
大模型的涌现能力

![page 76](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-076.jpg)

<!-- Page 77 -->

77
指令遵循（instruction-following，IF）能力
通过使用自然语言描述的混合多任务数据集进行微调（指令微调），大模型能在未见过的以指令形式描
述的任务上表现出色，即在没有显式示例的情况下遵循新的任务指令，因此具有更好的泛化能力。
大模型的涌现能力

![page 77](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-077.jpg)

<!-- Page 78 -->

78
思维链（Chain-of-Thought，CoT）能力
思维链是复杂推理中一系列中间推理过程。
使用思维链提示策略，大模型可以通过利用中间推理步骤的提示机制来解决这类任务。
大模型的涌现能力

![page 78](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-078.jpg)

<!-- Page 79 -->

79
大模型进化到当前的状态（通用且有能力的学习者）离不开以下这些关键技术的加持：
n 扩展
      更大的模型、数据规模和训练计算能提升模型能力，利用扩展法则来更高效地分配计算资源。
      e.g. Chinchilla通过在相同的计算预算下增加数据规模，优于具有更大规模的Gopher模型。
n 训练
      分布式算法，联合使用各种并行策略，优化技巧。
      e.g. DeepSpeed、Megatron-LM等优化框架促进并行算法的实现和部署。
n 能力引导
     设计合适的任务指令或具体的ICL策略可以激发大模型的能力。
     e.g. 通过包含中间推理步骤，CoT提示已被证明能解决复杂的推理任务。
大模型的关键技术

![page 79](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-079.jpg)

<!-- Page 80 -->

80
n 对齐微调
      由于大模型在大规模无标注任务上预训练，它可能会生成有毒、有偏见甚至有害的内容。因此设
计一种能对齐人类期望（高质量、无害回答）的微调方法非常必要。
      e.g. InstructGPT/ChatGPT利用基于人类反馈的强化学习技术，产生高质量的“文明”回答。
n 工具辅助
      例如大语言模型是基于海量纯文本语料库进行预训练的，因此在不适合文本表示的任务上表现不
佳。同时，也存在不能获取最新信息的问题。 因此可以借助外部插件来扩展大模型的能力范围。
      e.g. 利用计算器进行准确计算，利用搜索引擎检索未知信息。
大模型进化到当前的状态（通用且有能力的学习者）离不开以下这些关键技术的加持：
大模型的关键技术

![page 80](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-080.jpg)

<!-- Page 81 -->

81
第1步
有监督微调
第2步
训练奖励模型
第3步
根据奖励模型进行强化学习
第0步
预训练
大模型训练的通用过程

![page 81](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-081.jpg)

<!-- Page 82 -->

82
第0步：预训练
大模型
成语接龙
“山雨欲来风满____”
楼
屋
地
大模型
完形填空
“山雨欲____风满楼”
来
到
望
自
回
归
语
言
模
型
掩
码
语
言
模
型
大模型训练的通用过程

![page 82](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-082.jpg)

<!-- Page 83 -->

83
第1步：有监督微调（SFT）——人类引导方向
大模型
“山雨欲来风满楼
出自哪首诗？”
“你能告诉我吗”
“《咸阳城东楼》”
“这是一个好问题”
大模型训练的通用过程

![page 83](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-083.jpg)

<!-- Page 84 -->

84
指令微调（Instruction Tuning）
参数微调
提示学习
指令微调
大模型训练的通用过程

![page 84](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-084.jpg)

<!-- Page 85 -->

85
指令微调（Instruction Tuning）
请把这句话翻译成英语“这个电影是真的不错” : this movie is very nice
“这个电影不错”的情感极性是什么？正向、负向还是中立？这句话的情感极性是正向
《流浪地球2》的导演是谁？郭帆
……
预训练大模型
多任务数据集
人工构建
多任务指令数据集
大模型训练的通用过程

![page 85](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-085.jpg)

<!-- Page 86 -->

86
第1步：有监督微调（SFT）——人类引导方向
大模型
“山雨欲来风满楼
出自哪首诗？”
“你能告诉我吗”
“《咸阳城东楼》”
“这是一个好问题”
大模型的通用训练过程

![page 86](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-086.jpg)

<!-- Page 87 -->

87
第2步：训练奖励模型
——为大模型请一个好老师
大模型训练的通用过程

![page 87](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-087.jpg)

<!-- Page 88 -->

88
第3步：根据奖励模型进行强化学习
—— AI 指导 AI，优化预训练模型
大模型
奖励模型
“山雨欲来风满
楼出自哪首诗？”
“这是个好问题”
低分
有则改之
大模型
奖励模型
“山雨欲来风满
楼出自哪首诗？”
“《咸阳城东楼》”
高分
无则加勉
大模型训练的通用过程

![page 88](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-088.jpg)

<!-- Page 89 -->

89
3H问题
Helpful
有用性
Honest
诚实性
Harmless
无害性
•
高效地解决用户的问题
•
具备合适的敏感度、洞察力和审慎度
•
但准确定义和衡量用户意图很困难
•
提供准确的内容，不会捏造信息
•
适时传达不确定性，避免信息误传
•
不得生成冒犯性或歧视性内容
•
识别意图，拒绝回答恶意问题
对齐调优的重要性

![page 89](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-089.jpg)

<!-- Page 90 -->

90
n 第0步：预训练基础大模型
利用大量文本数据和代码数据，采用自回归语言模型或掩码语言模型预训练基础大模型
n 第1步：有监督微调
收集真实的指令，并人工书写答案，进行指令微调
n 第2步：训练奖励模型
利用模型采样多个样本，利用人工进行排序，训练奖励模型
n 第3步：强化学习优化原模型
根据奖励模型，利用强化学习优化模型参数
大模型训练的通用过程

![page 90](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-090.jpg)

<!-- Page 91 -->

CONTENT
目录
 7.1  概述
      7.2  生成式对抗网络
      7.3  Transformer模型
      7.4  视觉与扩散模型
      7.5  大语言模型
      7.6  AI智能体

![page 91](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-091.jpg)

<!-- Page 92 -->

92
单智能体
Agent是一个具有自适应性和
智能性的软件实体，能代表用
户或其它程序，以主动服务的
方式完成一项工作。

![page 92](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-092.jpg)

<!-- Page 93 -->

93
多智能体
多Agent系统是一个松散耦合的Agent网络，这些Agent通过
交互、协作进行问题求解（所解问题一般是单个Agent能力
或知识所不及的）。其中的每一个Agent都是自主的，它们
可以由不同的设计方法和语言开发而成的，因而可能是完全
异质的。
•
每个Agent拥有解决问题的不完全的信息或能力；
•
没有系统全局控制；
•
数据是分散的；
•
计算是异步的。

![page 93](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-093.jpg)

<!-- Page 94 -->

94
自主性（Autonomy）
自主性是指一个Agent在没有人类或其他人
直接干预的情况下运行，并对其行动和内部
状态拥有一定程度的控制。
-类似人类对话
-动态自适应
-创造力展示
自主性体现方面
Agent 技术背景

![page 94](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-094.jpg)

<!-- Page 95 -->

95
反应性（Reactivity）
Agent的反应能力是指它对环境中的即时变化和刺激做出快速反应的能力。这意味着Agent可以感
知周围环境的变化，并迅速采取适当的行动。
Agent 技术背景

![page 95](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-095.jpg)

<!-- Page 96 -->

96
主动性（Pro-activeness）
积极主动意味着Agent不仅对
环境变化做出反应，更能够自
发地采取目标导向的行动。这
一特性凸显了Agent在行动过
程中进行推理、策划和主动出
击的能力，以达成特定目标或
适应不断变化的环境
Agent 技术背景

![page 96](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-096.jpg)

<!-- Page 97 -->

97
社会能力（Social Ability）
一个Agent能够借助特定的Agent交流语言，与其他Agent（包括人类）进行有效沟通和协作的能力。
Agent 技术模型架构

![page 97](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-097.jpg)

<!-- Page 98 -->

98
Agent技术模型架构
感知模块
规划决策模块
行动模块
没吃过
Agent 技术模型架构

![page 98](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-098.jpg)

<!-- Page 99 -->

99
Agent技术模型架构
Agent
环境
状态、记忆、LLM
规划决策
感知
行动
工具
反馈
Agent 技术模型架构

![page 99](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-099.jpg)

<!-- Page 100 -->

100
Agent技术模型架构
Agent
记忆
工具
规划决策
行动
短期记忆
长期记忆
感知
Agent 技术模型架构

![page 100](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-100.jpg)

<!-- Page 101 -->

101
记忆模块
记忆
感知记忆
短期记忆
长期记忆
视觉记忆
听觉记忆
触觉记忆
显示记忆
隐士记忆
情景记忆（事件经历）
语义记忆（事实概念）
Agent 技术模型架构

![page 101](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-101.jpg)

<!-- Page 102 -->

102
感知记忆
Agent 技术模型架构

![page 102](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-102.jpg)

<!-- Page 103 -->

103
规划决策模块
input
output
a) IO
input
output
b) 思维链
. . .
input
output
c) 自洽性思维链
. . .
. . .
. . .
input
output
d) 思维树
. . .
thought
Agent 技术模型架构

![page 103](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-103.jpg)

<!-- Page 104 -->

104
Agent技术模型架构
Agent
记忆
工具
规划决策
行动
短期记忆
长期记忆
感知
反思
自我批评
思维链
子目标分解
日历
计算器
代码解释器
搜索
Agent 技术模型架构

![page 104](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-104.jpg)

<!-- Page 105 -->

105
工具和行动模块
Agent
行动
文本
工具
具身行动
Agent 技术模型架构

![page 105](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-105.jpg)

<!-- Page 106 -->

106
Agent技术模型架构
Agent 技术模型架构

![page 106](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-106.jpg)

<!-- Page 107 -->

107
Agent技术使用案例
       Hugging Face
                Hugging GPT
1.任务规划
2.模型选择
facebook
resnet-101
3.任务执行
nlpconnet
vit-gpt2-image
4.响应生成
Agent 技术模型架构

![page 107](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-107.jpg)

<!-- Page 108 -->

108
应用领域
购物体验
语音助手
需求预测
内容生成
智能客服
Agent 应用场景

![page 108](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-108.jpg)

<!-- Page 109 -->

109
Agent 面临的挑战
提高推理能力：当前的Agent系统在处理复杂逻辑或上下文依赖任务时，推理能力有限。
Agent
Agent 挑战与未来发展方向

![page 109](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-109.jpg)

<!-- Page 110 -->

110
Agent 面临的挑战
处理多模态输入：Agent需
处理来自不同来源（如文本、
图像、音频）的信息，但当
前系统在信息融合、特征提
取等方面面临挑战。
多模态输入
·  ·  ·
Agent 挑战与未来发展方向

![page 110](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-110.jpg)

<!-- Page 111 -->

111
Agent 面临的挑战
Agent需具备记忆和学习能力，但现有系统在长期记忆存储、复杂数据学习方面不足。
Agent 挑战与未来发展方向

![page 111](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-111.jpg)

<!-- Page 112 -->

112
Agent 未来发展方向
-中央执行机构：Agent系统的核心，负责协调各模块，确保高效执行任务。
-多模态输入：Agent能够处理来自不同来源的信息（如文本、图像、音频），以全面感知环境。
-时间感知：Agent能够理解和处理与时间相关的信息，以便做出准确决策。
-运动控制：Agent在物理环境中移动和执行任务的能力。
-世界模型的构建：Agent通过学习和经验积累，构建关于环境的内部模型，以预测未来状态。
Agent 挑战与未来发展方向

![page 112](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-112.jpg)

<!-- Page 113 -->

113
总结
概述与算法模型
•
生成式人工智能可以生成各种类型文本、图像、视频等内容。
•
生成式人工智能包括基于规则、基于深度神经网络生成，并
与特异性场景深入融合。
•
对抗生成网络是一种非监督深度学习网络。
•
Transformer采用注意力机制实现了长距离依赖关系，实现并
行计算，提升效率。

![page 113](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-113.jpg)

<!-- Page 114 -->

114
总结
视觉与大语言模型
•
视觉处理包括图像采集、图像预处理、特征工程、模型训练
和评价模型。
•
视觉大模型典型代表是扩散模型
•
自然语言处理流程包括：获取语料、语料预处理、特征工程、
模型训练和评价模型。
•
常见大模型包括：大语言模型、视觉模型、多模态模型和科
学计算大模型。

![page 114](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-114.jpg)

<!-- Page 115 -->

115
总结
AI智能体
•
Agent是一个具有自适应性和智能性的软件实体，能
代表用户或其它程序，以主动服务的方式完成一项工
作。
•
智能体具有自主性、反应性、主动性和社会性等特性。
•
智能体模型包括感知模块、规划决策模块和行动模块。

![page 115](/assets/review/ai-courseware/ai-ch7-genai/extracted/image-115.jpg)
