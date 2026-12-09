---
layout: note
title: "第 8 章 · 行为智能与群智能"
permalink: "/artificial-intelligence-review/ai-courseware/ai-ch8-swarm/"
description: "行为智能与群体智能方法"
source_note: "人工智能与计算科学 A 课程课件（第8章 行为智能与群智能.pdf）；本站按原页转换为图文版，内容未改动。"
review_group: "课程课件"
generated_by: convert_ai_courseware.py
home_link: false
---
> **来源标注**：人工智能与计算科学 A 课程课件（第8章 行为智能与群智能.pdf），按原页转换为图文版；请与教材和课堂讲授核对。

<!-- Page 1 -->

《人工智能与计算科学》
主讲教师：
行为智能与群智能

![page 1](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-001.jpg)

<!-- Page 2 -->

CONTENT
目录
 8.1  行为智能
      8.2  群智能
      8.3  具身智能
      8.4  进化计算

![page 2](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-002.jpg)

<!-- Page 3 -->

3
行为智能
基本概念
行为（Behavior）是指生物（包括人类与其它动物）的动作、
行为方式，以及对所处环境与其它生物体或物体的一种反应。
一般认为行为的复杂度和生物体神经系统的复杂度有关，神经
系统越复杂，越有可能快速学习新反应，调整其行为

![page 3](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-003.jpg)

<!-- Page 4 -->

4
行为智能
基本概念
行为智能（Behavior-based AI）强调智能并非必须基于复杂算
法或内部数据模型（即智能并非仅仅源自大脑），而是可以
直接通过观察环境，或通过身体与环境的直接相互作用产生
的。

![page 4](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-004.jpg)

<!-- Page 5 -->

5
行为智能
20世纪40 ~ 50年代
控制论思想成为时代思潮的重要
部分，影响了早期的人工智能工
作者。
维纳(Wiener)和麦克洛克
(McCulloch)等：控制论和自组
织系统；
钱学森等：工程控制论和生物控
制论。
模拟人在控制过程中的智能行为
和作用，进行“控制论动物”的
研制
20世纪60~70年代
20世纪80年代
行为主义以人工智能新学派的面孔出现，引
起许多人的兴趣。
代表作者首推布鲁克斯(Brooks)的六足行
走机器人，它被看作是新一代的“控制论动
物”，是一个基于感知-动作模式模拟昆虫
行为的控制系统。
控制论系统的研究取得一定进展，
播下智能控制和智能机器人的种子
诞生了智能控制和智能机器人系统。

![page 5](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-005.jpg)

<!-- Page 6 -->

6
行为智能的提出
Rodney Brooks
（ 罗德尼·布鲁克斯 ）
ü 澳大利亚机器人学家
ü 澳大利亚科学院院士
ü MIT计算机科学与人工智能实验室主任
ü iRobot的创建者之一
 行为智能的首次提出：

![page 6](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-006.jpg)

<!-- Page 7 -->

7
行为智能的提出
“ The fundamental decomposition of the intelligent system is not into
independent information processing units which must interface with
each other via representations ”
“ Instead, the intelligent system is decomposed into independent and
parallel activity producers which all interface directly to the world
through perception and action, rather than interface to each other
particularly much”

![page 7](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-007.jpg)

<!-- Page 8 -->

8
行为智能的提出
行为主义人工智能早期实践
Brooks开发的移动机器人Genghis（成吉思汗）
以底层智能为基础的研究，试
图模仿生物体中观察到的自然
和自适应行为 – 生物启发。
“Genghis”能够在没有复杂中
央控制系统的情况下，在复杂
环境中导航。

![page 8](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-008.jpg)

<!-- Page 9 -->

9
行为智能的提出
Brooks开发的其它机器人
Cog 的目标是模拟人类的感知和
认知能力，包括视觉、听觉和语
言处理。
与传统的工业机器人不同，Cog
更侧重于复杂的认知任务和人机
交互。
Brooks开发的仿生机器人“Cog”

![page 9](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-009.jpg)

<!-- Page 10 -->

10
行为智能的提出
Brooks开发的其它机器人
行为智能机器人强调通过观察、
学习和适应环境来执行任务。
机器人可以对环境的变化做出适
应性的反应，还支持直观编程，
如示教、拖放式编程等。
行为智能机器人
Baxter和Sawyer

![page 10](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-010.jpg)

<!-- Page 11 -->

11
行为智能的提出
符号主义-预设复杂算法
总结一下三大主义中智能产生的方式
连接主义-内部数据模型
行为主义-简单物理交互累积
，生成复杂行为

![page 11](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-011.jpg)

<!-- Page 12 -->

12
行为智能—案例
PackBot

一种敏捷的移动机器
人，炸弹处理、危险
品处理、搜索、侦察
和其他危险任务。
可以爬楼梯、在泥地
中行驶，在全天候条
件下运行。
团队 Teledyne FLIR
时间：2000年
国家：美国
类别：灾难应对
特征：复杂地形，履
带，遥控操作，扩展
Chaos
一款坚韧而敏捷的移
动机器人，专为军事
和工业操作而设计。
四个独立旋转轨道使
其能够穿越其他机器
人不敢去的陡峭、崎
岖的地形。
团队:Autonomous
Solutions
时间：2000年
国家：美国
类别：灾难应对
特征：负载，复杂地
形，可扩展，履带
自动导航机器人

![page 12](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-012.jpg)

<!-- Page 13 -->

13
行为智能—案例
Braava Jet 拖地机
器人
最适合清洁浴室等
小空间，具有湿拖、
湿扫、干扫三种清
洁模式。
团队：iRobot
时间：2016年
国家：美国
类别：消费，娱乐
特征：自主运动，
扫地洗地，小巧
Roomba
一款自主吸尘器。它
可以绕过杂物和家具
下方的地板，清洁地
板，完成后返回充电
座。
团队：iRobot
时间：2002年
国家：美国
类别：消费，扫地
特征：自主移动，轮
子，识别障碍。
清洁机器人

![page 13](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-013.jpg)

<!-- Page 14 -->

14
行为智能—案例
LAURON V 是一款仿生六足步行机器人，
用于在轮式系统难以操作的区域进行操
作。

携带科学有效载荷来监测环境，并可以
用它的腿来执行移动操纵任务。

ACM-R5H是一款蛇形机器人，可
以到达人类无法到达的地方。用于
在危险环境中执行水下检查和搜救
任务。
团队：东京工业大学 和HiBot
时间：2010年
国家：日本
类别：水下，灾难应对
特征：模块化，仿生学，遥控操作
团队：
FZI信息技术研究中心
时间：2013年
国家：德国
类别：灾难应对
救援机器人

![page 14](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-014.jpg)

<!-- Page 15 -->

15
行为智能—案例
S1可完成颠锅
炒菜，分拣物品
各种高难度任务，
操作力足以媲美
人类。
S1机器人已接
入L L M 测试，
预计今年完成商
业化。
Astribot S1
人形机器人

![page 15](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-015.jpg)

<!-- Page 16 -->

16
行为智能—案例
Vector
一款人工智能驱动
的小型机器人，充
满了技术和个性。
它被设计为机器人
伴侣和家庭助手。
团队：数字梦想实
验室
时间：2018年
国家：美国
类别：消费，娱乐
特征：移动性，部
分自主运动，智能
vector
机器人伴侣

![page 16](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-016.jpg)

<!-- Page 17 -->

17
行为智能—案例
智力游戏被公认为是智能的一种具体表现，而人工智能的终极目的就是用机
器实现人类（部分）智能。
1956年，阿瑟·萨缪尔编写程序下西洋跳棋战胜了他自己；1962年，程序击败
了美国的西洋跳棋州冠军；1994年，新的西洋跳棋程序Chinook战胜了人类总
冠军。1997年，IBM开发的深蓝击败了国际象棋世界冠军卡斯帕罗夫。 2017
年，AlphaGo Master以3:0战胜了当时世界排名第一的围棋棋手柯洁。
深蓝与卡斯帕罗夫 对战现场
alphago 与柯洁 对战现场
智力游戏的解答

![page 17](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-017.jpg)

<!-- Page 18 -->

18
行为智能学习方法
实现行为智能的关键方法
如何训练智能体，以使其能够在动态环境中学会如何行动
（Learning to Act）以及完成特定任务？而不是在静态环境中执
行预先定义好的行为。
强化学习是实现行为智能的关键方法

![page 18](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-018.jpg)

<!-- Page 19 -->

CONTENT
目录
 8.1  行为智能
      8.2  群智能
      8.3  具身智能
      8.4  进化计算

![page 19](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-019.jpg)

<!-- Page 20 -->

CONTENT
目录
 8.2.1  群智能的基本概念
      8.2.2  群智能方法

![page 20](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-020.jpg)

<!-- Page 21 -->

21
群智能的基本概念
群智能（ Swarm Intelligence , SI )
•
人们把群居昆虫的集体行为称作“群智能”(“群体智能”、
“群集智能”、“集群智能”等）
特点
•
个体的行为很简单，但当它们一起协同工作时，却能够突现出
非常复杂（智能）的行为特征

![page 21](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-021.jpg)

<!-- Page 22 -->

22
群智能的优势
分布式
群智能系统由多
个智能体组成，
每个智能体都可
以独立完成任务
自主性
协作性
适应性
智能体可以自
主决策，不需
要中央控制
智能体之间可
以相互协作，
共同完成任务
群智能系统可
以适应环境的
变化，具有较
强的鲁棒性

![page 22](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-022.jpg)

<!-- Page 23 -->

23
群智能的应用
机器人控制
通过群体协作，
实现机器人之
间的信息共享
和协作控制
物流配送
通过群体智能
算法，实现物
流配送路径的
优化和调度
交通调度
通过群体智能
算法，实现交
通流的优化和
调度
无人机群控
制
通过群体智能算
法，实现无人机
群的协同控制和
任务分配

![page 23](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-023.jpg)

<!-- Page 24 -->

CONTENT
目录
 8.2.1  群智能的基本概念
      8.2.2  群智能方法

![page 24](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-024.jpg)

<!-- Page 25 -->

25
什么是蚁群算法
蚁群算法是一种模拟自然界中蚂蚁觅
食行为的优化算法，通过模拟蚂蚁的
信息素传递过程来寻找最优路径或解
决方案。
蚂蚁在寻找食物的过程中，会在路径
上释放信息素，其他蚂蚁会根据信息
素的浓度选择路径，从而形成了一种
正反馈机制，能够快速找到最优路径。

![page 25](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-025.jpg)

<!-- Page 26 -->

26
蚁群算法基本原理
蚂蚁在寻找食物时，会沿
着路径释放信息素，并受
到信息素的吸引，选择信
息素浓度高的路径行走。
蚂蚁寻找食物
蚂蚁在移动过程中，会根据信
息素的浓度和路径的长度来选
择下一个节点，倾向于走信息
素浓度高且路径短的路径。
蚂蚁的移动规则
蚂蚁在移动过程中释放的
信息素会随着时间的推移
而挥发，这会影响蚂蚁选
择路径的概率。
蚂蚁的信息素挥发

![page 26](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-026.jpg)

<!-- Page 27 -->

27
信息素的挥发与更新
信息素的挥发
信息素会随着时间的推移而
挥发，挥发后的信息素浓度
会逐渐降低。
信息素的更新
蚂蚁在移动过程中会不断
释放新的信息素，更新路
径上的信息素浓度。
信息素的增量
蚂蚁在更新信息素时，会根
据路径上的信息素浓度和自
身的状态来决定释放的信息
素增量。
03
02
01

![page 27](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-027.jpg)

<!-- Page 28 -->

28
搜索策略与最优解的形成

搜索策略
蚁群算法采用模拟蚂蚁觅食行
为的搜索策略，通过蚂蚁之间的协
作来寻找最优解。
最优解的形成
在搜索过程中，蚂蚁会根据路径
上的信息素浓度和路径长度来
选择下一个节点，经过多次迭代后，
最优解会逐渐形成。
收敛性
蚁群算法具有较好的收敛性，能
够在较短的时间内找到近似最优解。

![page 28](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-028.jpg)

<!-- Page 29 -->

29
蚁群算法的优化策略
启发式信息
在蚁群算法中引入启发式信
息，如距离、方向、障碍物等，
有助于指导蚂蚁的移动方向，提
高搜索效率。
启发式信息权重
通过调整启发式信息的权重，
可以平衡蚂蚁的探索和利用
行为，从而在全局和局部搜
索之间取得平衡。
自适应启发式信息
根据问题的特性和搜索阶段，
动态调整启发式信息的权重，
以适应不同阶段的搜索需求。
启发式信息引入

![page 29](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-029.jpg)

<!-- Page 30 -->

30
多种群协同进化
信息交流与共享
在不同蚁群之间建立信息交流机制，共享有价值
的信息，促进种群之间的知识传递和交叉融合。
动态调整种群规模
根据搜索进程的需要，动态调整参与搜索的蚁群
规模，以保持种群的多样性和搜索的广泛性。
多种群并行搜索
将多个蚁群置于同一环境中，每个蚁群采用不同
的搜索策略和参数，通过竞争与合作实现多种群
的协同进化。

![page 30](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-030.jpg)

<!-- Page 31 -->

31
多种群协同进化
参数动态调整规则
制定参数调整规则，如基于性能指标的增量调整、
基于时间序列的周期性调整等，以保持算法性能
的稳定性和持续性。
参数优化方法
采用智能优化算法，如遗传算法、粒子群算法等，
对算法参数进行优化，以寻找最优参数组合，提
高算法性能。
参数自适应调整策略
根据搜索进程中的反馈信息，动态调整算法参数，
如信息素挥发速度、蚂蚁数量、移动概率等。

![page 31](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-031.jpg)

<!-- Page 32 -->

32
蚁群算法的实现流程
问题定义
明确待求解的问题，将其抽
象为优化问题，并确定问题
的目标函数和约束条件。
参数设定
根据问题的特性，设定蚁群
算法的参数，如蚂蚁数量、
信息素挥发速度、信息素更
新方式等。
问题定义与参数设定

![page 32](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-032.jpg)

<!-- Page 33 -->

33
初始化蚁群
01
02
设置初始的信息素浓度，
确保所有路径上的信息
素浓度相等。
随机生成一定数量的蚂
蚁，根据问题的维度和
约束条件，为每只蚂蚁
分配初始的位置和方向。

![page 33](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-033.jpg)

<!-- Page 34 -->

34
迭代搜索过程
1
2
3
蚂蚁按照一定的规则移动，根
据路径上的信息素浓度和自身
的转移概率选择移动方向。
每只蚂蚁在完成一次完整的遍
历后，根据其路径上的信息素
浓度更新其他路径上的信息素
浓度。
重复迭代过程，直到满足终止
条件（如达到预设的最大迭代
次数或找到满足精度要求的最
优解）。

![page 34](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-034.jpg)

<!-- Page 35 -->

35
最优解的输出与算法结束
根据迭代过程中得到的信息素浓度和蚂
蚁的移动轨迹，提取出最优解。
输出最优解，并结束算法的运行。

![page 35](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-035.jpg)

<!-- Page 36 -->

CONTENT
目录
 8.1  行为智能
      8.2  群智能
      8.3  具身智能
      8.4  进化计算

![page 36](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-036.jpg)

<!-- Page 37 -->

37
具身智能
基本概念
具身智能（Embodied AI） 是指一种基于物理身体进行感知和
行动的智能系统，其通过智能体与环境的交互获取信息、理解
问题、做出决策并实现行动，从而产生智能行为。
如今，具身智能已成为行为智能的最主要体现方面。

![page 37](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-037.jpg)

<!-- Page 38 -->

38
具身智能
具身机器人
具身智能最鲜明的一个特点就是
它是有身体的，这里的身体不一
定是完整的、像人类一样的身体，
它可以只是一个胳膊，比如这里
图a展示的机械臂，可以只有腿
部，比如图d展示的机械狗。当
然，我们的终极目标还是创造出
图e所展示的人形机器人。

![page 38](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-038.jpg)

<!-- Page 39 -->

39
具身智能
具身智能重要性
具身智能
主动感知
图像识别系统仍难以识别图中的文字

![page 39](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-039.jpg)

<!-- Page 40 -->

40
具身智能
具身智能起源
1950年，图灵在其为人工智能奠基、
提出图灵测试的经典论文
《Computing Machinery and
Intelligence》的结尾展望了人工智能
可能的两条发展道路：一条路是聚焦
抽象计算（比如下棋）所需的智能，
另一条路则是为机器配备最好的传感
器、使其可以与人类交流、像婴儿一
样地进行学习。这两条道路便逐渐演
变成了非具身和具身智能。
Alan Turing (艾伦·图灵)

![page 40](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-040.jpg)

<!-- Page 41 -->

41
具身智能
具身假说
2005年，琳达·史密斯（Linda Smith）提出的
“具身假说”（Embodiment Hypothesis），
从认知科学的角度对智能的理解提出了新的视
角。这一理论主张，人类的认知过程不仅仅是
大脑内部的抽象思考，更多地是通过身体与物
理环境的直接互动实现的。
婴儿通过触摸和操作物体学习物理规律，或者
通过视觉和运动的协调来理解空间关系。这些
行为展示了身体在认知过程中的积极作用。
婴儿可以通过反复试
错自主学会堆积木

![page 41](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-041.jpg)

<!-- Page 42 -->

42
具身智能
具身智能近年来得到了学者们的广泛关注
开瓶子
按开关
拔充电
线
抽纸巾
开/关灯
…

![page 42](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-042.jpg)

<!-- Page 43 -->

43
具身智能
具身智能的长期愿景：基于一个智能体（如机器人），通过该智能
体的看、说、听、动、推理等方式，与环境进行交互和探索任务目
标，从而解决环境中的挑战性任务

![page 43](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-043.jpg)

<!-- Page 44 -->

44
具身智能
行动
观测
主动感知（Active Perception）
第一人称视角（Egocentric Vision）

![page 44](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-044.jpg)

<!-- Page 45 -->

45
具身智能
稀疏奖励（Sparse Rewards）
主动感知（Active Perception）
第一人称视角（Egocentric Vision）

![page 45](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-045.jpg)

<!-- Page 46 -->

46
具身智能
稀疏奖励（Sparse Rewards）
主动感知（Active Perception）
第一人称视角（Egocentric Vision）
语言理解（Language Understanding）

![page 46](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-046.jpg)

<!-- Page 47 -->

47
具身智能
具身智能系统的关键要素
身体(Body)
虚拟环境（Virtual Env.）
物理环境（Physical Env.）
Sim2Real
memory
Perception
Actor
Configurator
世界模型（World Model）
执行
反馈

![page 47](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-047.jpg)

<!-- Page 48 -->

48
具身智能
为什么许多具身智能系统都建立在虚拟环境中？
• 在物理环境中学习：危险、昂贵
• 在虚拟环境中学习：安全、可扩展

![page 48](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-048.jpg)

<!-- Page 49 -->

49
具身智能
具身智能环境的关键要素
• 模拟器（Simulators）
• 资产（Assets）
• 任务（Tasks）

![page 49](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-049.jpg)

<!-- Page 50 -->

50
具身智能
具身智能环境的关键要素
• 模拟器（Simulators）= 物理仿真（Physics Simulation） + 感知
信号渲染 （Sensory Signal Rendering）
• 仿真提供了动力学的数学模型
• 渲染提供了机器人和周围环境的观测

![page 50](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-050.jpg)

<!-- Page 51 -->

51
具身智能
NVIDIA Flex：实时物理模拟

![page 51](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-051.jpg)

<!-- Page 52 -->

52
具身智能
具身智能环境的关键要素
• 模拟器（Simulators）需要关注以下6个方面：

![page 52](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-052.jpg)

<!-- Page 53 -->

53
具身智能
渲染
渲染质量直接影响模拟环境视觉效果，包括光影、纹理、色彩等
高质量的渲染可以提供更真实的环境体验，但需要更多计算资源
常见的感知信号
•
RGB、深度、表面法线
•
实例/语义分割
•
光流、场景流

![page 53](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-053.jpg)

<!-- Page 54 -->

54
具身智能
物理特性
物理特性的准确性和复杂度是重要考量。它决定了模拟环境中物
体如何相互作用（如碰撞、重力、摩擦力等），对于需要精确模
拟物理现象的应用尤为关键。
物理 vs. 非物理仿真（非物理、刚体、铰链体、软体），不同任
务需要不同粒度的物理特性仿真

![page 54](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-054.jpg)

<!-- Page 55 -->

55
具身智能
速度
运行速度直接影响研究和开发的效率。快速的模拟器能够缩短迭
代周期，加快算法开发和测试过程。然而，速度与模拟的详细程
度和真实性之间往往存在权衡。

![page 55](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-055.jpg)

<!-- Page 56 -->

56
具身智能
对象类型和属性
广泛的对象类型和可配置的属性，以满足不同应用场景的需求。
例如，在机器人导航中，可能需要模拟不同类型的障碍物、可交
互物体及它们的具体物理属性（如质量、形状、硬度等）。

![page 56](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-056.jpg)

<!-- Page 57 -->

57
具身智能
动作建模
模拟器如何准确地模拟智能体（如机器人、虚拟角色）的行为和
动作。这包括动作的执行方式、响应速度、精确度等，对于评估
智能体在不同场景下的性能至关重要。
机器人能够实现什么动作，取决于
•
物理仿真
•
目标物体的类型和特性
•
机器人的类型

![page 57](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-057.jpg)

<!-- Page 58 -->

58
具身智能
动作建模
模拟器如何准确地模拟智能体（如机器人、虚拟角色）的行为和
动作。这包括动作的执行方式、响应速度、精确度等，对于评估
智能体在不同场景下的性能至关重要。
机器人的动作分为：
•
低层次（low-level）动作：
为实际机器人部署到现实世界所必需
•
高层次（high-level）动作：
适用于长期任务、技能链、任务规划等

![page 58](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-058.jpg)

<!-- Page 59 -->

59
具身智能
人机交互界面
一个友好且直观的人机交互界面可以显著提高模拟器的易用性。
允许用户方便地配置模拟环境、设置参数、观察模拟结果并支持
实时或离线的数据分析和可视化
常见的人机交互界面有：
•
通过鼠标和键盘去操作。
•
通过VR操作以及通过基于视觉的远程操作完成。

![page 59](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-059.jpg)

<!-- Page 60 -->

60
具身智能
具身智能环境的关键要素
• 在仿真过程中，我们通过加载一些数据结构来：
• 指定每个物体及属性
• 通过物体的排列定义场景
• 基于人类指令或者轨迹进行展示
…
这些数据结构被称为资产
• Object assets
• Scene assets
• Demonstration assets

![page 60](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-060.jpg)

<!-- Page 61 -->

61
具身智能

资源assets
资源种类 及 案例
• 静态的
      E.g, Habitat-Matterport 3D Dataset
• 可交互的
      E.g., iTHOR scenes
Habitat-Matterport 3D Dataset
iTHOR

![page 61](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-061.jpg)

<!-- Page 62 -->

62
具身智能
具身智能环境的关键要素
• 任务（Tasks）
定位
Localization

![page 62](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-062.jpg)

<!-- Page 63 -->

63
具身智能
具身智能环境的关键要素
• 任务（Tasks）
视觉导航
Visual Navigation

![page 63](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-063.jpg)

<!-- Page 64 -->

64
具身智能
具身智能环境的关键要素
• 任务（Tasks）
对话驱动视觉导航 Visual Navigation

![page 64](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-064.jpg)

<!-- Page 65 -->

65
具身智能
具身智能环境的关键要素
• 任务（Tasks）
具身问答 Embodied  Question Answering

![page 65](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-065.jpg)

<!-- Page 66 -->

66
具身智能
Sim2Real迁移
Real World
Robotics
Simulation Based Pretraining
任务
仿真
环境

![page 66](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-066.jpg)

<!-- Page 67 -->

67
具身智能
Sim2Real迁移
Sim2Real – to the real world!
•
Cognitive Mapping and Planning for Visual Navigation arxiv.org/abs/1702.03920
•
Combining Optimal Control and Learning for Visual Navigation in Novel Environments
arxiv.org/abs/1903.02531

![page 67](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-067.jpg)

<!-- Page 68 -->

CONTENT
目录
 8.1  行为智能
      8.2  群智能与多智能体
      8.3  具身智能
      8.4  进化计算

![page 68](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-068.jpg)

<!-- Page 69 -->

69
进化计算基本概念
•
进化计算的研究起源于20世纪50年代。（如何模仿生物，进
而将他们运用于复杂的优化问题，成为一个研究热点）
•
1965年，Holland首次提出了人工遗传操作的重要性，并把这
些应用于自然系统和人工系统中。
•
大约在同一时期：Rechenberg和Schwefel提出了进化策略；
Fogel提出了进化规划。

![page 69](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-069.jpg)

<!-- Page 70 -->

70
遗传算法
遗传算法思想来源于生物进化过程, 它是基于进化过程
中的信息遗传机制和优胜劣汰的自然选择原则的搜索
算法(以字符串表示状态空间)。遗传算法用概率搜索过
程在该状态空间中搜索，产生新的样本。

![page 70](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-070.jpg)

<!-- Page 71 -->

71
遗传算法的特点
特点：
•
通用
•
鲁棒
•
次优解、满意解
遗传算法能解决的问题：
•
优化
•
NP完全
•
NP难
•
高度复杂的非线性问题

![page 71](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-071.jpg)

<!-- Page 72 -->

72
基本遗传算法
基本遗传算法(Simple Genetic Algorithm:SGA)又称为简单遗传算法，
只使用选择算子、交叉算子和变异算子这三种基本的遗传算子。
其遗传操作简单、容易理解，是其它遗传算法的雏形和基础。

![page 72](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-072.jpg)

<!-- Page 73 -->

73
基本遗传算法的构成要素
1.染色体编码方法：首先必须对问题的解空间进行编码，使之能
用遗传算法进行操作。较常用的是二进制编码方法，现在使用非
二进制编码的也逐渐增多。
•
编码：将问题结构变换为位串形式编码表示的过程
•
解码：将位串形式编码表示变换为原问题结构的过程
2.适应度函数（fitness function，又称为适应值／适值函数）用来
评价一个染色体的好坏。

![page 73](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-073.jpg)

<!-- Page 74 -->

74
基本遗传算法的构成要素
3.遗传算子
•
选择算子(selection) ：又称为复制算子。按照某种策略从父代
中挑选个体进入下一代，如使用比例选择、轮盘式选择。
•
交叉算子(crossover)：又称为杂交算子。将从群体中选择的两
个个体，按照某种策略使两个个体相互交换部分染色体，从
而形成两个新的个体。如使用单点一致交叉。
•
变异算子(mutation)：按照一定的概率（一般较小），改变染
色体中某些基因的值。

![page 74](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-074.jpg)

<!-- Page 75 -->

75
基本遗传算法的构成要素
4.运行参数
•
N：群体大小，即群体中包含的个体的数量
•
T：遗传算法终止的进化代数。
•
Pc：交叉概率，一般取为 0.4～0.99。
•
Pm：变异概率，一般取为 0.0001～0.1 。

![page 75](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-075.jpg)

<!-- Page 76 -->

76
基本遗传算法
1. 随机产生一个由固定长度字符串组成的初始群体;
2. 对于字符串群体，迭代地执行下述步骤，直到选种标准被满足
为止：
1）计算群体中的每个个体字符串的适应值;
2）应用下述三种操作(至少前两种)来产生新的群体:
•
复制: 把现有的个体字符串复制到新的群体中。
•
杂交: 通过遗传重组随机选择两个现有的子字符串,  产生
新的字符串。
•
变异: 将现有字符串中某一位的字符随机变异。
3. 把在后代中出现的最高适应值的个体字符串指定为遗传算法运
行的结果。这一结果可以是问题的解(或近似解)。

![page 76](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-076.jpg)

<!-- Page 77 -->

77
GEN=0
概率地选择遗传操作
随机创建初始群体
计算群体中每个个体的适应值
i:=0
显示结果
结束
GEN:=GEN+1
是
是
否
（转下页）
i=N?
GEN=T？
1
否
基本遗传算法流程图

![page 77](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-077.jpg)

<!-- Page 78 -->

78
概率地选择遗传操作
根据适应值选
择一个个体
完成交叉
i:=i+1
i:=i+1
复制个体
p(r)选择
（接上页）
基于适应值选
择两个个体
把新的两个孩
子加到群体中
p(c)交叉
变异p(m)
把新的孩子加
入到群体中
完成变异
根据适应值选
择一个个体
把变异后个体
加入到群体中
1
基本遗传算法流程图

![page 78](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-078.jpg)

<!-- Page 79 -->

79
基本遗传算法举例
问题：求Max f(x)=x2, x-[0,31]
（1）编码： x-00000--11111
          此时取均长为5，每个染色体{0,1}5
（2）初始群体生成：群体大小视情况而定，此处设置为4，随机
产生四个个体：
         编码： 01101，11000，01000，10011
         解码：    13           24         8            19
         适应度： 169         576       64           361
（3）适应度评价：fitness(x) =x2

![page 79](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-079.jpg)

<!-- Page 80 -->

80
基本遗传算法举例
（4）选择：选择概率Pi=fi/-f     -f =1170
    个体：  01101    11000    01000    10011
    适应度： 169         576       64           361
    选择概率：0.14        0.49     0.06         0.31
    选择结果：01101  11000  11000      10011

![page 80](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-080.jpg)

<!-- Page 81 -->

81
基本遗传算法举例
（5）交叉操作：发生交叉的概率较大
        哪两个个体配对交叉是随机的
        交叉点位置的选取是随机的(单点交叉)
        0110 1         0110 0          11 000         11 011
        1100 0         1100 1          10 011         10 000
（6）变异：发生变异的概率很小P=0.0001

（7）新群体的产生: 保留上一代最优个体，一般为10%左右，至少1
个用新个体取代旧个体，随机取代或择优取代。
      11000，11011，11001，10011
      01101，11000，01000，10011(初始种群)

![page 81](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-081.jpg)

<!-- Page 82 -->

82
基本遗传算法举例
（8）重复上述操作：
说明：GA的终止条件一般人为设置；
            GA只能求次优解或满意解。
分析：按第二代新群体进行遗传操作，若无变异，永
远也找不到最优解——择优取代有问题。

![page 82](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-082.jpg)

<!-- Page 83 -->

83
总结
行为智能与群智能
•
行为（Behavior）是指生物（包括人类与其它动物）的动作、
行为方式，以及对所处环境与其它生物体或物体的一种反应。
•
人们把群居昆虫的集体行为称作“群智能”，个体的行为很
简单，但当它们一起协同工作时，却能够突现出非常复杂
（智能）的行为特征。
•
群智能的典型算法蚁群算法是一种模拟自然界中蚂蚁觅食行
为的优化算法，通过模拟蚂蚁的信息素传递过程来寻找最优
路径或解决方案。

![page 83](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-083.jpg)

<!-- Page 84 -->

84
总结
具身智能与进化计算
•
具身智能（Embodied AI） 是指一种基于物理身体进行感知
和行动的智能系统，其通过智能体与环境的交互获取信息、
理解问题、做出决策并实现行动，从而产生智能行为。
•
具身智能基于一个智能体（如机器人），通过该智能体的看、
说、听、动、推理等方式，与环境进行交互和探索任务目标，
从而解决环境中的挑战性任务。
•
遗传算法是一种典型的进化计算，遗传算子包括：选择算子、
交叉算子、变异算子。

![page 84](/assets/review/ai-courseware/ai-ch8-swarm/extracted/image-084.jpg)
