---
layout: note
title: "第 3 章 · 人工智能的计算基础"
permalink: "/artificial-intelligence-review/ai-courseware/ai-ch3-computing/"
description: "计算机硬件、操作系统与算法基础"
source_note: "人工智能与计算科学 A 课程课件（第3章 人工智能的计算基础.pdf）；本站按原页转换为图文版，内容未改动。"
review_group: "课程课件"
generated_by: convert_ai_courseware.py
home_link: false
---
> **来源标注**：人工智能与计算科学 A 课程课件（第3章 人工智能的计算基础.pdf），按原页转换为图文版；请与教材和课堂讲授核对。

<!-- Page 1 -->

《人工智能与计算科学》
主讲教师：
人工智能的计算基础

![page 1](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-001.jpg)

<!-- Page 2 -->

目录
CONTENTS
 3.1  人工智能的硬件基础
      3.2  人工智能的软件基础
      3.3  程序与算法基础
      3.4  并行计算基础

![page 2](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-002.jpg)

<!-- Page 3 -->

3
帕斯卡发明
人类有史以
来第一台机
械计算机
莱布尼茨改进
了帕斯卡的计
算机使之能够
进行连续运算
宾西法尼亚大
学教授莫契利
和埃克特研制
成功ENIAC。
冯.诺伊曼结构
1642
1674
1946
1945-2011
•数制是十进制
•利用齿轮的不
同位置表示不
同的数值
•每一个齿轮有
十格，小齿轮
转一圈大齿轮
走一格--实现
十位十进制数
• 数制是十进制
• 首次提出了
“二进制”数的
概念
• “步进轮”的
装置能够连续
重复地做加法
• 数制是十进制
• 以电子管为元
器件
• 运算速度达到
每秒钟5000次
加法
• 170平方米、
30吨
• 计算机硬件由五个基
本部分组成。
• 采用二进制
• 存储程序的思想，即
程序和数据一样，存
放在存储器中
1950
研制成EDVAC
ENIAC和
EDVAC的建造者
均為莫契利和埃
克特
• 数制是二进制
• 以电子管为元
器件
• “存储程序”
结构
• 1次加法/864
微秒
• 可靠、可生产
• 著名报告“关
于EDVAC的报
告草案”
在早期设计的计算装置中,使用的并不是二进制
计算机发展简史

![page 3](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-003.jpg)

<!-- Page 4 -->

4
计算机发展简史
时代
年份
器件
运算速度
软件
应用
一
46-58
电子管
每秒几千次
机器语言
汇编语言
科学计算
军事领域
二
58-64
晶体管
每秒几十万次
高级语言
数据处理
工业控制
三
64-70
集成电路
每秒几百万次
操作系统
文字处理
图形处理
四
71年迄今
大规模集成电路
达到每秒亿亿次
数据库、网络等
各个领域

![page 4](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-004.jpg)

<!-- Page 5 -->

基础部件

![page 5](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-005.jpg)

<!-- Page 6 -->

6
用电子技术实现基本逻辑运算
电信号：0V（低电平）  和 5V
（高电平）
0
1
用二极管、三极管实现基本逻辑
运算的电路
【与门】电路
【或门】电路
【非门】电路
F    = A  AND B
F    = A  OR B
F    = NOT  A

![page 6](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-006.jpg)

<!-- Page 7 -->

7
1Y    = 1A  AND 1B
2Y    = 2A  AND 2B
3Y    = 3A  AND 3B
4Y    = 4A  AND 4B
【与门】电路
F    = A  AND B
&
【与门】电路符号
左侧是输入，右侧是输出
用电子技术实现基本逻辑运算

![page 7](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-007.jpg)

<!-- Page 8 -->

双输入一位加法器的原理

![page 8](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-008.jpg)

<!-- Page 9 -->

9
电子元件-逻辑单元-计算部件
0  1 1
1 0 0
1 0  1
1 1 0
1 1 1
0
0
0
0
0
0
1
0
0
1
0
0
0
1
1
1
1
0
0
1
1
0
1
1
1
1
0
1
1
1
1
1
�= ���    +   ���    +   ���    +   ���   +   ���
0
0
0
0
0
0
1
0
0
1
0
0
0
1
1
1
1
0
0
1
1
0
1
1
1
1
0
1
1
1
1
1
 0    0    0
0    0   1
�= �+ �+ �    �+ �+ �    �+ �+ �
�
�
�
�
0    1   0
根据布尔代数
理论，可以把
输出看作是输
入的某个函数，
任何函数都可
以用基本逻辑
运算实现

![page 9](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-009.jpg)

<!-- Page 10 -->

10
电子元件-逻辑单元-计算部件
1位的加法器
A
B
Cin
0
0
0
0
1
0
1
0
0
1
1
0
0
0
1
0
1
1
1
0
1
1
1
1
S
Cout
0
0
0
1
0
1
1
0
0
1
1
0
1
0
1
1

![page 10](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-010.jpg)

<!-- Page 11 -->

加法器

![page 11](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-011.jpg)

<!-- Page 12 -->

12
电子元件-逻辑单元-计算部件
使用晶体管，可以实现任何逻辑输入和对应的逻辑输
出，通过逻辑门元件构造逻辑运算器，加法器，寄存
器，芯片内存等各个部件，满足了现代计算机CPU所
需要的所有功能。
通过大规模芯片制造技术，芯片容纳的晶体管越来越
多，功能也越来越强大。
1971，Intel 4004, in, 由2300 个晶体管组成
2000，Intel 奔四微处理器， 由42,000,000个晶体管组成(Million)
2022，Apple’s M2 Max, 由670,000,000,000个晶体管组成(Billion)

![page 12](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-012.jpg)

<!-- Page 13 -->

13
电子元件-逻辑单元-计算部件
摩尔定律：芯片可容纳的晶体管数目大
约每经过18个月便会增加一倍
疑问：为什
么需要这么
多晶体管？

![page 13](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-013.jpg)

<!-- Page 14 -->

14
计算机的组成
根据冯·诺依曼的设想，计算机必须具有如下功能：
1. 接受输入。输入可能是人、环境或其他设备；
2. 存储数据。具有记忆程序、数据、中间结果及最终运算结果的
能力；
3. 处理数据。计算机要能够完成各种运算、数据传送等数据加工
处理的能力；
4. 自动控制。能够根据程序控制自动执行，并能根据指令控制机
器各部件协调操作；
5. 产生输出。产生输出结果的过程。

![page 14](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-014.jpg)

<!-- Page 15 -->

15
冯 • 诺依曼体系结构
CPU
冯.诺依曼思想：
•五大模块
•程序和数据以二进制的形式
存放在存储器
•控制器根据存放在存储器中
的指令序列（程序）进行工
作
存储器
数据流
控制流
运算器
外存储器
输
出
设
备
内存储器
输
入
设
备
控制器
特点：
程序存储，按程序顺序执行

![page 15](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-015.jpg)

<!-- Page 16 -->

16
计算机的组成
控制
信号
功能：进行算术运算和逻辑运算。
包括：算术逻辑部件ALU、累加器、通用寄存器、状态寄存器。
数
据
内存
算术逻辑部件
ALU
累加器
状态
寄存器
通用
寄存器
控制器的
控制线路
运算器（ALU）

![page 16](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-016.jpg)

<!-- Page 17 -->

17
计算机的组成
程序控制方式
编写程序
可执行程序
操作码
地址码
指令译码器
操作控制线路
程序计数器
控制信号
控制器（CU）
功能：指挥计算机的各个部件按照指令的功能要求协调工作。
组成包括：指令寄存器IR、程序计数器PC、指令译码器ID。
指令

![page 17](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-017.jpg)

<!-- Page 18 -->

18
计算机的组成
存储体
存储器
功能：用来存储数据和程序，能按照指定位置读写二进制信息。
包括：内存储器、外存储器（又称内存和外存）。
外存储器：
长期存放大量信息。
一般只与内存进行数据交换
内存储器：
信息交流中心。
计算机直接从内存中存取信息

![page 18](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-018.jpg)

<!-- Page 19 -->

19
计算机的组成
存储体
地址译码器
数据寄存器
读写
电路
存储器
功能：用来存储数据和程序，能按照指定位置读写二进制信息。
包括：内存储器、外存储器（又称内存和外存）。
内存
RAM
随机存取
存储器
ROM
只读存储器
数据总线
地址总线
CPU

![page 19](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-019.jpg)

<!-- Page 20 -->

20
计算机的组成
存储器

![page 20](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-020.jpg)

<!-- Page 21 -->

21
计算机的组成
多级存储器体系结构
CPU
寄
存
器
组
一
级
缓
存
内
存
外
存
接口
主板
存取速度快，但
容量小价格贵
高速存取，
但存储容量小
实现高速存取
存放当前使用最频繁的
指令和数据
二
级
缓
存
容量大、价格低，
但存取速度慢

![page 21](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-021.jpg)

<!-- Page 22 -->

22
计算机的存储体系
1、主存储器
又称为“主存”或 “内存”。其存取速度直接影响计算机的整体运行
速度。
内存按信息的存取方式分为两种：ROM和RAM。ROM(Read Only
Memory，简称ROM) 信息一旦写入就不能更改。ROM的主要作用是
完成对计算机的启动、自检、各功能模块的初始化、系统引导等重要功
能，只占很小的一部分。
RAM (Random Access Memory，简称RAM)称为随机存储器，需要
电源的支持，一旦切断电源，其中的所有数据立即完全消失。
计算机的组成

![page 22](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-022.jpg)

<!-- Page 23 -->

23
2、与存储器相关的几个重要的概念
①位(bit)：“位”是计算机中最小的信息单位(bit)，也就是一个二进制
位。
②字节(byte)：“字节”是计算机度量存储容量的计量单位。8个相邻
的bit组成一组，称为一个字节(Byte)。
③字(word)和字长： “字”是计算机能同时处理的一组二进制数，称
为一个计算机的字(word)。
④地址：在目前的微型计算机系统中，存储单元都是按字节组织的。所
有存储单元构成了一个存储矩阵，为了方便存取，在这个矩阵中，对
每个存储单元按一定的顺序编号，这个编号被称为“地址”。
计算机的组成
计算机的存储体系

![page 23](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-023.jpg)

<!-- Page 24 -->

24
2、与存储器相关的几个重要的概念
⑤存储容量：存储容量是描述计算机存储能力的指标，通常
以字节为最小的计量单位，用B表示。
1
2
3
4
5
6
7
8
9 10 11 12 13 14 15
2
3
4
5
6
7
8
9
10
11
12
13
14
15
列地址
行
地
址
内存地址编码示意图
按地址排列的存储器单元
计算机的组成
16进制
内存地址
2进制
内存地址
存储单元内容
F000H
1111000000000000
0000010000001100
F001H
1111000000000001
0000100000001101
F002H
1111000000000010
0000110000101110
F003H
1111000000000011
0001000000001110
F004H
1111000000000100
0001000000001100
F005H
1111000000000101
0001100010101101
F006H
1111000000000110
0001110010010010
F007H
1111000000000111
0010111101011101
F008H
1111000000001000
0010010011010110
F009H
1111000000001001
0010100011010011
F010H
1111000000001010
0010110010000110
F011H
1111000000001011
0010000001100010
计算机的存储体系

![page 24](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-024.jpg)

<!-- Page 25 -->

25
一条指令通常由操作码和地址码两部分组成。
把200单元的内容送入寄存器R1
把201单元的内容送入寄存器R2
R1和R2的内容相加结果放在R3
把R3的内容存入202单元
停止所有操作
计算机的组成

![page 25](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-025.jpg)

<!-- Page 26 -->

26
070
071
072
073
200
201
202
074
主存
Load 200 R1
    Halt
…
Load 201 R2
Add R1 R2 R3
Store 202 R3
+14
-10
…
…
R1
R2
R3
I
PC
070
执行前主存和寄存器中的内容
计算机的组成

![page 26](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-026.jpg)

<!-- Page 27 -->

27
070
071
072
073
200
201
202
074
主存
Load 200 R1
    Halt
…
Load 201 R2
Add R1 R2 R3
Store 202 R3
+14
-10
…
…
Load 200 R1
取数指令
R1
R2
R3
I
PC
070
Load 200 R1
071
+14
第一条指令执行后
计算机的组成

![page 27](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-027.jpg)

<!-- Page 28 -->

28
070
071
072
073
200
201
202
074
主存
Load 200 R1
    Halt
…
Load 201 R2
Add R1 R2 R3
Store 202 R3
+14
-10
…
…
R1
R2
R3
I
PC
Load 201 R2
取数指令
+14
-10
072
Load 200 R1
071
Load 201 R2
072
第二条指令执行后
计算机的组成

![page 28](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-028.jpg)

<!-- Page 29 -->

29
070
071
072
073
200
201
202
074
主存
Load 200 R1
    Halt
…
Load 201 R2
Add R1 R2 R3
Store 202 R3
+14
-10
…
…
R1
R2
R3
I
PC
073
+14
-10
+4
Add R1 R2 R3
加法指令
072
073
Load 201 R2
Add R1 R2 R3
第三条指令执行后
计算机的组成

![page 29](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-029.jpg)

<!-- Page 30 -->

30
070
071
072
073
200
201
202
074
主存
Load 200 R1
    Halt
…
Load 201 R2
Add R1 R2 R3
Store 202 R3
+14
-10
…
…
R1
R2
R3
I
PC
073
+14
-10
+4
+4
Store 202 R3
存数指令
Add R1 R2 R3
Store 202 R3
074
第四条指令执行后
+4
计算机的组成

![page 30](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-030.jpg)

<!-- Page 31 -->

31
070
071
072
073
200
201
202
074
主存
Load 200 R1
    Halt
…
Load 201 R2
Add R1 R2 R3
Store 202 R3
+14
-10
…
…
R1
R2
R3
I
PC
+14
-10
+4
+4
    Halt
停机指令
Store 202 R3
074
    Halt
075
最后一条指令执行后
计算机的组成

![page 31](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-031.jpg)

<!-- Page 32 -->

32
计算机的组成
1、指令
指令：是人对计算机发出的工作命令，它通知计算机执行某种操作。通常一
条指令对应着一种计算机硬件能直接实现的基本操作，如“取数”、“存
数”、“加”、“减”等等。将这些基本操作用命令集合的形式表达，这就
是指令。
指令编码：通常指令以二进制编码形式表示，即由一串二进制排列组合而成
的符号串，其中的所有信息都是计算机硬件能识别的，所以又称为机器指令。
指令和指令系统

![page 32](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-032.jpg)

<!-- Page 33 -->

33
计算机的组成
每种计算机都规定了确定数量的指令，这批指令的总和称为计算机的指令系
统。不同的指令系统所拥有的指令种类和数目是不同的。
一般来说，任何指令系统都应具有五类功能的指令，即：数据传送类、算术
运算和逻辑运算类、程序控制类、输入输出类、控制和管理机器类（停机、
启动、复位、清除等）。
要使计算机解决特定的问题，就需要按照问题要求写出一个指令序列（程
序）。
2、指令系统

![page 33](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-033.jpg)

<!-- Page 34 -->

34
计算机的组成
- 数据传送指令
-数据处理指令
•程序控制指令
-输入输出指令
- 其它指令
If  Goto……
＋ － ×÷ And Or……
CPU
内存
I/O设备
主机
对计算机的硬件进行管理等
指令
指令系统:一台计算机的所有指令的集合

![page 34](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-034.jpg)

<!-- Page 35 -->

35
计算机的组成
•
计算机如何实现自动执行连续操作？需要硬件部件和程序共同解决以
下三个问题：
- 告诉计算机在什么情况下到哪个地址去取指定的指令；
- 对指令进行分析和执行；
-当执行完一条指令后，能自动地去取下一条要执行的指
令。
程序自动控制的实现

![page 35](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-035.jpg)

<!-- Page 36 -->

36
计算机的组成
计算机的控制器由五个重要部件组成：指令寄存器、程序计数器、
操作码译码器、地址生成部件、时序电路等。
程序事先被存放在内存储器中，当计算机开始执行程序时，程序
中的第一条指令的地址号被放置在程序计数器(Program
Counter，简称PC)中。这是个具有特殊功能的寄存器，可以
“自动加1”，默认生成“下一条”指令的地址，所以程序中后
续各条指令的地址都由它自动产生，从而实现了程序的自动控制。
程序自动控制的实现

![page 36](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-036.jpg)

<!-- Page 37 -->

37
计算机的组成
完成一个程序的操作可分为三个阶段：取指令、分析指令和执行指令。
•
取指令：根据程序计数器PC的内容(指令地址)到主存储器中取出指令，
并放置到指令寄存器(InstructionRegister，简称IR)中。IR也是一个专
用个寄存器，用来临时存放当前执行的指令代码，等待译码器来分析
指令。当一条指令被取出后，PC便自动加一，使之指向下一条要执行
的指令地址，为取下一条指令作好准备。
•
分析指令：控制器中的操作码译码器对IR中的操作码进行译码送往操
作控制器（OC），以识别不同的指令类别及各种获取操作数的方法，
产生执行指令的操作命令（也称微命令）发往计算机需要执行操作的
各个部件。
•
执行指令：根据操作命令取出操作数，完成指令规定的操作。
程序自动控制的实现

![page 37](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-037.jpg)

<!-- Page 38 -->

38
计算机的组成
取指令→分析指令→执行指令→再取下一条
指令，依次周而复始地执行指令序列的过程
就是程序自动控制的过程，计算机的所有工
作就是由这样一个简单过程实现的。
程序自动控制的实现

![page 38](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-038.jpg)

<!-- Page 39 -->

39
3.3.3 程序自动控制的实现
启停控制信号
输入设备
输入设备
输入设备
控制器
操作控制器（OC）
操作译码器
时序电路
. .
.
. .
.
程序计数器（PC）
地址部分
操作码
地址生成部件
. .
.
.
. .
（自动加“1”）
主
存
储
器
. .
.
. .
.
. .
.
. .
.
. .
.
控制器结构与程序自动控制的实现示意图
计算机的组成

![page 39](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-039.jpg)

<!-- Page 40 -->

40
计算机的组成
① 取指令
按照程序计数
器中的地址，
从内存储器中
取出指令，并
送往指令寄存
器。
② 分析指令
对指令寄存器中
存放的指令进行
分析，由译码器
对操作码进行译
码，将指令的操
作码转换成相应
的控制电位信号
由地址码确定操
作数地址。
③ 执行指令
由操作控制线路
发出完成该操作
所需要的一系列
控制信息，去完
成该指令所要求
的操作。
如：加法指令
一条指令执行完
成，程序计数器
加1 或将转移地
址码送入程序计
数器，然后回到
①。
指令的执行过程图例

![page 40](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-040.jpg)

<!-- Page 41 -->

41
计算机的组成
取指令
分析指令
执行指令
2
2
2
1
1
1
时
间
完成
√
√
指令的串行执行

![page 41](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-041.jpg)

<!-- Page 42 -->

42
计算机的组成
取指令部件
分析指令部件
执行指令部件
6
6
5
5
5
4
4
4
3
3
3
2
2
2
1
1
1
时
间
6
完成
√
√
√
√
√
√
多部件重叠操作
多指令并行处理
指令流水线技术

![page 42](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-042.jpg)

<!-- Page 43 -->

目录
CONTENTS
 3.1  人工智能的硬件基础
      3.2  人工智能的软件基础
      3.3  程序与算法基础
      3.4  并行计算基础

![page 43](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-043.jpg)

<!-- Page 44 -->

多种性能资源组合运用
多级存储体系：外存-内存-多级Cache-CPU
现代计算机的存储体系

![page 44](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-044.jpg)

<!-- Page 45 -->

多级存储体系需要统一的管理者——操作系统
现代计算机的存储体系

![page 45](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-045.jpg)

<!-- Page 46 -->

F 在计算机软件系统中，能够直接与
硬件平台交流的就是操作系统
（OS）。
F OS是最底层的软件，它控制所有计
算机运行的程序并管理整个计算机
的资源。
F 计算机裸机与应用程序及用户之间
的桥梁。
计算机硬件
操作系统
系统工具
应用软件
应用用户
应用开发人员
操作系统
开发人员
操作系统

![page 46](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-046.jpg)

<!-- Page 47 -->

F操作系统是“管理各种资源以便执行应用程序”的程序。
Ø 管理计算机的各部件资源
•
磁盘管理：管理磁盘信息的读写
•
内存管理：管理内存空间的分配与回收
•
CPU管理：调度CPU去执行哪一个程序
Ø 实现CPU可以执行存放在外存的程序
•
作业管理：人机交互管理
•
进程管理：管理进程的状态
•
处理机管理：合理分配及调度计算资源
操作系统

![page 47](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-047.jpg)

<!-- Page 48 -->

常见操作系统

![page 48](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-048.jpg)

<!-- Page 49 -->

ØPC操作系统：基于Linux二次开发的操作系统
Ø目标是中国人主要在用的操作系统，软硬件生态体
系
Ø截止2023年底，Windows市场占有率72.72%，
Mac OS占16.38%
中国的操作系统

![page 49](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-049.jpg)

<!-- Page 50 -->

——华为鸿蒙系统，自有操作系统，2019年
中国的操作系统

![page 50](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-050.jpg)

<!-- Page 51 -->

F操作系统中负责管理和存储文件信息的软件机构称为
文件管理系统，简称文件系统。
Ø 文件本质上是一组有意义的信息/数据集合。
Ø 用户角度：支持建立文件，存入、读出、修改文件，当用户不
再使用时删除文件等。
Ø 计算机角度：对文件存储器空间进行组织和分配，负责文件存
储并对存入的文件进行保护和检索。
磁盘管理

![page 51](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-051.jpg)

<!-- Page 52 -->

F对于大型文件系统，通常采用多级目录结构，以提高
对目录的检索速度和文件系统的性能。
Ø多级目录结构又称为树型目录结构，主目录在这里被称为根目录，把数
据文件称为树叶，其它的目录均作为树的结点。
例子：c:\user\data\ps.doc
组成：盘符、路径、文件名.扩展名
磁盘管理

![page 52](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-052.jpg)

<!-- Page 53 -->

F磁盘的读写是利用磁头、柱面（磁道）、扇区等基本结构的索引，通过
对磁盘驱动程序的调用来实现。
F以“簇”为单位的磁盘数据存取模式。
磁盘管理

![page 53](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-053.jpg)

<!-- Page 54 -->

F1个扇区=512字节
F一个磁盘簇块=若干扇区
物理单元
逻辑单元
磁盘管理

![page 54](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-054.jpg)

<!-- Page 55 -->

实现计算机开机自
检和启动操作系统
决定了文件在数据
区存储的起始单元
决定了文件在数
据区存储的位置
文件化整为零后
存放的区域
磁盘的四个
主要区域
保留
扇区
根目录
区域
文件分
配表
（FAT）
数据
区域
磁盘管理

![page 55](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-055.jpg)

<!-- Page 56 -->

典型操作系统Windows的磁盘与文件管理
每一磁盘块在FAT表中
都有对应的表项，该表
项存放该磁盘块的下一
磁盘块的编号。
存放文件名及第一个磁
盘簇块的编号
数据区
FAT表
目录区
磁盘管理

![page 56](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-056.jpg)

<!-- Page 57 -->

F【例1】假定磁盘块的大小为64 KB,对于256 G硬盘,
其文件分配表需要至少占有(      )存储空间。
（1）磁盘块总数：N= 256 GB/64 KB = 222
（2）每一磁盘块在FAT表中都有对应的表项，
         所以一个FAT表项的长度至少24位(需要大于22,以便编码)
（3）FAT表占有的磁盘空间： 222 * 3 B = 12MB
（4）通常FAT还需要备份，
         所以，FAT表及其备份总共需要的空间是：24 MB
磁盘管理

![page 57](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-057.jpg)

<!-- Page 58 -->

程序运行管理
程序运行管理机制具体包括以下几个方面的功能：
（1）设备管理。实现计算机与外部设备之间的交互，实现通过输
入设备（例如键盘、鼠标等）向计算机传输数据，并通过输出设备
（如显示器，打印机等）从计算机输出数据的基本功能。
（2）作业管理。实现人与计算机的交互，实现人通过命令、界面、
或系统调用的方式向操作系统提交请求并获得服务。
（3）处理机管理。解决作业之间在运行过程中如何合理分配及调
度计算资源的问题，使操作系统具有同步、并发等重要的特性。

![page 58](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-058.jpg)

<!-- Page 59 -->

操作系统作为用户与计算机硬件系统之间接口的含义是：操作系统
处于用户与计算机硬件系统之间，用户通过操作系统来使用计算机
系统。或者说，用户在操作系统的帮助下，能够方便、快捷、安全、
可靠地操纵计算机硬件和运行自己的程序。
人机交互与作业管理

![page 59](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-059.jpg)

<!-- Page 60 -->

任务与处理机管理
处理机管理的目标：有效地、合理的分配CPU的时间，
完成CPU资源的分配、调度等功能。处理及调度的单位
可以为进程或线程。
基本概念
u程序
u作业
u进程
u线程

![page 60](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-060.jpg)

<!-- Page 61 -->

任务与处理机管理
u作业
Ø程序被选中执行，到其执行结束这段过程中，程序叫做作业。
Ø一个作业可以包括一个或多个进程。
Ø在多道程序环境下，要使作业运行，必须先为它创建一个或几个
进程，并为之分配必要的资源：CPU时间、内存、文件、I/O设备
等。当进程运行结束时，撤销进程，收回资源。
u程序
程序是完成某一特定功能的指令序列，以文件的形式存放在外存
储器上，是静态的。运行一个程序，首先要将程序文件从外存调
入内存才能运行。

![page 61](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-061.jpg)

<!-- Page 62 -->

任务与处理机管理
u进程
Ø一个正在执行的程序。
Ø进程是一个程序与其数据一起在计算机上顺序执行时所发生的
活动。是动态的。
作业是面向用户的概念；
进程是面向CPU调度和执行的概念

![page 62](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-062.jpg)

<!-- Page 63 -->

任务与处理机管理
u线程
为了充分共享资源，减少内存开销，提高并发性，进程可进一步
细分为线程（Threads），切换速度相对较快。
目前大部分应用程序都是多线程结构。
ü进程是可以和其他进程并行执行的程序的一次执行
ü线程只能归属于一个进程，并且只能访问该进程所拥有的资源

![page 63](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-063.jpg)

<!-- Page 64 -->

任务与处理机管理
进程控制：为作业创建进程，撤销已结束的进程，以及控制进程在运
行过程中的状态转换。
进程调度：由于进程不会一直独占CPU长期处于执行状态，那么必然
存在多种运行状态和动态调度过程，事实上，运行中的进程可能具有
以下三种基本状态：

![page 64](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-064.jpg)

<!-- Page 65 -->

任务与处理机管理
（1） 就绪（Ready）状态
    当进程已分配到除CPU以外的所有必要资源后，只要再获得CPU，便可立
即执行，进程这时的状态称为就绪状态。
    在一个系统中处于就绪状态的进程可能有多个，通常将它们排成一个队列，
称为就绪队列。
（2） 执行状态
    进程已获得CPU，其程序正在执行。
    在单处理机系统中，只能有一个进程处于执行状态；在多处理机系统中，
则可能有多个进程处于执行状态。

![page 65](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-065.jpg)

<!-- Page 66 -->

任务与处理机管理
（3）阻塞状态
    正在执行的进程由于发生某事件而暂时无法继续执行时，便放弃CPU而处
于暂停状态，即进程的执行受到阻塞，把这种暂停状态称为阻塞状态，有时
也称为挂起状态、等待状态或封锁状态。
    致使进程阻塞的典型事件：I/O请求，申请缓冲空间等。
    通常将这种处于阻塞状态的进程也排成一个队列。有的系统则根据阻塞原
因的不同而把处于阻塞状态的进程排成多个队列。

![page 66](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-066.jpg)

<!-- Page 67 -->

Ø设备管理功能主要是分配和回收外设以及控制外设按用户程序的
要求进行操作。
ü对于非存储型外设，如打印机、显示器等，可以将它们作为一个设备分
配给用户程序，使用完再收回
ü对于存储型外设，则是提供存储空间给用户。存储型外设的管理与信息
管理是密切结合的。
Ø设备管理的主要任务是管理各类外设，完成用户提出的I/O请求，
加快I/O的传送速度，发挥I/O设备的并行性，提高I/O设备的利用
率，提供每种设备的设备驱动程序和中断处理程序，为用户隐蔽硬
件细节，提供方便简单的设备使用方法。
I/O与设备管理

![page 67](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-067.jpg)

<!-- Page 68 -->

I/O与设备管理
Ø外设并不是直接与CPU进行通信，而是与设备控制器通信，因此，在I/O
设备中应含有与设备控制器间的接口。
Ø缓冲技术是为了协调吞吐速度相差很大的设备之间数据传送而采用的技术。
Ø为了缓和CPU与I/O 设备速度不匹配的矛盾，提高CPU和I/O 设备的并行
性，在现代操作系统中，几乎所有的I/O 设备在与处理机交换数据时都用了
缓冲区。引入缓冲区的主要原因：缓和CPU 与I/O 设备间速度不匹配的矛盾；
减少对CPU的中断频率，放宽对CPU中断响应时间的限制；提高CPU 和I/O
设备之间的并行性。
Ø缓冲管理的主要职责是组织好这些缓冲区，并提供获得和释放缓冲区的手
段。
Ø用户不允许自行使用设备，必须由系统统一分配。

![page 68](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-068.jpg)

<!-- Page 69 -->

目录
CONTENTS
 3.1  人工智能的硬件基础
      3.2  人工智能的软件基础
      3.3  程序与算法基础
      3.4  并行计算基础

![page 69](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-069.jpg)

<!-- Page 70 -->

第一代：机器语言（二进制机器指令，机器能直接
执行）
第二代：汇编语言（符号代替机器语言，需要翻译）
第三代：高级语言（英语和数学语言代替机器语言，
需要翻译）
计算机语言

![page 70](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-070.jpg)

<!-- Page 71 -->

高级语言
汇编语言
机器语言
−机器语言：在计算机直接运行
机器语言
计算机语言

![page 71](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-071.jpg)

<!-- Page 72 -->

72
如：37+84
 MOV AX，37  送数37到AX寄存器
 ADD AX，84  （AX）+84-AX
计算机语言
−汇编语言：符号代替机器语言，需要翻译
用符号或助记符表示不同的机器语言指令。
---需要使用汇编程序将助记符翻译成等价的机器语言。
--- 每种类型的计算机都有自己的机器语言，所以有多少种
机器，就有多少种汇编语言和翻译程序。

![page 72](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-072.jpg)

<!-- Page 73 -->

73
高级语言
汇编语言
机器语言
−高级语言：英语和数学语言代替机器语言，需要翻译高级语言
执行程序
高级语言源程序
请回答：如何将高级源程序变为
执行程序？
计算机语言

![page 73](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-073.jpg)

<!-- Page 74 -->

2高级语言的翻译程序有两种：编译器、解释器。
编译器（Compiler）—把用高级语言编写的程序翻译成机器码
的程序。
FORTRAN、C 和COBOL等是要编译的语言。
解释器（Interpreter）—与编译器只是输出机器码不同的是，解
释器在翻译过语句之后会立即执行这个语句。
BASIC 和LISP等是要解释的语言。
计算机语言处理系统

![page 74](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-074.jpg)

<!-- Page 75 -->

解释
源程序
解释程序
边解释
边执行
结果
用户
编辑
编辑器
出错
代表语言：python, perl，shell等脚本语言
计算机语言处理系统

![page 75](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-075.jpg)

<!-- Page 76 -->

代表语言：c/c++等语言
目标程序
可执行程序
库文件
连接程序
编译程序
编辑器
出错
编译
编译
连接
编辑
用户
源程序
结果
计算机语言处理系统

![page 76](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-076.jpg)

<!-- Page 77 -->

-
问题
数据结
构和
算法
结果
知识
计算机
语言
平台
工具
l 分析问题，建立数学模型
l 确定数据结构，确定算法，描述算法
l 编制程序，调试程序
l 运行结果
依赖于你的头脑
依赖于你的
头脑和机器
语言
处理系统
计算机语言处理系统

![page 77](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-077.jpg)

<!-- Page 78 -->

-
 问题
算法
结果
知识
计算机
语言
平台
工具
语言处理系统支持
人独立完成
开发环境
编译工具
编辑、调试、
运行源程序
编译源程序
链接目标程序
每一种语言都有若干种
对应的语言处理系统
计算机语言处理系统

![page 78](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-078.jpg)

<!-- Page 79 -->

图灵机模型
 计算机
程序
输入数据
输出数据
计算机科学之父
人工智能之父
图灵与图灵机模型

![page 79](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-079.jpg)

<!-- Page 80 -->

图灵机包括以下四个部分：
1.一条无限长的纸带，用于使用二进制符号来表达计算所用的
数据和控制规则；
2.一个读写头，用于获取或者改写纸带当前位置上的符号；
3.一个状态寄存器，用于保存图灵机当前所处的状态（包括停
机状态）；
4.一套控制规则，它根据当前机器所处的状态以及当前读写头
所获取的符号，来确定读写头下一步的动作，并改变状态寄存
器的值，令机器进入一个新的状态。
图灵机模型

![page 80](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-080.jpg)

<!-- Page 81 -->

什么问题不可计算
图灵论题
一个可计算问题是“当且仅当它在图灵机上经过有限
步骤之后可以得到正确的结果”
根据这一论题，通常人们把所面临的问题分为
可计算问题与不可计算问题两大类
不可计算问题与可计算判断

![page 81](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-081.jpg)

<!-- Page 82 -->

什么问题不可计算？
图灵“停机问题”
因为他无法用数学的方式证明，这是不可计算的典型问题。事
实上，如果该问题可计算，那么编译程序就可以在运行程序之前
判断该程序是否存在死循环。而实际中死循环程序和一个只是
“运行很慢”的程序是无法得以明确区分的。
证明一个问题不可计算：证明它如果可
以计算，那么停机问题就可以计算
不可计算问题与可计算判断

![page 82](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-082.jpg)

<!-- Page 83 -->

举例
通俗地说，停机问题就是判断任意一个程序是否在有限的时
间内结束运行的问题。
例如：main()
            {  int i=1;
               while ( i<10 )
               {  i=i+1;
               }
               return;
            }
又如：main()
            {  int i=1;
               while ( i>0 )
               {  i=i+1;
               }
               return;
            }
程序可终止
程序死循环
不可计算问题与可计算判断

![page 83](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-083.jpg)

<!-- Page 84 -->

问题的可计算判断
“能行过程”：针对所要解决的问题是否存在能行方法，以此来
判断可计算问题是否实际可解。
无论是数学还是工程，解决问题的过程就是问题状态发生变化的过程。如
果我们以参数形式来描述问题状态，那么解决问题的过程就可以看作是一个
参数变化的过程，如表所示。这个过程中如果输入参数和输出参数的对应关
系是明确的，则说明这个过程是能行的，也就是说这个问题是可计算的。
过程时间
问题状态
参数形式
开始
初始状态
输入参数
结束
结果状态
输出结果
不可计算问题与可计算判断

![page 84](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-084.jpg)

<!-- Page 85 -->

在宇宙的另一个国度，如果那里的人不是只说
真话就是只说谎话。 那么，要设计一个什么
样的问题才能明确判断一个人是说真话还是谎
话呢？
不可计算问题与可计算判断

![page 85](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-085.jpg)

<!-- Page 86 -->

对于数学和计算机应用学科来说，平常我们关心的是计算机需要
花多长时间去解决一个问题，即：可计算且能在有限时间有解。换
言之，这个问题有多复杂？
可计算未必能有完全解。因为这里的可计算问题仅仅是来自于理
论思维上的可计算，图灵机模型中的 “有限步骤”是一个过于宽
松的限制，它甚至包括了需要计算好几百年才能完成的那些问题。
实际上对可计算问题可否实际计算还需要判断其复杂性。
如果一个问题的最好算法需要100年才能
够完成计算过程，那你认为这个问题是
可计算的吗？为什么？
计算复杂性

![page 86](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-086.jpg)

<!-- Page 87 -->

20世纪70年代，库克（Stephen Cook）将可计算问题进一步分
为实际可解和实际不可解：一个问题是实际可计算的当且仅当它
能够在图灵机上经过多项式步骤得到正确结果（易解性等同于多
项式时间可计算性）。这就是著名的库克论题，它界定了计算机
的实际计算能力限度。超过这个限度的问题一般被认为是难解问
题。其中一个典型的难解问题就是汉诺塔问题。

计算复杂性

![page 87](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-087.jpg)

<!-- Page 88 -->

算法复杂性是对算法效率的度量，它是评价算法优劣的重要依据。
 ①时间复杂度→计算所需的步数或指令条数；
 ②空间复杂度→计算所需的存储空间大小。
计算复杂性

![page 88](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-088.jpg)

<!-- Page 89 -->

算法的时间度量
算法的所需时间与问题规模的函数T（n）
(a) X=X+1
(b) for（i=1; i<=n; i++）

   X=X+1
(c) for（i=1; i<=n; i++）

for（j=1; j<=n; j++）
       X=X+1
以上操作执行的次数分别是
1, n, n^2
计算复杂性

![page 89](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-089.jpg)

<!-- Page 90 -->

假设一个问题有两种算法：
    ①算法复杂性是n3
②算法复杂性是3n
(用每秒百万次的计算机，n=60)
n
  0.01ms     0.03ms      0.06ms
n3
     1ms       27ms      216ms
n5
   100ms     24.3s       13min
2n
     1ms     17.9min     366世纪
(0.2s)
(4*1028s,1千万亿年)
计算复杂性

![page 90](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-090.jpg)

<!-- Page 91 -->

指数灾难
随着问题规模的增长，计算量呈指数增长。
计算复杂性

![page 91](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-091.jpg)

<!-- Page 92 -->

算法的定义
“一个算法，就是一个有穷规则的集合，其中之规则规定了一个
解决某一特定类型的问题的运算序列。”
——当代著名计算机科学家D.E.Knuth
《THE ART OF COMPUTER PROGRAMMING》
求解问题的
分步骤方法
    输入数据
输出结果
Ø 简单地说，算法就是解决问题的有限步骤。
算法

![page 92](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-092.jpg)

<!-- Page 93 -->

例：以黑蓝两色墨水交换为例
问题描述：有黑和蓝两个墨水瓶，因错把黑墨水装在了蓝瓶子里，而
蓝墨水错装在了黑瓶子里，要求将其互换。
算法分析：因为两个瓶子的墨水不能直接交换，所以引入第三个墨水
瓶。如果第三个墨水瓶为白色，其交换步骤如下
- 将黑瓶中的蓝墨水装入白瓶中；
- 将蓝瓶中的黑墨水装入黑瓶中；
- 将白瓶中的蓝墨水装入蓝瓶中；
- 交换结束。
算法

![page 93](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-093.jpg)

<!-- Page 94 -->

Ø算法分两大类：数值运算算法非数值运算算法
−数值运算是指对问题求数值解
∙
如：多项式插值、微分方程求解、函数的定积分求解、上述
的队列算法等，都属于数值运算范围。
−非数值运算包括非常广泛的领域
∙
如：资料检索、事务管理、数据处理等，上述的“黑蓝两色
墨水交换”也是非数值运算算法。
算法

![page 94](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-094.jpg)

<!-- Page 95 -->

Ø算法具有以下基本特征：
−有穷性：一个算法必须在执行有限个操作步骤后终止
−确定性：算法中每一步的含义必须是确切的，不可出现任何二义性
−有效性：算法中的每一步操作都应该能有效执行，一个不可执行的
操作是无效的
−有零个或多个输入：这里的输入是指在算法开始之前所需要的初始
数据，输入的多少取决于特定的问题
−有一个或多个输出：所谓输出是指与输入有某种特定关系的量，在
一个完整的算法中至少会有一个输出。
算法

![page 95](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-095.jpg)

<!-- Page 96 -->

1.伪代码表示方法
例：求解 sum=1+2+3+4+5……+（n-1）+n算法
用伪代码表示
算法开始；
 输入 n 的值；
 i ← 1；
 sum ← 0；
 循环开始i<=n
   { sum ← sum + i；
　　 i ← i + 1；}
 循环结束
 输出 sum 的值；
 算法结束；
算法的表示方法

![page 96](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-096.jpg)

<!-- Page 97 -->

起止框
判断框
处理框
输入/输出框
注释框
流向线
连接点
2.流程图表示方法
算法的表示方法

![page 97](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-097.jpg)

<!-- Page 98 -->

标准流程图符号含义
符号名称
符  号
功  能
起止框
表示算法的开始和结束
输入/输出
框

表示算法的输入/输出操作，框内填写需输入
或输出的各项
处理框

表示算法中的各种处理操作，框内填写处理
说明或算式
判断框

表示算法中的条件判断操作，框内填写判断
条件
注释框

表示算法中某操作的说明信息，框内填写文
字说明
流程线
和
表示算法的执行方向
连接点

算法的表示方法

![page 98](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-098.jpg)

<!-- Page 99 -->

例：求给定半径R的圆面积
和圆周长。
算法：
圆面积 S=π* R2
圆周长 L=2*π*R
（R、L、S实数）
开始
输出 S、L的值
结束
输入半径R
π*R*R -S
2*π*R -L
顺序
用流程图表示算法
算法的表示方法

![page 99](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-099.jpg)

<!-- Page 100 -->

例：求给定数R的绝对值。
算法：
            R   R≥0
|R|=
           -R  R<0
选择
这是分支程序结构
开始
输出 S的值
结束
输入R
R -S
-R -S
R≥0
Y
N
算法的表示方法

![page 100](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-100.jpg)

<!-- Page 101 -->

T里保存：
   1+2+3+…+K的连加和。
重复进行某种运算，运算对象有规
律地变化, 采用循环结构。
例: 给定K值，求1到 K连加和。
循环
开始
输出 T 的值
结束
输入K
T+I →T
I+1 →I
I≤K
Y
N
1→I，0 →T
T=1+2+3+…+K。
  1 → I
  0 → T
  T+I→ T(I=1,2,3,…K)
算法的表示方法

![page 101](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-101.jpg)

<!-- Page 102 -->

练习：
用传统流程图表示如下问题的算法
从键盘输入n值，输出n行用”*” 号组成的直角三角形。
输入：n
输出：三角形

示例3：
输入：5
*
**
***
****
*****
算法的表示方法

![page 102](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-102.jpg)

<!-- Page 103 -->

算法的表示方法

![page 103](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-103.jpg)

<!-- Page 104 -->

算法设计与优化
Ø算法执行效率包括时间效率和空间效率两方面，称为时间复杂性
（Time Complexity）和空间复杂性（Space Complexity)
−对于具体问题，通常有很多不同的解决方法，即不同的算法。不同算法
可能就有不同效率，有时候你选择了正确的算法，但却不一定是有效的
算法。
Ø算法的复杂度包括时间复杂度和空间复杂度，有时降低时间复杂度
（或空间复杂度）是以牺牲空间复杂度（或时间复杂度）为代价的
Ø对于不同的问题，应具体问题具体分析，找出问题的最佳算法。
算法的表示方法

![page 104](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-104.jpg)

<!-- Page 105 -->

人工智能编程框架
Ø TensorFlow： 谷歌公司开源的端到端机器学习框架；
Ø PyTorch：Facebook公司主导，深度学习框架，调试易用性；
Ø PaddlePaddle：百度开源的产业级深度学习框架，包含丰富的工
具组件；
Ø MindSpore：华为公司面向端云协同、全场景部署的AI计算框架，
结合昇腾AI处理器实现软硬件协同优化，提供大规模训练自动并行
等特有能力。

![page 105](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-105.jpg)

<!-- Page 106 -->

目录
CONTENTS
 3.1  人工智能的硬件基础
      3.2  人工智能的软件基础
      3.3  程序与算法基础
      3.4  并行计算基础

![page 106](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-106.jpg)

<!-- Page 107 -->

107
并行计算的概念
10
7
为什么需要并行计算
摩尔定律：
微处理器的处理能力每18个月
到24个月将增加一倍

![page 107](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-107.jpg)

<!-- Page 108 -->

108
并行计算的概念
10
8
摩尔定律失效了吗
芯片微型化已接近极限
功率与散热的矛盾突出
……
新的替代方案还没有成熟
    量子计算机？
    光学计算机？
    生物计算机？
山重水复

![page 108](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-108.jpg)

<!-- Page 109 -->

109
并行计算的概念
10
9
并行计算发展
超级计算机
柳暗花明

![page 109](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-109.jpg)

<!-- Page 110 -->

110
并行计算的概念
11
0
并行计算应用
大数据+深度学习

![page 110](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-110.jpg)

<!-- Page 111 -->

111
所谓并行计算机，是相对串行计算机而言的，串行就是只
有单个处理单元，顺序执行计算程序，所以也称为顺序计
算机。顺序计算机最早是从位串行操作到字并行操作、从
定点运算到浮点运算不断改进而来；而并行计算机则强调
任务并行分配、协作完成、资源共享的理念，所以并行计
算机需要多个处理单元组成的计算机系统支持。
并行计算的概念
高性能并行计算技术的基本原理就是将问题分为若干部分，
使用多台计算机可同时参与问题的解决，从而显著缩短了
解决整个问题所需的计算时间。

![page 111](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-111.jpg)

<!-- Page 112 -->

112
并行计算的实例
初始化（起立）：开辟内存data = 1
两两组合，进行如下操作（没有组合则跳过本次循环）
两个报出自己的data
两人中一人坐下（后排或右侧同学）
课堂实验：
将两人的data数据相加后更新自己的data
最后一个人给出data数据
什么作用？

![page 112](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-112.jpg)

<!-- Page 113 -->

113
并行计算的实例
11
3
并行计算分析
并行计算
Ø 多个单元独立运行
Ø 汇总结果
Ø 优势：效率高
Ø 劣势：
        软件算法复杂
        硬件结构复杂

Ø 存储程序原理
Ø 循环处理
Ø 优势：实现简单
Ø 劣势：效率低
串行计算

![page 113](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-113.jpg)

<!-- Page 114 -->

114
大学计算机实验
并行计算的算法设计

![page 114](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-114.jpg)

<!-- Page 115 -->

115
实验演示
并行计算的算法设计

![page 115](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-115.jpg)

<!-- Page 116 -->

116
并行计算的实现方案
11
6
多核微处理器
定义：在一枚处理器中集成两个或多个完整的
计算引擎(内核)
INTEL

![page 116](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-116.jpg)

<!-- Page 117 -->

117
并行计算的实现方案
11
7
多核微处理器
NVIDIA

![page 117](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-117.jpg)

<!-- Page 118 -->

118
总结
人工智能的硬件基础
•
电子计算机的基础核心部件是与非门等逻辑电路。
•
冯诺依曼的主要思想包括：五大模块、程序和数据以二进制
的形式存放在存储器、控制器根据存放在存储器中的指令序
列（程序）进行工作。
•
程序自动控制的包括三个指令周期：取指令、分析指令、执
行指令

![page 118](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-118.jpg)

<!-- Page 119 -->

119
总结
人工智能的软件基础
•
现代计算机具有多级存储体系。
•
操作系统是“管理各种资源以便执行应用程序”的程序。
•
对于大型文件系统，通常采用多级目录结构，以提高对目录
的检索速度和文件系统的性能，主要组成包括：盘符、路径、
文件名、扩展名。
•
人机交互三种基本接口：应用软件、用户界面、命令行。
•
进程包括三种基本状态：就绪、运行、阻塞。

![page 119](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-119.jpg)

<!-- Page 120 -->

120
总结
程序与算法基础
•
计算机语言包括机器语言、汇编语言、高级语言。
•
高级语言翻译方式包括：编译和解释。
•
一个可计算问题是“当且仅当它在图灵机上经过有限步骤之
后可以得到正确的结果”。
•
算法复杂性是对算法效率的度量，它是评价算法优劣的重要
依据，包括时间复杂度和空间复杂度。

![page 120](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-120.jpg)

<!-- Page 121 -->

121
总结
并行计算基础
•
摩尔定律：微处理器的处理能力每18个月到24个月将增加一
倍
•
高性能并行计算技术的基本原理就是将问题分为若干部分，
使用多台计算机可同时参与问题的解决，从而显著缩短了解
决整个问题所需的计算时间。

![page 121](/assets/review/ai-courseware/ai-ch3-computing/extracted/image-121.jpg)
