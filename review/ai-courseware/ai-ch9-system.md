---
layout: note
title: "第 9 章 · 人工智能系统与应用"
permalink: "/artificial-intelligence-review/ai-courseware/ai-ch9-system/"
description: "人工智能系统与社会应用"
source_note: "人工智能与计算科学 A 课程课件（第9章 人工智能系统与应用.pdf）；本站按原页转换为图文版，内容未改动。"
review_group: "课程课件"
generated_by: convert_ai_courseware.py
home_link: false
---
> **来源标注**：人工智能与计算科学 A 课程课件（第9章 人工智能系统与应用.pdf），按原页转换为图文版；请与教材和课堂讲授核对。

<!-- Page 1 -->

《人工智能与计算科学》
人工智能系统与应用
主讲教师：

![page 1](/assets/review/ai-courseware/ai-ch9-system/extracted/image-001.jpg)

<!-- Page 2 -->

CONTENT
目录
      8.1  自动驾驶系统
8.2  机器博弈系统
     8.3  垂类大模型
     8.4  人工智能与社会

![page 2](/assets/review/ai-courseware/ai-ch9-system/extracted/image-002.jpg)

<!-- Page 3 -->

3
3
什么是自动驾驶

![page 3](/assets/review/ai-courseware/ai-ch9-system/extracted/image-003.jpg)

<!-- Page 4 -->

4
什么是自动驾驶

![page 4](/assets/review/ai-courseware/ai-ch9-system/extracted/image-004.jpg)

<!-- Page 5 -->

5
为什么需要自动驾驶
1. 降低车辆事故的发生
2. 保证老年人以及残疾人的出行便利
3. 减少环境污染
4. 公共交通的新方式

![page 5](/assets/review/ai-courseware/ai-ch9-system/extracted/image-005.jpg)

<!-- Page 6 -->

6
6
自动驾驶发展史

![page 6](/assets/review/ai-courseware/ai-ch9-system/extracted/image-006.jpg)

<!-- Page 7 -->

7
自动驾驶发展史
自动驾驶汽车的历史可以追溯到1986年
恩斯特迪克曼斯与戴姆勒公司合作，为一辆梅赛德斯-奔驰配备了摄像
头，并在没有交通堵塞的标志性街道上展示了第一辆自动驾驶汽车。
1995年 欧洲项目欧瑞卡普罗米修斯，驾驶在真实的路面上从德国慕尼
黑到丹麦欧登塞，速度高达175公里/小时，人类仅干预5%的距离
1995年 CMU Navlab项目实现了手动纵向控制的98.2%的自主性

![page 7](/assets/review/ai-courseware/ai-ch9-system/extracted/image-007.jpg)

<!-- Page 8 -->

8
自动驾驶发展史
百度 谷歌

![page 8](/assets/review/ai-courseware/ai-ch9-system/extracted/image-008.jpg)

<!-- Page 9 -->

9
特斯拉
自动驾驶发展史

![page 9](/assets/review/ai-courseware/ai-ch9-system/extracted/image-009.jpg)

<!-- Page 10 -->

10
自动驾驶企业
自动驾驶发展史

![page 10](/assets/review/ai-courseware/ai-ch9-system/extracted/image-010.jpg)

<!-- Page 11 -->

11
如何实现自动驾驶

![page 11](/assets/review/ai-courseware/ai-ch9-system/extracted/image-011.jpg)

<!-- Page 12 -->

12
感知
如何实现自动驾驶

![page 12](/assets/review/ai-courseware/ai-ch9-system/extracted/image-012.jpg)

<!-- Page 13 -->

13
• 场景理解
• 3D深度感知和导航
• 车辆定位
如何实现自动驾驶
决策

![page 13](/assets/review/ai-courseware/ai-ch9-system/extracted/image-013.jpg)

<!-- Page 14 -->

14
如何实现自动驾驶
决策

![page 14](/assets/review/ai-courseware/ai-ch9-system/extracted/image-014.jpg)

<!-- Page 15 -->

15
如何实现自动驾驶
执行

![page 15](/assets/review/ai-courseware/ai-ch9-system/extracted/image-015.jpg)

<!-- Page 16 -->

16
3D 城市建图

如何实现自动驾驶 – 经典任务

![page 16](/assets/review/ai-courseware/ai-ch9-system/extracted/image-016.jpg)

<!-- Page 17 -->

17

Scene Understanding
场景理解
1
7
如何实现自动驾驶

![page 17](/assets/review/ai-courseware/ai-ch9-system/extracted/image-017.jpg)

<!-- Page 18 -->

18

Scene Understanding
场景理解
1
8
如何实现自动驾驶

![page 18](/assets/review/ai-courseware/ai-ch9-system/extracted/image-018.jpg)

<!-- Page 19 -->

19
如何实现自动驾驶
在自动驾驶系统中，适当的距离对于确保汽车的安全驾驶非常重要，因
此需要从图像中进行深度估计。深度估计的目标是获得到物体的距离，
并最终获得深度图，该深度图为一系列任务（如3D重建、SLAM和决
策）提供深度信息，目前市场上主流的距离测量方法是单目、立体和基
于RGBD相机的。

Depth Estimation（深度估计）

![page 19](/assets/review/ai-courseware/ai-ch9-system/extracted/image-019.jpg)

<!-- Page 20 -->

20
20
如何实现自动驾驶

![page 20](/assets/review/ai-courseware/ai-ch9-system/extracted/image-020.jpg)

<!-- Page 21 -->

21
如何实现自动驾驶

![page 21](/assets/review/ai-courseware/ai-ch9-system/extracted/image-021.jpg)

<!-- Page 22 -->

22
Sensors setup
如何实现自动驾驶

![page 22](/assets/review/ai-courseware/ai-ch9-system/extracted/image-022.jpg)

<!-- Page 23 -->

23
如何实现自动驾驶

![page 23](/assets/review/ai-courseware/ai-ch9-system/extracted/image-023.jpg)

<!-- Page 24 -->

24
KITTI dataset data collection
如何实现自动驾驶
光流图
深度图
轨迹
分割边界框

![page 24](/assets/review/ai-courseware/ai-ch9-system/extracted/image-024.jpg)

<!-- Page 25 -->

25
Object annotation
如何实现自动驾驶

![page 25](/assets/review/ai-courseware/ai-ch9-system/extracted/image-025.jpg)

<!-- Page 26 -->

26
Object detection and tracking
如何实现自动驾驶

![page 26](/assets/review/ai-courseware/ai-ch9-system/extracted/image-026.jpg)

<!-- Page 27 -->

27
3D cars detection
如何实现自动驾驶

![page 27](/assets/review/ai-courseware/ai-ch9-system/extracted/image-027.jpg)

<!-- Page 28 -->

28
28
如何实现自动驾驶

![page 28](/assets/review/ai-courseware/ai-ch9-system/extracted/image-028.jpg)

<!-- Page 29 -->

29
29
如何实现自动驾驶

![page 29](/assets/review/ai-courseware/ai-ch9-system/extracted/image-029.jpg)

<!-- Page 30 -->

30
30
如何实现自动驾驶

![page 30](/assets/review/ai-courseware/ai-ch9-system/extracted/image-030.jpg)

<!-- Page 31 -->

31
31
展望

![page 31](/assets/review/ai-courseware/ai-ch9-system/extracted/image-031.jpg)

<!-- Page 32 -->

CONTENT
目录
      8.1  自动驾驶系统
8.2  机器博弈系统
     8.3  垂类大模型
     8.4  人工智能与社会

![page 32](/assets/review/ai-courseware/ai-ch9-system/extracted/image-032.jpg)

<!-- Page 33 -->

33
机器博弈的定义
   数学中的博弈论，是经济学的一个分支，把多Agent环境看成是博弈，其中
每个Agent都会受到其他Agent的“显著”影响，不论这些Agent间是合作的
还是竞争的。
   人工智能中的“博弈”通常专指博弈论专家们
称为有完整信息的、确定性的、轮流行动的、两
个游戏者的零和游戏（如国际象棋）。术语中，
这是指在确定的、完全可观察的环境中两个
Agent必须轮流行动，在游戏结束时效用值总是
相等并且符号相反。例如下国际象棋，一个棋手
赢了，则对手一定是输了。

![page 33](/assets/review/ai-courseware/ai-ch9-system/extracted/image-033.jpg)

<!-- Page 34 -->

34
国际象棋
1997年5月11日，IBM公司再次邀请加里•卡斯帕罗夫到美国纽约曼哈顿进行第二次
人机大战，同样是6盘棋制比赛。最终卡斯帕罗夫1胜2负3平，以2.5比3.5的总比分输
给“更深的蓝”。
这是计算机首次在正常时间内击败世界排名第
一的选手，标志着计算机在与人类的国际象棋对弈
史进入了新的时代。

![page 34](/assets/review/ai-courseware/ai-ch9-system/extracted/image-034.jpg)

<!-- Page 35 -->

35
”深蓝”计算机
      第一次对决落败之后，IBM对“深蓝”计算机进行了升级，97型深蓝取名“更深的蓝”（Deeper Blue）。
     团队还丰富了象棋加速芯片中的象棋知识，使它能够识别不同的棋局，并从
众多可能性中找出最佳行棋方案。“更深的蓝”每秒可检索1亿到2亿个棋局，
系统能够搜寻和估算出当前局面往后的12步行棋方案，最多可达20步，而人类
棋手的极限是10步。
     即使按照一盘棋平均走80步，每步棋可能的落子位置为35个计算，其
状态复杂度和博弈树复杂度也远非超级计算机所能穷举，为了在合理的时
间内完成走棋任务，必须要进行剪枝搜索。

“更深的蓝”（Deeper Blue）运算速度为每秒2亿步棋，计算能力为每
秒113.8亿次浮点运算，是1996年版本的2倍，其运算能力在当时的全球
超级计算机中也能排在第259位。

![page 35](/assets/review/ai-courseware/ai-ch9-system/extracted/image-035.jpg)

<!-- Page 36 -->

36
机器博弈史的里程碑事件
2016年谷歌公司AlphaGo战胜了围棋世界冠军李世石，2017年初
AlphaGo升级版Master横扫全球60位顶尖高手，这是基于深度学习
的人工智能系统的胜利。

![page 36](/assets/review/ai-courseware/ai-ch9-system/extracted/image-036.jpg)

<!-- Page 37 -->

37
围棋
围棋与国际象棋的主要区别：
Ø 围棋的状态空间复杂度极高，其复杂度差别形象地描
述出来，大概相当于太阳系直径和原子核直径的差别。
Ø 围棋做局势评估极难。国际象棋通过评估双方子力和
棋子位置来评估局势，围棋要衡量地与势及棋子间的
关系、转换的可能性等。
Ø 围棋要求棋手自建目标，而象棋的目标就是杀王。
以上特点决定了，国际象棋的走子策略可以用博弈树来构建并且比
较容易剪枝，所以遍历式运算就能解决其中的很多问题，而对围棋
则行不通。

![page 37](/assets/review/ai-courseware/ai-ch9-system/extracted/image-037.jpg)

<!-- Page 38 -->

38
AlphaGo
   2016年3月AlphaGo与
李世石进行围棋人机大战，
以4比1的总比分获胜；
  2016年末2017年初，它
以Master为帐号与中日韩
数十位围棋高手快棋对决，
连续60局全胜。
   2017年5月在中国乌镇
围棋峰会上，它与柯洁对
战，以3比0的总比分获胜。
     围棋界公认AlphaGo的棋力已经超过人类职业围棋顶尖水平，其最新版本自我估分在4500分
左右，实力水平大约在13段左右，人类选手中已然无敌。
AlphaGo大战李世石
Master大战聂卫平
AlphaGo大战柯洁

![page 38](/assets/review/ai-courseware/ai-ch9-system/extracted/image-038.jpg)

<!-- Page 39 -->

39
AlphaGo系统简介
• 该系统通过对16万局人类高手棋谱中的3000万手盘面进行监
督学习和强化学习；
监督、强化学习
• 使用策略网络和估值网络实现落子决策和局势评估；
策略、价值网络
• 通过与蒙特卡洛树搜索算法结合，极大地改善了搜索决策的质
量；
蒙特卡洛算法
• 提出异步分布式并行算法，使其可运行于CPU/GPU集群上。
   异步分布并行算法
系统

![page 39](/assets/review/ai-courseware/ai-ch9-system/extracted/image-039.jpg)

<!-- Page 40 -->

40
AlphaGo Zero青出于蓝

学习策略
整合策略、
价值网络
舍弃快速
走子网络
引入
残差结构
2.舍弃快速走子网络，不再进行
随机模拟，而是完全使用神经
网络得到的结果替换随机模拟，
从而在提升学习速率的同时，
增强神经网络估值的准确性。
1.AlphaGo Zero将策略网络和价
值网络整合在一起，使用纯粹的
深度强化学习方法进行端到端的
自我对弈学习，神经网络的权值
完全从随机初始化开始，使用强
化学习进行自我博弈和提升。
3.AlphaGo Zero神经网络中还
引入了残差结构，可使用更深
的神经网络进行特征表征提取，
从而能在更加复杂的棋盘局面
中进行学习。

![page 40](/assets/review/ai-courseware/ai-ch9-system/extracted/image-040.jpg)

<!-- Page 41 -->

41
成功秘诀：强化学习
目标：从一个已经标记的训
练集中进行学习。
机器学习
有监督学习
Supervised    Learning
无监督学习
Unsupervised  Learning
强化学习
Reinforcement Learning
目标：从一堆未标记样本中
发现隐藏的结构。
目标：在当前行动和未来状态中获得最
大回报。在边获得样例边学习的过程中，
不断迭代“在当前模型的情况下，如何
选择下一步的行动才对完善当前的模型
最有利”的过程直到模型收敛。

![page 41](/assets/review/ai-courseware/ai-ch9-system/extracted/image-041.jpg)

<!-- Page 42 -->

CONTENT
目录
      8.1  自动驾驶系统
8.2  机器博弈系统
     8.3  垂类大模型
     8.4  人工智能与社会

![page 42](/assets/review/ai-courseware/ai-ch9-system/extracted/image-042.jpg)

<!-- Page 43 -->

43
弱人工智能
弱人工智能是指那些只能执行特定任务或提供有限服务的人工智能系统。例如，能够回答
特定问题的聊天机器人或能够识别特定物体的图像识别系统。
人工智能的分类
强人工智能
强人工智能是指那些可以执行复杂任务、理解抽象概念并做出合理决策的人工智能系统。
例如，能够理解自然语言文本的情感分析系统或能够制定决策的自动化生产线。
专用人工智能
专用人工智能是指那些针对特定领域或任务进行优化的专用系统。例如，用于医疗诊断
的深度学习系统或用于金融分析的机器学习算法。

![page 43](/assets/review/ai-courseware/ai-ch9-system/extracted/image-043.jpg)

<!-- Page 44 -->

44
人工智能大模型
人工智能大模型通常指的是具有大量参数的深度学习模型，它们能够处理
和学习复杂的数据模式。
人工智能大模型及其特点
人工智能大模型特点
参数众多、学习能力强、泛化能力强、计算资源需求高、数据需求、可解
释性问题、技术持续进步、应用广泛、多模态能力、伦理和安全等。
人工智能大模型工作原理
主要基于深度学习，这是机器学习的一个子领域，专注于使用类似于人脑
的神经网络结构来处理数据。

![page 44](/assets/review/ai-courseware/ai-ch9-system/extracted/image-044.jpg)

<!-- Page 45 -->

45
Transformer - 由Google Brain团队提出，是自然语言处理（NLP）领
域的一个重要里程碑，特别是在机器翻译和文本生成任务中。
BERT (Bidirectional Encoder Representations from Transformers)
- Google提出的预训练语言表示模型，通过双向训练改善了对上下文的
理解。
GPT (Generative Pre-trained Transformer) - OpenAI开发，是一个生
成式预训练Transformer模型，用于文本生成和语言理解任务。
T5 (Text-to-Text Transfer Transformer) - Google提出，是一个文本到
文本的Transformer模型，可以处理多种NLP任务。
BERT-WoW (BERT Weighted Word) - 改进了BERT模型，通过加权词
嵌入来提高模型性能。
几种著名的AI大模型

![page 45](/assets/review/ai-courseware/ai-ch9-system/extracted/image-045.jpg)

<!-- Page 46 -->

46
RoBERTa (Robustly Optimized BERT Pretraining Approach) -
Facebook AI Research提出，是对BERT模型的优化，通过更大的数据
集和更长的训练时间来提高性能。
ERNIE (Enhanced Representation through kNowledge IntEgration)
- 百度提出，是一个结合了知识图谱的预训练语言模型。
XLNet - 由CMU和Google Brain等机构提出，是一种改进的Transformer
模型，通过排列语言模型（PLM）来提高性能。
Megatron-LM - NVIDIA提出，是一个非常大的语言模型，使用了模型
并行化技术来训练。
ELECTRA (Efficiently Learning an Embedding for Commonsense
Tasks with Transformers) - Google提出，通过替换一些输入词的嵌入
来提高模型的鲁棒性和效率。
几种著名的AI大模型

![page 46](/assets/review/ai-courseware/ai-ch9-system/extracted/image-046.jpg)

<!-- Page 47 -->

47
智谱清言GLM-4：由智谱华章推出，是一个自研的AI大模型，融合海量知
识，适用于商业分析、决策辅助和客户服务等领域 。
阿里巴巴Qwen-Max：阿里巴巴推出的大模型，具有千亿参数，适用于智
能问答、知识检索、文案创作等场景 。
百度文心一言：百度推出的知识增强型对话语言模型，具有千亿级参数量，
在知识问答、创意生成等任务上表现出色 。
讯飞星火认知大模型：由科大讯飞推出，具备文本生成、语言理解、知识
问答等七大核心能力，支持对话、写作、编程等功能 。
华为云盘古：华为诺亚方舟实验室研发的大模型，在中英文理解、多轮对
话、常识推理等方面有优异表现 。
几种著名的中国AI大模型

![page 47](/assets/review/ai-courseware/ai-ch9-system/extracted/image-047.jpg)

<!-- Page 48 -->

48
百川大模型：由百川智能发布，包括Baichuan-7B、Baichuan-13B两款开
源可免费商用的中文大模型，在多个权威评测榜单中名列前茅 。
腾讯混元：腾讯AI Lab自研的大规模预训练生成语言模型，擅长开放域聊
天、内容创作、知识问答等 。
商汤商量SenseChat：商汤科技推出的多模态对话交互平台，利用视觉、
语言等技术，提供沉浸式人机交互体验 。
MiniMax abab6：MiniMax打造的实验性AI伙伴，拥有强大的对话能力和
广泛的知识储备，适合开放性探索和创意激发 。
豆包大模型（云雀）：字节跳动推出的大模型家族，内容创作，知识问答、
文生图等应用场景。
DeepSeek大模型：DeepSeek推出的大模型。
几种著名的中国AI大模型

![page 48](/assets/review/ai-courseware/ai-ch9-system/extracted/image-048.jpg)

<!-- Page 49 -->

49
ChatGPT的定义
ChatGPT是一种基于自然语
言处理的聊天机器人，它能
够通过理解人类语言来回答
问题、提供信息和执行任务。
自然语言处理
ChatGPT是一个经过训
练的机器学习模型，它能
够通过分析数据和学习知
识来回答问题和提供信息。
机器学习
ChatGPT是一个聊天机
器人，它能够与用户进行
互动和交流，回答问题、
提供信息和执行任务。
聊天机器人

![page 49](/assets/review/ai-courseware/ai-ch9-system/extracted/image-049.jpg)

<!-- Page 50 -->

50
开发背景
01
ChatGPT的开发背景是人工智能技术的快速发展和应用。随着人工
智能技术的不断进步，聊天机器人成为了人们关注的焦点之一。
ChatGPT的设计旨在提高语言理解能力，使机器人能够更好地理解
人类语言并回答问题。
ChatGPT的设计还注重多轮对话能力，使机器人能够与用户进行更
深入的互动和交流。
02
03
人工智能技术
语言理解能力
多轮对话能力

![page 50](/assets/review/ai-courseware/ai-ch9-system/extracted/image-050.jpg)

<!-- Page 51 -->

51
ChatGPT可以准确地理解用户输入的语言，包括单词、短语和句子，
以便更好地回答用户的问题。
准确理解
ChatGPT可以根据用户的输入和当前环境，理解用户的意图和需求，
以便更好地回答用户的问题。
上下文理解
ChatGPT可以生成自然、流畅的语言，以便更好地与用户进行交流和
互动。
语言生成
语言理解能力

![page 51](/assets/review/ai-courseware/ai-ch9-system/extracted/image-051.jpg)

<!-- Page 52 -->

52
ChatGPT可以跟踪用户的输入和输出，以
便更好地理解用户的意图和需求。
上下文跟踪
ChatGPT可以管理对话的流程和步骤，以
便更好地与用户进行交流和互动。
对话管理
ChatGPT可以回答用户的问题，并可以提
供相关的信息和建议。
问答能力
多轮对话能力

![page 52](/assets/review/ai-courseware/ai-ch9-system/extracted/image-052.jpg)

<!-- Page 53 -->

53
信息检索能力
知识管理
ChatGPT可以管理相
关的知识和信息，以
便更好地为用户提供
帮助和支持。
内容筛选
ChatGPT可以筛选出
相关的信息，并排除掉
不相关的信息，以便更
好地回答用户的问题。
信息查找
ChatGPT可以通过互联
网或本地数据库查找相
关的信息，以便更好地
回答用户的问题。

![page 53](/assets/review/ai-courseware/ai-ch9-system/extracted/image-053.jpg)

<!-- Page 54 -->

54
01
文本创作
ChatGPT可以创作新的文本内容，包括文章、
诗歌、故事等，以便更好地满足用户的需求。
文本生成能力
02
文本修改
ChatGPT可以修改已存在的文本内容，包括
纠错、改写等，以便更好地满足用户的需求。
03
文本分析
ChatGPT可以对文本内容进行分析和解读，
以便更好地了解文本的含义和意图。

![page 54](/assets/review/ai-courseware/ai-ch9-system/extracted/image-054.jpg)

<!-- Page 55 -->

55
自我学习
ChatGPT可以通过不断的
学习和训练，提高自己的
能力和水平，以便更好地
满足用户的需求。
适应能力
ChatGPT可以适应不同的
环境和需求，包括不同的
操作系统、应用程序等，
以便更好地为用户提供帮
助和支持。
响应式设计
ChatGPT可以根据不同的设备和屏
幕大小进行响应式设计，以便更好
地为用户提供服务。
学习和适应能力

![page 55](/assets/review/ai-courseware/ai-ch9-system/extracted/image-055.jpg)

<!-- Page 56 -->

56
（1）讯飞星火
地址：https://xinghuo.xfyun.cn
（2）百度文心一言
地址：https://yiyan.baidu.com/
（3）腾讯混元
地址：https://hunyuan.tencent.com/bot/chat
（4）360智脑
地址：https://chat.360.com/chat
（5）百川大模型
地址：https://www.baichuan-ai.com/home
（6）豆包大模型
地址：https://www.doubao.com/chat
（7）deepSeek大模型
地址：https://www.deepseek.com
如何使用ChatGPT

![page 56](/assets/review/ai-courseware/ai-ch9-system/extracted/image-056.jpg)

<!-- Page 57 -->

57
01
访问ChatGPT官方网站
在浏览器中输入ChatGPT官方网站地址，如www.chatgpt.com，
即可进入网站。
注册账号
在网站首页，点击“注册”按钮，按照提示填写相关信息，如用户
名、密码、邮箱等，完成注册流程。
登录账号
在网站首页，点击“登录”按钮，输入用户名和密码，即可登录到
ChatGPT平台。
注册和登录
02
03
如何使用ChatGPT

![page 57](/assets/review/ai-courseware/ai-ch9-system/extracted/image-057.jpg)

<!-- Page 58 -->

58
提问和回答
01
02
03
提问
在ChatGPT平台上，你可以向机器人提问，问题
可以涉及多个领域，如科学、技术、文化等。
回答
ChatGPT平台会自动回答你的问题，回答的内容
可能包括知识性的信息、建议性的信息或者批判
性的思考。
互动
你可以与ChatGPT进行多轮对话，提出更多的问
题或者对回答进行深入的探讨。
如何使用ChatGPT

![page 58](/assets/review/ai-courseware/ai-ch9-system/extracted/image-058.jpg)

<!-- Page 59 -->

59
指令
你可以使用特定的指令来控制
ChatGPT的行为，例如“请告
诉我关于...的信息”或者“请
给我提供一些建议”。
格式
你可以使用特定的格式来组
织问题和回答，例如“** 如
何使用ChatGPT”这样的标
题和目录结构。
实践
你可以通过实践来逐渐
掌握ChatGPT的使用技
巧和功能，例如与其他
用户交流、参与讨论等。
02
03
01
高级技巧（如使用特定的指令或格式）
如何使用ChatGPT

![page 59](/assets/review/ai-courseware/ai-ch9-system/extracted/image-059.jpg)

<!-- Page 60 -->

60
ChatGPT采取了一系列安全措施来保护用户
的安全，包括隐私保护、防火墙等。
安全保护
ChatGPT尊重用户的隐私权，不会将用户的
个人信息泄露给他人或用于不当用途。
隐私保护
在使用ChatGPT进行信息检索时，用户需注意
不要泄露个人信息和密码等隐私信息。
信息检索
安全性和隐私问题
如何使用ChatGPT

![page 60](/assets/review/ai-courseware/ai-ch9-system/extracted/image-060.jpg)

<!-- Page 61 -->

61
垂类大模型
定义：基于通用大模型，注入行业知识，面向特定领域优化的AI系统。

![page 61](/assets/review/ai-courseware/ai-ch9-system/extracted/image-061.jpg)

<!-- Page 62 -->

62
AI编程
开发效率提升30-50%（McKinsey 2024研究）
“当AI能写代码，程序员的不可替代性是什么？”

![page 62](/assets/review/ai-courseware/ai-ch9-system/extracted/image-062.jpg)

<!-- Page 63 -->

63
AI编程

![page 63](/assets/review/ai-courseware/ai-ch9-system/extracted/image-063.jpg)

<!-- Page 64 -->

64
AI编程
•训练数据时效性（无法学习未发布新技术）
•上下文窗口限制（丢失全局架构）
•算法黑箱导致的调试困境
不足

![page 64](/assets/review/ai-courseware/ai-ch9-system/extracted/image-064.jpg)

<!-- Page 65 -->

65
01
需求描述（如开发一个加密工具）
分析功能、性能（文件大小、内存等）等参数
AI辅助实现（GitHub Copilot交互）
生成基础框架、AI生成代码
AI辅助调试（DeepSeek/Claude检测问题）
通过测试代码发现问题，提问修复进行修复。
02
03
如何使用AI编程
AI安全审计（Bandit/Semgrep集成）
安全漏洞检测
最终优化版本
04
05

![page 65](/assets/review/ai-courseware/ai-ch9-system/extracted/image-065.jpg)

<!-- Page 66 -->

CONTENT
目录
      8.1  自动驾驶系统
8.2  机器博弈系统
     8.3  垂类大模型
     8.4  人工智能与社会

![page 66](/assets/review/ai-courseware/ai-ch9-system/extracted/image-066.jpg)

<!-- Page 67 -->

67
伦理困境：当机器做“决定”
01
责任归属
自动驾驶事故的责任归属问题复杂，涉及制造商、软件开发者和使用者；算法错误决策的
责任难以明确，如医疗诊断系统误诊，难以确定责任主体，导致“责任鸿沟”。
透明度与可解释性
AI的“黑箱”问题使其决策逻辑难以理解，影响用户对系统的信任和问责。例如，复杂的人
工神经网络模型难以解释其决策过程，给监管和应用带来挑战。
偏见与歧视
训练数据偏差会导致算法歧视，如招聘系统可能因数据偏差而对某些群体产生不公平待遇；
贷款审批算法可能因种族、性别等因素拒绝合理申请；司法风险评估系统可能因数据不准
确而影响司法公正。
02
03
公平性
确保AI决策对所有人公平是一个挑战，算法公平性的定义尚不明确，实现公平性需要考虑
数据质量、模型设计和应用场景等多方面因素。
04

![page 67](/assets/review/ai-courseware/ai-ch9-system/extracted/image-067.jpg)

<!-- Page 68 -->

68
人工智能伦理风险
侵权性风险
歧视性风险
社会性风险
责任性风险
失控性风险
具体含义
对个人权益的直接侵犯
对特定群体产生不公正
的价值判断或决策结果
误用、滥用技术或技术
局限，而对公共社会秩
序造成负面影响
造成负面影响后的责任
界定难题
人工智能行为及影响超
出人类预设、理解和可
控范围
主要类型
侵犯个人信息权
侵害个人生命健康权
侵犯知识产权
对特定群体产生歧视性
决策结果
生成内容出现歧视性表
达
生成不良信息助长错误
价值观
技术漏洞导致生成虚假、
错误信息
人为滥用技术导致财产
损失、精神损害
“主体” 身份认同危机
责任界定困难
利益与责任分配不公
人类主体能力退化和自
主意识弱化
人类丧失对人工智能的
控制能力
生成机制（技术 + 规制）
海量数据需求与过度收
集
算法 “黑箱” 与透明
度缺失
技术漏洞与安全缺陷
“合理适用”“知情同
意” 机制难执行
缺乏有效的版权审查和
授权机制
训练数据包含隐性偏见
内容
模型内部运作机制难以
理解和解释
内容语料标准模糊
生成内容的审核、监测
和控制机制不够完善
训练数据含有不良内容
模型存在技术漏洞被外
部输入干扰信息
平台内容审核与处理机
制不完善
缺乏对失业等社会性风
险的有效应对方案
技术和模型的决策过程
难以被人类理解和预测
人工智能应用过程中各
方责任关系复杂
数据资本垄断化、算法
权力黑箱化
人类产生 “认知卸
载”“算法迷信”
自主学习机制等导致人
类无法预测其行为
伦理审查形式化，如缺
乏对 “主体性” 危机
的关注
人工智能伦理风险是指：在人工智能技术的开发、部署和应用过程中，因技术特性、使用方式或管理缺陷等
而引发的侵犯个人权益、冲击社会秩序、违背人类价值观的伦理风险，具体可从五个维度来分析。

![page 68](/assets/review/ai-courseware/ai-ch9-system/extracted/image-068.jpg)

<!-- Page 69 -->

69
人工智能安全风险
01
系统故障与意外行为
复杂的AI系统存在不可预测性风险，如
软件漏洞可能导致系统崩溃或异常行为，
影响系统的稳定性和可靠性。
长期风险
超级智能（AGI/ASI）的安全对齐问题至关重要，
确保AI的目标与人类利益一致是避免潜在灾难
的关键，如防止AI超越人类控制并做出有害决
策。
对抗性攻击
恶意输入可能欺骗AI系统，如在自动驾驶
系统中，通过篡改交通标志图像误导车辆
行驶方向；在人脸识别系统中，通过伪造
图像实现非法登录，带来安全隐患。
恶意使用
深度伪造技术可用于制造虚假信息、诽谤和诈
骗，对社会信任和安全造成威胁；自动化网络
攻击和自主武器系统（LAWS）的出现引发了伦
理和安全担忧，如自主武器可能在没有人类干
预的情况下造成人员伤亡。
02
03
04

![page 69](/assets/review/ai-courseware/ai-ch9-system/extracted/image-069.jpg)

<!-- Page 70 -->

70
安全防护措施
技术防护手段
○加密技术升级：采用量子加密技术强化数据传输与
存储安全，利用量子不可克隆特性，抵御量子计算
时代潜在的密码破解威胁，为数据打造 “量子级防
护盾”；对敏感数据实施多层级加密。
○对抗训练深化：引入元对抗训练框架，让模型在多
场景、多扰动类型下接受训练，增强对抗样本的鲁
棒性；构建动态对抗样本库，实时追踪新型攻击手
段，持续迭代更新训练数据，使模型具备主动识别
和抵御未知对抗攻击的能力 。
○数据清洗与溯源：开发基于区块链的数据溯源与清
洗系统，利用区块链的不可篡改特性，记录数据全
生命周期（采集、标注、使用），精准定位被投毒
数据节点；结合联邦学习清洗技术，在不共享原始
数据的前提下，跨多方协同识别并清除异常数据，
保障训练数据纯净度 。
安全管理策略
○全流程监管体系：建立 AI 系统开发生命周期安全管理平
台，对需求分析、设计、编码、测试、部署、运维各阶段，
嵌入安全检测节点；采用零信任架构，对系统访问实施
“持续验证、最小授权”，打破传统网络边界信任假设，
防范内部渗透与外部攻击 。
○智能安全评估与响应：部署 AI 驱动的安全评估系统，利
用机器学习算法实时监测系统运行状态，构建安全风险画
像，对潜在漏洞（如模型后门、数据泄露风险 ）进行预
测性分析；建立自动化应急响应机制，当检测到安全事件
时，可自动触发隔离、修复、溯源流程，缩短安全事件处
置时间 。
○人员安全能力建设：开展沉浸式安全培训，通过模拟 AI
系统攻击演练（如对抗样本注入、模型投毒攻击场景 ），
提升员工实战防御能力；设置安全激励机制，鼓励员工参
与安全漏洞挖掘、伦理合规审查，将安全绩效与个人考核
深度绑定，从意识和行动层面筑牢人为失误防线 。

![page 70](/assets/review/ai-courseware/ai-ch9-system/extracted/image-070.jpg)

<!-- Page 71 -->

71
隐私保护的严峻挑战
AI依赖海量数据进行训
练和运行，导致大量个
人数据被收集，如互联
网公司通过各种应用收
集用户的行为数据用于
模型训练，增加了隐私
泄露的风险。
数据饥渴
人脸识别技术、行为分
析系统和无处不在的传
感器使个人处于被监控
状态，如城市中的监控
摄像头和智能设备收集
的数据可能被滥用，侵
犯个人隐私。
监控社会
大规模数据集中存在高
风险，一旦发生数据泄
露，可能导致个人隐私
信息被非法获取和滥用，
如金融机构的数据泄露
可能使用户面临金融诈
骗的风险。
数据泄露与滥用

![page 71](/assets/review/ai-courseware/ai-ch9-system/extracted/image-071.jpg)

<!-- Page 72 -->

72
隐私保护技术
01
l 同态加密技术
同态加密技术允许在加密
数据上直接进行计算，得
到的结果解密后与在原始
数据上计算的结果相同。
这使得数据在处理过程中
始终保持加密状态，有效
保护了数据隐私。
l 零知识证明技术
零知识证明技术可以在不泄
露数据内容的情况下，证明
某个数据或信息的真实性。
例如，在身份认证场景中，
用户无需透露自己的身份信
息，只需通过零知识证明向
验证方证明自己是合法用户，
从而保护了用户的隐私。
l 匿名化与去标识化技术
通过匿名化和去标识化技术，
对用户数据进行处理，使其无
法直接关联到个人身份，从而
保护用户隐私。如在医疗数据
共享中，对患者的个人信息进
行匿名化处理，只保留用于研
究的必要数据。
02
03

![page 72](/assets/review/ai-courseware/ai-ch9-system/extracted/image-072.jpg)

<!-- Page 73 -->

73
人工智能的社会影响
n 教育变革与创新
人工智能为教育带来了个性化学习、
智能辅导等创新应用。如智能教育平
台可以根据学生的学习进度和特点，
提供个性化的学习方案和辅导内容，
提高学习效果。
n 文化传播与多样性
人工智能技术促进了文化的传播和交流，通过
智能推荐系统，用户可以更便捷地接触到不同
国家和民族的文化作品。同时，人工智能也引
发了对文化多样性的关注，如何在技术发展过
程中保护和传承传统文化成为重要课题。
n 智慧城市建设
人工智能在智慧城市建设中发挥了重
要作用，如智能交通系统通过数据分
析和预测，优化交通流量，缓解城市
拥堵；智能安防系统利用视频监控和
人脸识别技术，提高城市安全水平。
n 公共服务优化
在公共服务领域，人工智能提高了服务效率
和质量。例如，智能客服系统可以快速响应
用户咨询，解决用户问题；智能医疗系统通
过远程诊断和智能辅助决策，提升了医疗服
务的可及性和精准性。

![page 73](/assets/review/ai-courseware/ai-ch9-system/extracted/image-073.jpg)

<!-- Page 74 -->

74
劳动力需要快速适应和再技能培训，以应对AI带来的就业变化，如传统制造业工
人需要学习新的技术知识以适应智能化生产环境。
技能鸿沟
重复性工作如数据输入、简单的生产线工作等容易被自动化替代，而创造性、情
感性和决策性工作如艺术创作、心理咨询和战略规划等较难被替代。
自动化替代
高技能和低技能岗位需求增加，中等技能岗位减少，如软件工程师和清洁工的需求上
升，而一些中等技能的文员岗位需求下降，可能导致就业市场的不平衡。
就业极化
技术红利分配不均可能加剧社会分化，如科技公司和高技能人才获得更多的收益，
而低技能劳动者可能面临收入下降的风险，导致贫富差距扩大。
经济不平等
人工智能的社会影响

![page 74](/assets/review/ai-courseware/ai-ch9-system/extracted/image-074.jpg)

<!-- Page 75 -->

75
现有法律框架的
不足
现有法律难以有效规
范AI的复杂性、自主
性和应用场景，如对
AI生成内容的版权归
属缺乏明确的法律规
定，导致法律纠纷频
发。
监管难题
平衡创新激励与风险
管控是一个挑战，如
过于严格的监管可能
抑制AI的发展，而过
于宽松的监管可能导
致安全和伦理问题；
不同国家的法律和监
管标准存在差异。
知识产权归属
AI生成内容的版权归
属问题复杂，如AI创
作的艺术作品、文本
和代码等，其版权应
归属于开发者、使用
者还是AI本身，目前
尚无定论。
算法问责
建立有效的法律追责
机制是当务之急，如
当AI系统造成损害时，
如何确定责任主体并
追究责任，是一个亟
待解决的问题。
人工智能的社会问题

![page 75](/assets/review/ai-courseware/ai-ch9-system/extracted/image-075.jpg)

<!-- Page 76 -->

76
技术与工程解决方案
可解释人工智能
开发能解释自身决策的
AI模型，如通过可视化
技术展示决策过程，使
用户能够理解AI的决策
依据，增强对AI系统的
信任。
隐私增强技术
差分隐私、联邦学习、
同态加密和安全多方计
算等技术可增强隐私保
护，如差分隐私技术可
在数据共享时保护用户
隐私，防止数据泄露。
偏见检测与缓解技术
在数据预处理和模型训练
中识别和减少偏差，如采
用数据清洗和平衡技术，
避免数据偏差对AI决策的
影响，提高AI的公平性。

![page 76](/assets/review/ai-courseware/ai-ch9-system/extracted/image-076.jpg)

<!-- Page 77 -->

77
政策、法规与治理
01
02
制定适应性法规
基于风险分级监管，
如欧盟AI法案根据
不同风险等级制定
相应的监管措施，
确保AI的发展既符
合创新需求又保障
社会安全。
建立标准与认证
推动AI系统的安
全、可靠、可信
认证，如制定AI
系统的性能标准
和安全认证流程，
提高AI系统的质
量和可信度。
03
04
加强国际合作
协调规则，应对跨
境挑战，如在数据
流和武器控制等领
域，各国需加强合
作，制定统一的国
际规则，保障全球
安全。
公共部门引领
政府在采购和使
用AI时践行高标
准，如政府机构
在使用AI系统时，
严格遵守伦理和
安全规范，为社
会树立榜样。

![page 77](/assets/review/ai-courseware/ai-ch9-system/extracted/image-077.jpg)

<!-- Page 78 -->

78
公众参与与教育
公众需要理解AI的基本原理、能力和局限，
如通过科普活动和教育课程，提高公众对AI
的认知水平，增强社会对AI的接受度。
促进公开讨论
关于AI伦理、应用的广泛社会对话有助
于凝聚共识，如举办研讨会和论坛，让
不同利益相关者共同探讨AI的发展方向
和伦理问题。
包容性发展
确保不同群体参与AI的设计和治理，反映多
元价值观，如在AI项目中吸纳不同背景的人
员参与，避免单一视角导致的偏差。
教育改革
培养适应AI时代的技能，如批判性思维、
创造力、协作能力和数字技能，为学生
未来的职业发展和生活做好准备。
提升AI素养

![page 78](/assets/review/ai-courseware/ai-ch9-system/extracted/image-078.jpg)

<!-- Page 79 -->

79
展望：塑造人机共生的未来
01
02
人机协作
AI不是取代人类，
而是增强人类能力，
如在科学研究中，
AI辅助人类进行数
据分析，提高研究
效率，实现人机优
势互补。
以人为本的AI
技术应服务于人类
社会福祉和可持续
发展目标，如AI在
环境保护、医疗健
康等领域发挥积极
作用，推动社会的
可持续发展。
03
04
持续演进
挑战与解决方案将随
技术发展而动态变化，
如随着AI技术的不断
进步，新的伦理和安
全问题将不断出现，
需要持续探索解决方
案。
机遇与责任并存
最大化AI惠益，最
小化其风险是全社
会共同责任，如个
人、企业、政府和
研究界等各方需共
同努力，推动AI的
健康发展。

![page 79](/assets/review/ai-courseware/ai-ch9-system/extracted/image-079.jpg)
