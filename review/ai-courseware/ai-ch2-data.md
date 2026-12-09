---
layout: note
title: "第 2 章 · 人工智能的数据基础"
permalink: "/artificial-intelligence-review/ai-courseware/ai-ch2-data/"
description: "数制、编码、二进制与数据表示"
source_note: "人工智能与计算科学 A 课程课件（第2章 人工智能的数据基础.pdf）；本站按原页转换为图文版，内容未改动。"
review_group: "课程课件"
generated_by: convert_ai_courseware.py
home_link: false
---
> **来源标注**：人工智能与计算科学 A 课程课件（第2章 人工智能的数据基础.pdf），按原页转换为图文版；请与教材和课堂讲授核对。

<!-- Page 1 -->

《人工智能与计算科学》
主讲教师：
人工智能的数据基础

![page 1](/assets/review/ai-courseware/ai-ch2-data/extracted/image-001.jpg)

<!-- Page 2 -->

CONTENT
目录
 2.1  二进制
      2.2  基本数据表示
 2.3  信息编码
      2.4  信息论及其应用

![page 2](/assets/review/ai-courseware/ai-ch2-data/extracted/image-002.jpg)

<!-- Page 3 -->

“
3
 计算机中基于“实现计算”的数制及其转换
计算机中的0 和1
思维方式和人非常接近，但要找到具有10
种稳定状态的元件来对应十进制的10个数
是困难的
十进制:
而具有两种稳定状态的元件却非常容易找到
比如“1”是表示高电平，“0”表示低电平
“1”表示接通状态，“0”表示断开状态
计算机中的二进制

![page 3](/assets/review/ai-courseware/ai-ch2-data/extracted/image-003.jpg)

<!-- Page 4 -->

4
输
入
数
据
输
出
数
据
程序
色彩
文字
数字化
18，
3.14
结果
符合人的习惯
 方便物理实现
 运算控制简单
为什么要用二进制?

![page 4](/assets/review/ai-courseware/ai-ch2-data/extracted/image-004.jpg)

<!-- Page 5 -->

5
1
2
3
逢2进一
二进制

![page 5](/assets/review/ai-courseware/ai-ch2-data/extracted/image-005.jpg)

<!-- Page 6 -->

6
 计算机中基于“实现计算”的数制及其转换
各种数制表示
二进位制有致命的弱点，那就是
数字的书写特别冗长
为了解决这个问题，在计算机的
理论和应用中还使用两种辅助的
进位制八进位制和十六进位制
十进制:
100000
6位
二进制:
11000011010100000
17位

![page 6](/assets/review/ai-courseware/ai-ch2-data/extracted/image-006.jpg)

<!-- Page 7 -->

7
 计算机中基于“实现计算”的数制及其转换
基本概念 — 数制
人们在生产实践和日常生活中，
创造了多种表示数的方法，这
些数的表示规则称为数制
基本概念 — 基数
一个数制所包含的数字符号的
个数称为该数制的基数
各种数制表示
数制：数的表示系统
基数：数制所包含的符号的个数

![page 7](/assets/review/ai-courseware/ai-ch2-data/extracted/image-007.jpg)

<!-- Page 8 -->

8
 计算机中基于“实现计算”的数制及其转换
(S)R = - Ki - Ri     Ki-{0,1,……,R-1}
n
i= -m
(   4        5  .   6 )10
4-101
5-100
-
6-10-1
-
( 5         2  .   6 )8
5-81
2-80
-
6-8-1
-
(45.6)10 和 (52.6)8两数谁大？
由位置决定的值叫“位值”
或“权”如：

= 42.75
基本概念 — 位值

![page 8](/assets/review/ai-courseware/ai-ch2-data/extracted/image-008.jpg)

<!-- Page 9 -->

9
 计算机中基于“实现计算”的数制及其转换
   不同数制数的表示：
(1001)2
(1001)8
(1001)10
(1001)16
1001B
1001O(Q)
1001D
1001H
二进制数
Binary
八进制数
Octal
十进制数
Decimal
十六进制数
Hexadecimal
(N)r
数制
(基数)
数值

![page 9](/assets/review/ai-courseware/ai-ch2-data/extracted/image-009.jpg)

<!-- Page 10 -->

10
 计算机中基于“实现计算”的数制及其转换
  0,1,2,3,4,5,6,7,8,9
一个完整的十进制数的值可以由每位所表示的值
相加，权为10i（i=–m～n，m、n为自然数）。例
如十进制数7802.41 可以用如下形式表示。
常用数据
十进制数
逢十进一
（7802.41）10 =7×103+8×102+0×101+2×100+4×10-1+1×10-2

![page 10](/assets/review/ai-courseware/ai-ch2-data/extracted/image-010.jpg)

<!-- Page 11 -->

11
各种数制的特征
•
二进制  数字符号：0、1；逢二进一
  例：0+1=1,   1+1=10
•
八进制  数字符号：0、1、2、3、4
、5、6、7；逢八进一
  例： 7+1=10,   77+1=100。
•
十六进制 0、1、…、9、A、B、C、
D、E、F；逢十六进一
  例： 3F+1=40，  AFF+1=B00。
3307  是几进制数？
1 2 3 4 5
•
十进制
•
八进制
•
十六进制
4x?   10
4x?
4x?
8
16
计算机中基于“实现计算”的数制及其转换

![page 11](/assets/review/ai-courseware/ai-ch2-data/extracted/image-011.jpg)

<!-- Page 12 -->

12
 计算机中基于“实现计算”的数制及其转换
数制
基数
位权
进位规则
十进制
10（0~9）
10i
逢十进一
二进制
2（0、1）
2i
逢二进一
八进制
8（0~7）
8i
逢八进一
十六进制
16（0~9、
A~F）
16i
逢十六进
一
r进制
r
ri
逢r进一
不同进制的表示方法
请思考：既然计算机采用二进制，那要八进位制、十六进位制有什么用？
是给机器用还是给人用？

![page 12](/assets/review/ai-courseware/ai-ch2-data/extracted/image-012.jpg)

<!-- Page 13 -->

13
计算机中基于“实现计算”的数制及其转换
四种计数制的编码
及其对应关系
逢二进一
逢八进一
3位二进制数对
应1位八进制数
逢十进一
逢十六进一
4位二进制数对应
1位十六进制数

![page 13](/assets/review/ai-courseware/ai-ch2-data/extracted/image-013.jpg)

<!-- Page 14 -->

14
 计算机中基于“实现计算”的数制及其转换
数制间转换
非十进制数转换为十进制数
分为两类：非十进制数转换为十进制

十进制数转换为非十进制
按权展开法
( 6 6 6. 6 6 )10
60
6/100

![page 14](/assets/review/ai-courseware/ai-ch2-data/extracted/image-014.jpg)

<!-- Page 15 -->

15
 计算机中基于“实现计算”的数制及其转换
任何一个数值,都是各位数字
本身的值与其权之积的总和
（256.12）10=2×102＋5×101＋6×100＋1×10–1+2×10–2
权
（101.01）2=1×22＋0×21＋1×20＋0×2–1+1×2–2
基本概念 — 数值的按权展开

![page 15](/assets/review/ai-courseware/ai-ch2-data/extracted/image-015.jpg)

<!-- Page 16 -->

16
 计算机中基于“实现计算”的数制及其转换
 不同数制下的权
十进制(D)
10 i
八进制(O)
二进制(B)
十六进制(H)
16 i
8 i
2 i
i  : 序号
整数:
从右向左
i =0,1,2,3 ……
小数:
从左向右
 i = -1,-2,-3…...

![page 16](/assets/review/ai-courseware/ai-ch2-data/extracted/image-016.jpg)

<!-- Page 17 -->

17
二进制→十进制(整数部分)
(1 0 0 1 0 1 1) 2 =（ ？）10
64
32
16
8
4
2
1
1×26+0×25+0×24+1×23+0×22+1×21+1×20=75
按权展开法

![page 17](/assets/review/ai-courseware/ai-ch2-data/extracted/image-017.jpg)

<!-- Page 18 -->

18
二进制→十进制(小数部分)
（0. 1 0 1 0）2=（ ？）10
2-1
0.5
2-2
0.25
2-3
0.125
2-4
0.0625
(0.1010)2=1×2-1+0×2-2+1×2-3+0×2-4=(0.625)10

![page 18](/assets/review/ai-courseware/ai-ch2-data/extracted/image-018.jpg)

<!-- Page 19 -->

19
 计算机中基于“实现计算”的数制及其转换
八进制数         十进制数
(304.1)8  = (              )10
(304.1)8 = 3×82 + 0×81 + 4×80 + 1×8-1
   = 192 +4 + 0.125
   = (196.125)10
196.125
按权展开法

![page 19](/assets/review/ai-courseware/ai-ch2-data/extracted/image-019.jpg)

<!-- Page 20 -->

20
 计算机中基于“实现计算”的数制及其转换
十六进制数         十进制数
(5CA)16  = (              )10
(5CA)8 = 5×162 + 12×161 + 10×160
   = 1280 + 192 + 10
   = (1482)10
1482
按权展开法

![page 20](/assets/review/ai-courseware/ai-ch2-data/extracted/image-020.jpg)

<!-- Page 21 -->

21
 计算机中基于“实现计算”的数制及其转换
 2              49
   2            24 ---- 1
      2         12 ---- 0
        2        6 ---- 0
          2      3 ---- 0
            2    1 ---- 1
                 0 ---- 1
十进制数         二进制数
(49.58)10  = (      ？             )2
110001.
整数除以2倒取余数
小数乘以2正取整数
        0.58
  -              2
1        .16
  -              2
0        .32
  -              2
0        .64
100

![page 21](/assets/review/ai-courseware/ai-ch2-data/extracted/image-021.jpg)

<!-- Page 22 -->

22
 计算机中基于“实现计算”的数制及其转换
所有的十进制整数都能准
确地转换成二进制整数，
十进制小数不一定能精确
地转换成二进制小数

![page 22](/assets/review/ai-courseware/ai-ch2-data/extracted/image-022.jpg)

<!-- Page 23 -->

23
 计算机中基于“实现计算”的数制及其转换
 二 - 八 - 十六进制数间的转换
二进制数     八进制数
八进制数     二进制数
以小数点为界,分别向左、向右每三位一组进行分
割，不足三位补0。写出每三位对应的八进制数。
23 =8
（11101010011.10111）2=（3523.56）8
（3740.562）8 =（11111100000.10111001）2

![page 23](/assets/review/ai-courseware/ai-ch2-data/extracted/image-023.jpg)

<!-- Page 24 -->

24
     二进制数       十六进制数
十六进制数     二进制数
24 =16
【例2-4】~ 【例2-7】 P20
【思考与练习】
（111101010011.10111）2 =（F53.B8）16
（2AF.C5）16 = （1010101111.11000101）2

![page 24](/assets/review/ai-courseware/ai-ch2-data/extracted/image-024.jpg)

<!-- Page 25 -->

25
1. R进制数转换为十进制数
按Rn权值展开法
2.十进制数转换为R进制数
 整数除以R倒取余数
 小数乘以R正取整数
R进制数与十进制数的相互转换

![page 25](/assets/review/ai-courseware/ai-ch2-data/extracted/image-025.jpg)

<!-- Page 26 -->

2.1  二进制
      2.2  基本数据表示
 2.3  信息编码
      2.4  信息论及其应用
CONTEXT
目录

![page 26](/assets/review/ai-courseware/ai-ch2-data/extracted/image-026.jpg)

<!-- Page 27 -->

27
二进制数值表示与计算
不同形式的数据在计算机中怎样表示？
在同一计算机中，数据的长度常常
是统一的，不足的部分用“0”填
充。数据长度以二进制位的多少来
统计，但必须是字节（1个字节是8
个二进制位）的整数倍数计算
F 正、负数如何表示？
F 小数如何表示？
F 字符、汉字、声音、
图形、图像如何表示？
数值型
数据
字符型
数据

![page 27](/assets/review/ai-courseware/ai-ch2-data/extracted/image-027.jpg)

<!-- Page 28 -->

28
二进制数值表示与计算
整数的计算机表示
模数：一个计量器的容量
Rn
位数
基数
机器数：数（连同符号）在机器中
     的编码表示
真值：机器数所对应的十进制数值

![page 28](/assets/review/ai-courseware/ai-ch2-data/extracted/image-028.jpg)

<!-- Page 29 -->

二进制数值表示
与计算
计数器从“0”开始计数
计数器的模数 = 最大值+1
计数器所能计的数值的个数即模数
计数器的模数（Rn）取决于基数（R）
和位数（n）
2
1
3
4
对模数的理解

![page 29](/assets/review/ai-courseware/ai-ch2-data/extracted/image-029.jpg)

<!-- Page 30 -->

30
二进制数值表示与计算
基数          10；
位数         2；
模数         102 = 100 = 99+1
1. 二位十进制计数器的模数是多
少？
2. 八位二进制计数器的模数是多少？
基数          2；
位数         8；
模数         28 = 256 = 255+1

![page 30](/assets/review/ai-courseware/ai-ch2-data/extracted/image-030.jpg)

<!-- Page 31 -->

31
二进制数值表示与计算
Ø无符号数
Ø计数 计数时，不需要负数
Ø地址 指向另一个存储单元的地址，不需要负数
Ø有符号数怎么表示？

![page 31](/assets/review/ai-courseware/ai-ch2-data/extracted/image-031.jpg)

<!-- Page 32 -->

32
二进制数值表示与计算
定义：分别用0和1代替数的正号和负号，并置
于最高有效位上，绝对值部分置于右端，中
间若有空位填上零.
原码
[+0]原 = 0 0000000
[-0]原 = 1 0000000
原码的表示范围：
      当n=8时，原码的表示范围 -
不便于计算

![page 32](/assets/review/ai-courseware/ai-ch2-data/extracted/image-032.jpg)

<!-- Page 33 -->

33
二进制数值表示与计算
     X   X  X  X  X  X  X  X
符号位
 0 - +
 1 - -
数的绝对值
00000111 -  +7
10000010 -  -2
00000000 -  +0
10000000 -  -0
数的原码表示

![page 33](/assets/review/ai-courseware/ai-ch2-data/extracted/image-033.jpg)

<!-- Page 34 -->

34
二进制数值表示与计算
   n位二进制原码的表示范围：–(2n–1–1)～(2n–1–1)

当n=8时，原码的表示范围是:
1 1 1 1 1 1 1 1
0 1 1 1 1 1 1 1
1 1 1 …… 1 1 1
0 1 1 …… 1 1 1
当n=16时，原码的表示范围是:
机器数
真
值

![page 34](/assets/review/ai-courseware/ai-ch2-data/extracted/image-034.jpg)

<!-- Page 35 -->

35
二进制数值表示与计算
反码
定义：正数的反码表示与其原码表示相同，
负数的反码表示是把原码除符号位以外的各
位取反。
-
 反码的表示范围： –(2n–1–1)~(2n–1–1)
[+0]反=0 0000000
[-0]反=1 1111111
便于进行减法等运算

![page 35](/assets/review/ai-courseware/ai-ch2-data/extracted/image-035.jpg)

<!-- Page 36 -->

36
二进制数值表示与计算 - 数的补码表示
将时针由8点校对到3点
  蓝：顺时针     +7   8+7=15 = 3
  黄：逆时针     -5   8-5=3
8 + 7 = 8 – 5=3
什么是补码？
“0”
丢掉
模数12
补码

![page 36](/assets/review/ai-courseware/ai-ch2-data/extracted/image-036.jpg)

<!-- Page 37 -->

37
二进制数值表示与计算
定义：
-
)
2
X
(0

X

0)
X
(-2

X
2
1
n
1-
n
n
[X]
-
-
-
-
-
-
-
补
补码的表示范围 –2n–1 ~ (2n–1–1)
    当n=8时，补码的表示范围是？
[0]补的两
种表示是
什么？
-128 ~ +127

![page 37](/assets/review/ai-courseware/ai-ch2-data/extracted/image-037.jpg)

<!-- Page 38 -->

38
1
2
二进制数值表示与计算
(10000111) 补   = 100000000 - 00000111
                   = 11111001
补码的
算法
按定义
原码除符号位外全取反，直到最后一个1为止
 -7的原码 10000111    取反  11111000
                              加1   11111001
-7的原码 10000111  -8的原码 10001000
 补码 11111001
补码 11111 0 0 0
原码除符号位外全取反，再加1

![page 38](/assets/review/ai-courseware/ai-ch2-data/extracted/image-038.jpg)

<!-- Page 39 -->

39
二进制数值表示与计算
为什么负数补码的编码多一个？
[–23 ]补 = 24–| –23 |
             = 24 –23
                      =23
                      = 1000
当n=4时， –23 的补码是？

![page 39](/assets/review/ai-courseware/ai-ch2-data/extracted/image-039.jpg)

<!-- Page 40 -->

40
二进制数值表示与计算
[当n=4时，补码的表示范围是：-8 ~ +7
十进制  原码      补码
-0
-1
-2
-3
-4
-5
-6
-7
-8
1  0  0  0
1  0  0  1
1  0  1  0
1  0  1  1
1  1  0  0
1  1  0  1
1  1  1  0
1  1  1  1
0  0  0  0
1  1  1  1
1  1  1  0
1  1  0  1
1  1  0  0
1  0  1  1
1  0  1  0
1  0  0  1
1  0  0  0
将补码的机器
数看作模24，则
-1的补码是15，
运算时连同符号
位一起参加运算

![page 40](/assets/review/ai-courseware/ai-ch2-data/extracted/image-040.jpg)

<!-- Page 41 -->

41
二进制数值表示与计算
n位二进制补码的表示范围：–2n–1 ～(2n–1–1)

当n=8时，补码的表示范围是:
1 0 0 0 0 0 0 0
0 1 1 1 1 1 1 1
1 0 0…… 0 0 0
0 1 1 …… 1 1 1
当n=16时，补码的表示范围是:
机器数
真
值
最小的负数～最大的正数

![page 41](/assets/review/ai-courseware/ai-ch2-data/extracted/image-041.jpg)

<!-- Page 42 -->

42
二进制数值表示与计算
3位2进制数：
111-011=                  100
111+(1000-011)=111+101= 1 100

（23 –3）是-3的补码
为什么用补码表示？
用补码表示
可用加法代替减法

![page 42](/assets/review/ai-courseware/ai-ch2-data/extracted/image-042.jpg)

<!-- Page 43 -->

43
二进制数值表示与计算
O 计算机系统通常采用补码运算；
O 仅用加法器就可实现所有算术运算；
O 符号位和数值部分一样参加运算。
补码运算
根据补码的定义，对于[a]补+[b]补有规则
同理：
[a]补-[b]补= [a-b]补
[a]补+[b]补=2n +a+2n +b
=2n +(a+b)     丢掉一个模2n
= [a+b]补

![page 43](/assets/review/ai-courseware/ai-ch2-data/extracted/image-043.jpg)

<!-- Page 44 -->

44
二进制数值表示与计算
• [0]补= [0]原 =00000000
• [-128]原 无法表示
•  [-128]补=28-128= 27 = 128=10000000
用8位二进制写出0和-128的原码和补码
习题

![page 44](/assets/review/ai-courseware/ai-ch2-data/extracted/image-044.jpg)

<!-- Page 45 -->

45
二进制数值表示与计算
实数的计算机表示
位置固定：3.14159--定点
位置变化: 3.14159--浮点
“.”

![page 45](/assets/review/ai-courseware/ai-ch2-data/extracted/image-045.jpg)

<!-- Page 46 -->

46
二进制数值表示与计算
定点小数格式
小数点位置固定在某一位置
包括：定点小数和定点整数
小数点固定在最
高数据位的左边
所有的数都是小于1的纯小数
定点表示法:
默认小数点位置
数值
符号位
如出现大于或等于1的情况，定点小数格式就
无法正确地表示出来，这种情况称为“溢出”
。

![page 46](/assets/review/ai-courseware/ai-ch2-data/extracted/image-046.jpg)

<!-- Page 47 -->

47
 实数的计算机表示
当：X=123456时
如果不是小数
怎么办？
比例因子： k=1000000
X’=x/k
=123456/1000000
=0.123456
 …  . . . 最后的结果再乘上“比例因子”
可以用定点小数表示了！

![page 47](/assets/review/ai-courseware/ai-ch2-data/extracted/image-047.jpg)

<!-- Page 48 -->

48
二进制数值表示与计算
定点整数格式
小数点固定在最
低位数字的右边
定点表示的特点?
直观、简单、节省硬件
数据范围小，不灵活
数值
符号位
默认小数点位置
是不是除一个
比例因子就能
表示小数?

![page 48](/assets/review/ai-courseware/ai-ch2-data/extracted/image-048.jpg)

<!-- Page 49 -->

49
二进制数值表示与计算
小数点位置可任意移动
3.14159*100
0.314159*101
0.0314159*102
3.14159
尾数：数的有效数字
阶：小数在数中的实际位置
浮点表示法
M • RE
尾数基数
阶

![page 49](/assets/review/ai-courseware/ai-ch2-data/extracted/image-049.jpg)

<!-- Page 50 -->

50
二进制数值表示与计算
浮点数的规格化：
非零浮点数的尾数最
高位必须是1
浮点表示法的特点：
数据的范围大，
精度不丢失

![page 50](/assets/review/ai-courseware/ai-ch2-data/extracted/image-050.jpg)

<!-- Page 51 -->

51
二进制数值表示与计算

 阶符  阶码
 数符 尾数
尾数
尾数:常用定点小
数表示，有一个
符号位
阶:常用整数
表示，有一
个符号位

![page 51](/assets/review/ai-courseware/ai-ch2-data/extracted/image-051.jpg)

<!-- Page 52 -->

52
二进制数值表示与计算
计算机中通常表示浮点数的字长为16位，用8位作
阶，含一位阶符，8位作尾数，含一位数符
（72.45×105）10
=（11011101000110011001000）2
≈（0.1101110）2×223
=（0.1101110）2×2  （10111）2
  0       0010111        0                        1101110

![page 52](/assets/review/ai-courseware/ai-ch2-data/extracted/image-052.jpg)

<!-- Page 53 -->

53
二进制数值表示与计算

当阶的符号位为 0，其余为 1
尾数符号位为 0，其余为 1 时，表示的数最大：1038
当阶的符号位为 0，其余为 1
尾数符号位为 1，其余为 1 时，表示的数最小：-1038
怎么得到的
2 7-1
2        *（1-2 -23） - 2127  - 1038
假定：32位字长，8位作阶，24位作尾数
能表示的最大的数？最小数？

![page 53](/assets/review/ai-courseware/ai-ch2-data/extracted/image-053.jpg)

<!-- Page 54 -->

54
二进制数值表示与计算

1.指出所能表示的数的范围,非零的最小绝对值
       数的范围:
       最小绝对值:
2.图示0.00011001在该字中的规格化表示
1011  011001000000
+ 27模~ - 27  (4位-1位符号）
2-18     (11位+7位）
习题
设字长16位,4位阶码,12位尾数

![page 54](/assets/review/ai-courseware/ai-ch2-data/extracted/image-054.jpg)

<!-- Page 55 -->

55
实型变量
         类型说明符  长度    数的范围   有效数字
单精度型   float     4字节  -1038 ~ 1038    7位
双精度型   double型  8字节  -10308 ~10308   15位
实型变量的有关规则如下：
2-23 <= |尾数| <= 1-2-23
 二进制 7位
 二进制 23位
单精度实型
尾数
阶码
阶符
数符
l 阶码：2127=1.70141×1038
1个字节         3个字节
二进制数值表示与计算
什么是数的范围？什么是有效位？

![page 55](/assets/review/ai-courseware/ai-ch2-data/extracted/image-055.jpg)

<!-- Page 56 -->

“
56

最小正数：10-38 小于该数时处理为0  下溢
最大正数：1038  大于该数时提示出错 上溢
超出表示范围的数机器如何处理？
二进制数值表示与计算
实型数的分辨率

![page 56](/assets/review/ai-courseware/ai-ch2-data/extracted/image-056.jpg)

<!-- Page 57 -->

“
57
二进制数值表示与计算
逻辑运算符连接逻辑变量，构成逻辑表达式，结果为逻辑值
逻辑门是计算机硬件电路的基础，是描述数字逻辑电路的最基本单元
部件，输入信号经由一定的逻辑门可以得到一定的输出信号
在逻辑门电路中，任何信号只存在两种状态，即高电平和低电平，对
应到逻辑运算，以高电平来表示逻辑“1”（真）、以低电平来表示逻辑
“0”（假）
逻辑运算与计算机控制

![page 57](/assets/review/ai-courseware/ai-ch2-data/extracted/image-057.jpg)

<!-- Page 58 -->

58
二进制数值表示与计算
逻辑或(加、+、V)
两个条件中只要有一
个成立，结果就成立
锁打开：1
    关：0
有钥匙：1
    无：0
      1 0 0 1  A
    + 1 1 0 0  B
      1 1 0 1  C
A   B
两把钥匙
C
有真值表：
A  B  C
0  0  0
0  1  1
1  0  1
1  1  1

![page 58](/assets/review/ai-courseware/ai-ch2-data/extracted/image-058.jpg)

<!-- Page 59 -->

59
二进制数值表示与计算
逻辑与 (乘、×、-)
    1 0 0 1
×       1 1 0 0
    1 0 0 0
开关合：1
    开：0
  灯亮：1
    灭：0
两个条件都个成立
结果才成立
两个开关A、B
控制一盏灯C
-
A
B
C
有真值表
A  B  C
0  0  0
0  1  0
1  0  0
1  1  1

![page 59](/assets/review/ai-courseware/ai-ch2-data/extracted/image-059.jpg)

<!-- Page 60 -->

60
二进制数值表示与计算
A=8,B=10  A<B 为1
A<B 为 0
异或（-）两逻辑变量相同时为 0
不同时为 1

1 0 0 1
-
1 1 0 0

0 1 0 1
逻辑否定(非、A’、A)
有真值表
A  B  C
0  0  0
0  1  1
1  0  1
1  1  0
有真值表
A C
0 1
1 0

![page 60](/assets/review/ai-courseware/ai-ch2-data/extracted/image-060.jpg)

<!-- Page 61 -->

61
二进制数值表示与计算
按位运算先非后与再或（异或）
已知：A = 0,B = 1,C = 1
求：Z =(A-B-C)V(A-B)-(BVC)
Z =(0-1-1)V(0-1)-(1V1)
  =(0-0-1)V(1-1)-(1V0)
 =(0)V(1)-(1)
 = 0V1 = 1

![page 61](/assets/review/ai-courseware/ai-ch2-data/extracted/image-061.jpg)

<!-- Page 62 -->

62
二进制数值表示与计算
习题
已知：A=01001101   B=10011001
求：A-B，AVB，A-B，A 的结果
A-B=00001001
     01001101
 - 10011001
     00001001
AVB=11011101
     01001101
 V  10011001
      11011101
A-B=11010100
     01001101
 - 10011001
     11010100
A=11010100
     01001101
     10110010

![page 62](/assets/review/ai-courseware/ai-ch2-data/extracted/image-062.jpg)

<!-- Page 63 -->

“
63
字符信息编码与标准交换
美国标准信息交换码，是目前国际上最为流行的字符信息编码方案
ASCII码
America Standard Code for Information Interchange
这套字符集共有128个（00～7FH），其中包括26个英文字
母的大小写符号编码以及一些标点符号、专用符号及控制
符（如回车、换行、响铃等），ASCII用7位二进制编码，
恰好可以表示128种字符和控制符号。
西文字符的编码

![page 63](/assets/review/ai-courseware/ai-ch2-data/extracted/image-063.jpg)

<!-- Page 64 -->

64
             b6b5b4
b3b2b1b0

   000

     001

   010

   011

    100

   101

   110

   111
0000

NUL
   DLE
   SP
    0
    @
    P
    '
    p
0001
  SOH
   DC1
    !
    1
    A
    Q
    a
    q
0010
  STX
   DC2
    "
    2
    B
    R
    b
    r
0011
  EXT
   DC3
    #
    3
    C
    S
    c
    s
0100
  EOT
   DC4
    $
    4
    D
    T
    d
    t
0101
  ENQ
   NAK
    %
    5
    E
    U
    e
    u
0110
  ACK
   SYN
    &
    6
    F
    V
    f
    v
0111
  BEL
   ETB
    '
    7
    G
    W
    g
    w
1000
   BS
   CAN
   （
    8
    H
    X
    h
    x
1001
   HT
    EM
    ）
    9
    I
    Y
    i
    y
1010
   LF
   SUB
    *
    :
    J
    Z
    j
    z
1011
   VT
   ESC
    +
    ；
    K
    [
    k
    {
1100
   FF
    FS
    ,
    <
    L
    \
    l
    |
1101
   CR
    GS
    -
    =
    M
    ]
    m
    }
1110
   SO
    RS
    .
    >
    N
    ↑
    n
    ～
1111
   SI
    US
    /
    ?
    O
    ←
    o
   DEL
ASCII码表

![page 64](/assets/review/ai-courseware/ai-ch2-data/extracted/image-064.jpg)

<!-- Page 65 -->

65
ASCII中的特殊控制符的意义或动作
符号
意义或动作
符号
意义或动作
符号
意义或动作
NUL
空
FF
走纸控制
ETB
信息组传送束
SOH
标题开始
CR
回车
CAN
作废
STX
正文开始
SO
移位输出
EM
纸尽
EXT
正文结束
SI
移位输入
SUB
减
EOT
传输结束
   SP
空格
ESC
换码
ENQ
询问
DLE
数据链换码
FS
文字分隔符
ACK
承认
DC1
设备控制1
GS
组分隔符
BEL
响铃报警
DC2
设备控制2
RS
记录分隔符
BS
退一格
DC3
设备控制3
US
单元分隔符
HT
横向列表
DC4
设备控制4
DEL
删除
LF
换行
NAK
否定
VT
垂直列表
SYN
空转同步

![page 65](/assets/review/ai-courseware/ai-ch2-data/extracted/image-065.jpg)

<!-- Page 66 -->

66
1
2
3
字符信息编码与标准交换
字数多
共6万左右，需要的编码多
字形复杂
20画以上需要字模点阵
同音字多
需要输入方法灵活
汉
字
信
息
的
编
码
计算机
对汉字
的处理
就是对
汉字代
码进行
转换
汉字的
特点

![page 66](/assets/review/ai-courseware/ai-ch2-data/extracted/image-066.jpg)

<!-- Page 67 -->

67
字符信息编码与标准交换
汉字输入
系统
内

码
计算机
内部 处理
字

形

码
输入码
汉字库
输入字典
字
形
码
地址码
内

码
交
换
码
存储
通信
显示
打印
汉字信息处理

![page 67](/assets/review/ai-courseware/ai-ch2-data/extracted/image-067.jpg)

<!-- Page 68 -->

68
字符信息编码与标准交换
1.汉字
汉字输入码是指在键盘上利用数字、符号或拼音字母将汉字以代码的形
式输入的代码.
2.汉字
汉字国标码是我国1981年公布的“中华人民共和国国家标准信息交换汉
字编码（GB2312―80）”代码。国标码中有6763个汉字和682个其他基本图
形字符，共计7445个字符。
3.汉字
汉字机内码是指一个汉字被计算机系统内部处理和存储而使用的代码。
4.汉字
汉字字形码又称汉字字模，它是指一个汉字供显示器和打印机输出的字
形点阵代码。

![page 68](/assets/review/ai-courseware/ai-ch2-data/extracted/image-068.jpg)

<!-- Page 69 -->

69
字符信息编码与标准交换
字形码示例
16×16点阵

![page 69](/assets/review/ai-courseware/ai-ch2-data/extracted/image-069.jpg)

<!-- Page 70 -->

70
字符信息编码与标准交换
精密型
96-96
1152
提高型
32-32
128
普及型
24-24
72
16-16
32
汉字点阵类型点阵占用字节数
点阵数越高字型质量越好，
但占用存储空间越大。
精密型汉字字形通常采用
信息压缩存储技术。
汉字字形码
当需要输出某个汉字时，将该汉字的字模找出，输出设
备按照字模进行输出。

![page 70](/assets/review/ai-courseware/ai-ch2-data/extracted/image-070.jpg)

<!-- Page 71 -->

71
字符信息编码与标准交换
[情景问题]
每到节日的夜晚，我们会看到大街上
各种霓虹灯构成的流光溢彩，例如：
国庆节的夜晚，学校门口高高悬空的
耀眼的“国庆”两个字，字的每一个
笔画处都持续转动着红色流动串。这
是用什么方法实现的？和二进制编码
有什么关系？色彩是怎么转动起来的？
什么原理？

![page 71](/assets/review/ai-courseware/ai-ch2-data/extracted/image-071.jpg)

<!-- Page 72 -->

72
字符信息编码与标准交换
Ø相同的编码在不同的字符集中可能有不同
的意义。
Ø国际标准 ISO 10646 定义了一种通用字
符集UCS（Universal Character Set），它
包含了世界上大多数可书写的字符系统。
通用字符编码集

![page 72](/assets/review/ai-courseware/ai-ch2-data/extracted/image-072.jpg)

<!-- Page 73 -->

2.1  二进制
      2.2  基本数据表示
 2.3  信息编码
      2.4  信息论及其应用

CONTENTS
目录

![page 73](/assets/review/ai-courseware/ai-ch2-data/extracted/image-073.jpg)

<!-- Page 74 -->

“
74
用数字、字母等按规定的方法和位数来代表特定的信息。
目的：为了人与计算机之间信息交流和处理。
在计算机中要将数值、文字、图形、图像、声音等各种数据进行二进
制编码才能存放到计算机中进行处理，编码的合理性影响到占用的存储空
间和使用效率。
编码
74
 什么是编码？
数据与信息

![page 74](/assets/review/ai-courseware/ai-ch2-data/extracted/image-074.jpg)

<!-- Page 75 -->

75
音频信息
基本概念
声波示意
声波：声源体发生振动会引起四周空气振荡，
振荡方式就是声波。复杂的声波由许许多具有
不同振幅和频率的正弦波组成
周期T: 重复出现的时间间隔
振幅A: 波形相对基线的最大位移, 表示音量
的大小
频率f: 信号每秒钟变化的次数,即1/T以赫兹
(Hz)为单位

振幅
A
f
周期
T

![page 75](/assets/review/ai-courseware/ai-ch2-data/extracted/image-075.jpg)

<!-- Page 76 -->

76
计算机处理音频信号时，必须将模拟信号转换为数字信
息，这个过程由模数转换器ADC (Analog to Digital
Converter)完成
ADC
-
模数转换器
为什么要进行转换？
 模拟声音信号的数字化

![page 76](/assets/review/ai-courseware/ai-ch2-data/extracted/image-076.jpg)

<!-- Page 77 -->

77
模拟音频的数字化
用计算机对音频信息处理，就要将模拟信号（如语音、音乐）
转换成数字信号。
采样  每隔一定时间间隔对模拟波形上取一个幅度值
量化  将每个采样点得到的幅度值以数字存储
编码 将采样和量化后的数字数据以一定的格式记录
下来
模拟信号
采样
量化
编码
数字信号
振幅
1/T
T
采样
模拟信号
量化
编码成数字信号
0111000111000

![page 77](/assets/review/ai-courseware/ai-ch2-data/extracted/image-077.jpg)

<!-- Page 78 -->

78
连续的声音波
形信号
对一秒钟的声音波形采样30次
此点高度量
化，即转换
为二进制数
10011011
要保存此1
秒钟声音，
保存30个二
进制数即可
模拟音频的数字化

![page 78](/assets/review/ai-courseware/ai-ch2-data/extracted/image-078.jpg)

<!-- Page 79 -->

79
数字音频的技术指标
采样频率： 每秒钟的采样次数
量化位数(采样精度) ：存放采样点振幅值的二进制位数。通常量化位数有8
位、16位，分别表示有28、216个等级。
声道数 ：声音通道的个数 ，立体声为双声道。
每秒钟存储声音容量的公式为：
采样频率×采样精度×声道数/8 = 字节数
例如，用44.10 kHz的采样频率，16位的精度存储，则录制1秒钟的立体声
节目，其WAV文件所需的存储量为：
44 100×16×2/8=176 400（字节）
采样频率、量化位数和声道数

![page 79](/assets/review/ai-courseware/ai-ch2-data/extracted/image-079.jpg)

<!-- Page 80 -->

80
采样频率和量化参数比较

![page 80](/assets/review/ai-courseware/ai-ch2-data/extracted/image-080.jpg)

<!-- Page 81 -->

81
多媒体各种类型表示—常见音频文件格式
音频数据块保存PCM编码数据，无压缩。
若是单声道，0代表左，1代表右；双声道声音数据交替存放。
WAV音频文件格式

![page 81](/assets/review/ai-courseware/ai-ch2-data/extracted/image-081.jpg)

<!-- Page 82 -->

“
82
多媒体各种类型表示
MIDI（电子乐器数字接口）是用于在音乐合成器、电子乐器、音序器和计算机之间
交换音乐信息的一种标准协议。
MIDI音乐是使用微处理和数字信号处理器代替发声部件，模拟出声音波形数据，然
后将这些数据通过数模转换器转换成音频信号并发送到放大器，合成出声音或音乐。
由于MIDI只是记录音乐信息的数字代码如984526，所以生成的文件比较小，便于传
播，也便于编辑修改 。
MIDI音乐常作为背景音乐。
常见音频文件格式

![page 82](/assets/review/ai-courseware/ai-ch2-data/extracted/image-082.jpg)

<!-- Page 83 -->

83
全称MPEG1 layer3，是MPEG-1（VCD）标准中的声音技术
layer 3的典型数据
压缩率在1:10至
1:12左右。编码速
率为128kbps的
MP3就相当于CD
的音质，按此编码
速率，一分钟CD音
质的MP3文件在
1M左右
MP3文件格式

![page 83](/assets/review/ai-courseware/ai-ch2-data/extracted/image-083.jpg)

<!-- Page 84 -->

84
多媒体各种类型表示—图像
•
图像一般是指是由扫描仪、摄像
机等输入设备捕捉实际的画面产
生的数字图像，是由像素点阵构
成的位图
•
静止的图像是一个矩阵，由一些
排成行列的点组成，这些点称为
像素点（pixel），这种图像称为
位图（bitmap）， 如文件名
“Sample.bmp”。

![page 84](/assets/review/ai-courseware/ai-ch2-data/extracted/image-084.jpg)

<!-- Page 85 -->

85
多媒体各种类型表示—图像
•
图像的主要参数—分辨率
•
屏幕分辨率：计算机显示器屏幕
物理点数
•
图像分辨率：数字化图像的大小
（尺寸）
这个屏幕的分辨
率是多少？
好大的照片啊！
这张照片能在那个屏幕上显示出
来么？

![page 85](/assets/review/ai-courseware/ai-ch2-data/extracted/image-085.jpg)

<!-- Page 86 -->

86
多媒体各种类型表示—图像
–
二值图像
• 黑白双色（0或1）
–
灰度图像
• 2的8次方=255种黑白变化色
–
彩色图像
• 采用RGB彩色空间（R,G,B）
• 一般写成（0~255，0~255，0~255）
注意：平常所说的“黑白照片”实际是
灰度图像，不是二值图像
图像的颜色

![page 86](/assets/review/ai-courseware/ai-ch2-data/extracted/image-086.jpg)

<!-- Page 87 -->

87
多媒体各种类型表示—图像的颜色表示RGB
•
颜色深度（位数）
–
在计算机中用多少位来存放RGB颜色值
–
可以是：8bit, 16bit, 24bit, 32bit, 48bit,…….
–
三个8位无符号整数为24bit，可以产生16777216种颜色，而人眼只能识
别1000万种颜色
–
超过24bit的颜色称为真彩色
•
计算图像大小
–
照片：2592×3888×24 = ？b
–
数据太大了，怎么办？

![page 87](/assets/review/ai-courseware/ai-ch2-data/extracted/image-087.jpg)

<!-- Page 88 -->

88
多媒体各种类型表示

图像的分辨率像素位的颜色深度决
定了像文件的大小
计算公式为：
      列数×行数×颜色深度÷8=图像
字节数
当要表示一个分辨率为640×480的“24
位真彩色”图像，则需要：

640×480×24÷8≈1MB
由此可见，数字化后的图像数据量十分巨
大，必须采用编码技术来压缩信息。它是
图像传输与存储的关键。

![page 88](/assets/review/ai-courseware/ai-ch2-data/extracted/image-088.jpg)

<!-- Page 89 -->

89
多媒体各种类型表示—bmp图像的格式
•
位图bmp是Windows采用的图形文件格式，在
Windows环境下的所有图象处理软件都支持
BMP文件格式。
•
计算图像文件大小时需要加上文件头和信息头
数据。

![page 89](/assets/review/ai-courseware/ai-ch2-data/extracted/image-089.jpg)

<!-- Page 90 -->

90
常用图像文件格式
•BMP和DIB格式文件
  与设备无关的位图格式文件，Windows环境中经常使用.
•GIF格式文件
  Internet上的重要文件格式之一，最大不超过64 KB，
     256色以内，压缩比较高，与设备无关。
•JPEG格式文件（.JPG）
  利用JPEG方法压缩, Internet上重要文件格式之一，
    适用于处理256色以上、大幅面图像。
•WMF格式文件
    位图与矢量图的混合体, Windows中许多剪贴画图像
    是以该格式存储的。广泛应用于桌面出版印刷领域。

![page 90](/assets/review/ai-courseware/ai-ch2-data/extracted/image-090.jpg)

<!-- Page 91 -->

91
–
一般指用计算机绘制的画面，如直线、圆、圆弧、矩形、任意曲
线和图表等。
–
图形的格式是一组描述点、线、面等几何图形的大小、形状及其
位置、维数的指令集合。
–
在图形文件中只记录生成图的算法和图上的某些特征点。
–
图形文件也称矢量图。
图形

![page 91](/assets/review/ai-courseware/ai-ch2-data/extracted/image-091.jpg)

<!-- Page 92 -->

92
–
图形是对图像进行抽象的结果（人工或自动）；
–
图形的矢量化使得有可能对图中的各个部分分别进行控
制（放大、缩小、旋转、变形、扭曲、移位等）
–
图形的显示需要计算时间（CPU参与计算）
图形的特征

![page 92](/assets/review/ai-courseware/ai-ch2-data/extracted/image-092.jpg)

<!-- Page 93 -->

93
–
图形是矢量概念，基本元素是图元；图像是位图概念，基本元素
是像素；
–
图形可以任意缩放无失真；图像缩放有失真；
–
图形以图元为单位修改属性、编辑；图像只能对像素或图块处理；
–
图形文件比较小，图像文件比较大
–
图形适合描述轮廓不很复杂，色彩不是很丰富的对象如几何图形，
工程图纸等；图像适合表现含有大量细节（如明暗变化、场景复
杂、轮廓色彩丰富）的对象，如：照片、绘图等。
图形与图像的区别

![page 93](/assets/review/ai-courseware/ai-ch2-data/extracted/image-093.jpg)

<!-- Page 94 -->

94
特征编码
–
在人工智能的处理过程中，往往需要将离散属性数据转化为可供模型使
用的数值表示。
• 学校（文字）
• 学号（数字）
• 成绩类别（ABCD）
–
分类特征
• 离散
• 非连续

![page 94](/assets/review/ai-courseware/ai-ch2-data/extracted/image-094.jpg)

<!-- Page 95 -->

95
小型分类特征
– 二进制编码
– 序列编码
    适用于类别间本来就有一定的排序关系。
例如：青年-0，中年-1，老年-2
– 独热编码
处理类别间不具有大小关系的特征
猫表示为（1, 0, 0, 0），狗表示为（0, 1, 0, 0），老鼠表示为（0,
0,1, 0），猪表示为（0, 0, 0, 1）

![page 95](/assets/review/ai-courseware/ai-ch2-data/extracted/image-095.jpg)

<!-- Page 96 -->

96
小型分类特征
– 独热编码应用

![page 96](/assets/review/ai-courseware/ai-ch2-data/extracted/image-096.jpg)

<!-- Page 97 -->

97
大型分类特征
–
哈希编码
• 一种将数据转换为固定长度的数字值的方法
• 将大量的数据压缩为较小的数字值
• 同时保持数据的唯一性
–
作用
• 数据验证：防止篡改
• 提高效率：快速查找

![page 97](/assets/review/ai-courseware/ai-ch2-data/extracted/image-097.jpg)

<!-- Page 98 -->

2.1  二进制
      2.2  基本数据表示
 2.3  信息编码
      2.4  信息论及其应用

CONTENTS
目录

![page 98](/assets/review/ai-courseware/ai-ch2-data/extracted/image-098.jpg)

<!-- Page 99 -->

99
信息的基本概念
99
能量
信息
物质
信息时代社会的发展离
不开物质(材料)、能量
（能源）和信息资源。
美国学者欧廷格：
没有物质什么都不存在，
没有能量什么都不发生，
没有信息什么都没意义。

![page 99](/assets/review/ai-courseware/ai-ch2-data/extracted/image-099.jpg)

<!-- Page 100 -->

熵的基本概念
熵是信息论中用于度量信息不确定性的概念，表示随机变量不确定
性的平均值。
不确定性计算
不确定性函数f是概率P的减函数；
两个独立符号所产生的不确定性应等于各自不确定性之和，即
f(P1,P2)=f(P1)+f(P2)
熵的概念与计算
熵的计算公式
若信源符号有n种取值：U1…Ui…Un，对应概率为：P1…Pi…Pn，且各种符
号的出现彼此独立。这时，信源的平均不确定性应当为单个符号不确定性-
logPi的统计平均值（E），可称为信息熵

![page 100](/assets/review/ai-courseware/ai-ch2-data/extracted/image-100.jpg)

<!-- Page 101 -->

“
101
信息论的产生
有效性
对于离散信源，信源符号平均码长度应尽量短
可靠性
传输差错要尽量少，对数字传输就是要求低的误码率
安全性
传输的信息不能泄露给未授权人
对编码的要求
101

![page 101](/assets/review/ai-courseware/ai-ch2-data/extracted/image-101.jpg)

<!-- Page 102 -->

102
三项指标所对应的三项基本技术：
数据压缩
数据纠错
数据加密
香农建立了通信中的三项基本技术的理论基础
信息论是前两项技术的理论基础。
信息论的产生
102

![page 102](/assets/review/ai-courseware/ai-ch2-data/extracted/image-102.jpg)

<!-- Page 103 -->

103
图1.2   通信系统模型
信源
消息
噪声
信宿
译码器
信道
编码器
信号
信号加
噪声
消息
信息论的产生
103
什么是数据压缩？
数据压缩也是一种编码方案。
信源编码一般把数据压缩，减少数据量。
信道编码一般把数据增加，用于险象环生的信道。

![page 103](/assets/review/ai-courseware/ai-ch2-data/extracted/image-103.jpg)

<!-- Page 104 -->

104
文本的压缩绝大多数属选择无损压缩
音频和视频的压缩应选择有损压缩
有损压缩可能造成
10000变1000元？
我的眼睛看不见太小的图像细节，耳朵听不
见低于10Hz的声音！无损？没必要！
你能容忍数据损失么？

![page 104](/assets/review/ai-courseware/ai-ch2-data/extracted/image-104.jpg)

<!-- Page 105 -->

105
行程编码
举例
    aaaa bbb cc d eeeee fffffff
                      (共22*8=176 bits)
               -  4a3b2c1d5e7f
                     (共12*8=96 bits)

常用的WinRAR就是采用
了多种无损压缩算法
压缩率为：96/176=54.5%

![page 105](/assets/review/ai-courseware/ai-ch2-data/extracted/image-105.jpg)

<!-- Page 106 -->

106
凯撒密码及其破解
凯撒密码是每一字母向前推移，例如有明文和密文对应关系如下
•
明文： a b c d  e f g    h    i    j    k    1    m    n    o
•
密文：F  G  H I   J  K  L  M  N  O  P  Q  R  S  T
•
明文：  p    q    r    s    t    u    v    w    x    y    z
•
密文：U  V  w  X  Y  z  a  b  c d e

![page 106](/assets/review/ai-courseware/ai-ch2-data/extracted/image-106.jpg)

<!-- Page 107 -->

107
霍夫曼编码
使用变长编码表对源符号
出现机率高的字母使用较短的编码，反之出现机率低的则使用较长的编码
K=E(L)=1×1/2+2×1/4+3×1/8+2×4×1/16=1.875
压缩率为：1.875/3=62.5%

![page 107](/assets/review/ai-courseware/ai-ch2-data/extracted/image-107.jpg)

<!-- Page 108 -->

108
文本冗余编码
“你的妻子，Helen，将于明天晚上6点零5分在上海的虹桥机场接你。“
                     (23*2+10=56个半角字符)
“你的妻子将于明天晚上6点零5分在虹桥机场接你“
                     (20*2+2=42个半角字符）
“Helen明晚6点虹桥接你“
                     (7*2+6=20个半角字符）
结论：只要接收端不会产生误解，就可以减少承载
信息的数据量。

![page 108](/assets/review/ai-courseware/ai-ch2-data/extracted/image-108.jpg)

<!-- Page 109 -->

“
109
人类视觉系统并不是对任何图像的变化都很敏感，人眼对于图像的注
意是非均匀的；人类视觉系统一般分辨能力约为26灰度等级，而一般图像
量化采用28灰度等级，这类冗余称为视觉冗余
例如，人的视觉对于边缘的急剧变化不敏感，且人眼对图像的亮度信
息敏感，对颜色的分辨率弱等。
人类听觉系统对不同频率声音的敏感程度不同，而且受环境的影响，
声音之间还存在掩蔽效应。比如，太高或太低的声音都听不到。嘈杂的环
境下，听不到低的声音。
视觉冗余与听觉冗余

![page 109](/assets/review/ai-courseware/ai-ch2-data/extracted/image-109.jpg)

<!-- Page 110 -->

110
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
RGB
16
RGB
从原来的16*3*8=284bits压缩为：
(1+3)*8=32bits
图像冗余无损压缩的原理

![page 110](/assets/review/ai-courseware/ai-ch2-data/extracted/image-110.jpg)

<!-- Page 111 -->

111
图像的视觉冗余（彩色）
 R
 G
  B
24
8
8
8
2
2
*
2
*
2
-
24
2 -16,777,216
(248,27,4)
(251,32,15)
(248,27,4)
(248,27,4)

![page 111](/assets/review/ai-courseware/ai-ch2-data/extracted/image-111.jpg)

<!-- Page 112 -->

112
图像冗余有损压缩的原理
36
35
34
34
34
34
34
32
34
34
33
37
30
34
34
34
34
34
34
34
34
35
34
34
31
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
34
25
34

![page 112](/assets/review/ai-courseware/ai-ch2-data/extracted/image-112.jpg)

<!-- Page 113 -->

113
•
通用压缩工具，归档工具
–
WinRAR，WinZip ，PeaZip等
•
音频压缩工具支持
–
Mp3，Mp4，wma，ra等
•
视频压缩工具
–
Mpeg-1（VCD），Mpeg-2（DVD），Mpeg-4等
用WinRAR压缩mp3文件，结果
会怎么？

![page 113](/assets/review/ai-courseware/ai-ch2-data/extracted/image-113.jpg)

<!-- Page 114 -->

114
总结
二进制
•
数制的基本概念：数制、基础
•
R进制转换为十进制：按权展开
•
十进制数转换为R进制数：整数除以R倒取余数、小数乘以R
正取整数

![page 114](/assets/review/ai-courseware/ai-ch2-data/extracted/image-114.jpg)

<!-- Page 115 -->

115
总结
基本数制表示
•
整数通过补码表示、小数通过浮点表示。
•
字符通过ASCII码表示，汉字通过汉字编码表示。
•
逻辑运算包括与、或、非、异或。

![page 115](/assets/review/ai-courseware/ai-ch2-data/extracted/image-115.jpg)

<!-- Page 116 -->

116
总结
信息编码
•
编码用数字、字母等按规定的方法和位数来代表特定的信息。
•
多媒体编码包括采样、量化、编码三个步骤。
•
真彩色图像像素通过R、G、B三个通道分别编码。
•
图形相比于图像的主要特点是矢量化
•
常见的特征编码包括：序列编码、独热编码、哈希编码

![page 116](/assets/review/ai-courseware/ai-ch2-data/extracted/image-116.jpg)

<!-- Page 117 -->

117
总结
信息论及其应用
•
熵是信息论中用于度量信息不确定性的概念，表示随机变量
不确定性的平均值。
•
编码的要求包括：有效性、可靠性、安全性。
•
数据压缩包括有损压缩和无损压缩。

![page 117](/assets/review/ai-courseware/ai-ch2-data/extracted/image-117.jpg)
