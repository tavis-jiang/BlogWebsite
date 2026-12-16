# 第一章　微波技术究竟在研究什么

上海交通大学 · EST3303-02 微波技术 · 唐旻班　｜　Pozar · Microwave Engineering · Fourth Edition

**一根铜线左端已经是 1 V，右端能不能还是 0 V？** 我们用两天把这个问题追到底。先拿秒表跟着一个电压变化走，再把同一条线接上正弦波和数字时钟。最后，回到电磁场里算出信号为什么能传播、能走多快。

第一天读 1.1–1.4。能拿一张纸画出两个端点的波形，并且说清为什么同一根线有时能忽略、有时不能，就可以合上讲义试题了。第二天读 1.5–1.9。先试着默写四条方程，再对照图把每个符号和物理过程连起来。章末有英文自测和隔天复测。

这里的小节按学习顺序编排。**第一章课件**指本班 11 页的 Introduction，**书页**一律指标在英文书纸面上的页码。带做例题会逐步算完。每节最后的独立题留给你，随时可以把过程发回来批改。

## 1.1 信号的传播与时延

先把你学电路时最熟悉的做法写在纸上。两点之间用一根理想导线相连，就给它们标同一个节点名。画图时不管把这根线拉得多长、拐了几个弯，列出来的方程都一样。

我们现在把这根线真正做出来，看看在哪一步用到了近似。

### 一、把 0.5 ns 的过程慢放

一条信号线长 10 cm。左端叫 A，右端叫 B。沿线下方有一块参考导体，电压表的两支表笔分别接在同一截面的信号导体与参考导体上。全线初始电压、电流均为零。

在 $t=0$ 时，让 **A 端实际电压**从 0 V 突然跳到 1 V，随后保持。这样的一次跳变叫**阶跃（step）**。理想跳变的那一刻只标“前沿到达”，到达前后分别读 0 V 和 1 V。先选一条容易研究的线。

- 处处结构一样，叫均匀线。信号每 1 ns 前进 20 cm。
- 忽略沿途能量损耗和波形展宽，整个波形可以原样向前搬。
- B 端接了匹配负载，信号到达后被接收，不会折返回来。

如果在 0.25 ns 给整条线拍一张照片，B 端是多少伏？**仍然是 0 V。** 因为 $20\times0.25=5$，变化才传到第 5 cm。电压已经改变的区域和还没改变的区域之间的前沿，叫**波前（wavefront）**。

![同一条 10 cm 线在五个时刻的电压分布，前沿从左向右推进](mw-fig/front.png)

读图时先固定一行，沿水平方向读位置。再把眼睛停在最右端 B，竖着往下读时间。这是两种不同的测量。

| 从发出算起 | 前沿走过的距离 | 距 A 端 3 cm | 距 A 端 8 cm | B 端 |
|---|---:|---:|---:|---:|
| 0.10 ns | 2 cm | 0 V | 0 V | 0 V |
| 0.25 ns | 5 cm | 1 V | 0 V | 0 V |
| 0.45 ns | 9 cm | 1 V | 1 V | 0 V |
| 0.50 ns | 10 cm | 1 V | 1 V | 前沿到达 |
| 0.60 ns | 已到负载 | 1 V | 1 V | 1 V |

在 0.25 ns 把两支探头分别放在第 3 cm 和第 8 cm，会同时读到 1 V 和 0 V。即使假设金属完全没有电阻，这一前一后的差别依旧存在。用电阻压降 $IR$ 解释不了这个现象。

> 一根线上的电压需要两个坐标来说明。$V(x,t)$ 中，$x$ 回答“探头放在哪儿”，$t$ 回答“什么时候读数”。把这两个问题分开，后面所有波形图都会好读很多。

### 二、导线里面到处都有电子，为什么还得等

想象沿走廊站着一排同学。第一人听到口令后拍下一人的肩膀，第二人再拍第三人。最后一个人感觉到有人拍他时，第一个人还在原地。这个例子只借用一件事，**一个变化能传得很远，每个参与者却只在当地动作**。

铜里面原本就有能够运动的电子。接通电源，首先变化的是输入端附近的电场和磁场。电磁扰动沿信号导体与返回导体构成的结构传播。它到达下一小段时，那里的电荷和电流才相应调整。电场和磁场还分布在导体周围的介质中，所以把铜线下面的板材换掉，也有可能改变传播速度。

| 容易混淆的量 | 实际追踪什么 | 本题用它做什么 |
|---|---|---|
| 电子漂移速度 drift velocity | 大量电子平均定向运动的速度 | 不用它估计 B 端何时响应 |
| 信号传播速度 propagation velocity | 波形上某个特征向前移动的速度 | 用来追踪这次阶跃的前沿 |
| 相速度 phase velocity | 正弦波上相位固定的一点，例如波峰 | 1.2 开始用它求波长 |

本章理想线无色散，各频率成分具有相同的相速度，波形整体平移，可以共用 $v_p$。若传播速度明显随频率改变，窄带包络、单个波峰和最早信号前沿就需要分别讨论。

### 三、把每秒几亿米换成桌面上的长度

时间单位依次为秒 s、毫秒 ms、微秒 μs、纳秒 ns 和皮秒 ps。每向右换一级，数字乘 1000。先用一个现实尺度校准计算器。

$$
\begin{aligned}
1\ \mathrm{ns}&=10^{-9}\ \mathrm s=1000\ \mathrm{ps},\\
50\ \mathrm{ps}&=0.05\ \mathrm{ns}.
\end{aligned}
$$

真空光速取 $c\approx3.00\times10^8\ \mathrm{m/s}$。一纳秒内光能走多远？

$$
\begin{aligned}
d&=ct\\
&=(3\times10^8\ \mathrm{m/s})(10^{-9}\ \mathrm{s})\\
&=3\times10^{-1}\ \mathrm{m}=30\ \mathrm{cm}.
\end{aligned}
$$

再把 30 cm 换成 300 mm，1 ns 换成 1000 ps，得到 $c\approx0.30\ \mathrm{mm/ps}$。同样算出本例信号的速度。

$$
2\times10^8\ \mathrm{m/s}=20\ \mathrm{cm/ns}=0.20\ \mathrm{mm/ps}.
$$

| 时间 | 在真空中走的距离 | 在本例线上走的距离 |
|---|---:|---:|
| 1 ns | 30 cm | 20 cm |
| 500 ps | 15 cm | 10 cm |
| 100 ps | 3 cm | 2 cm |
| 50 ps | 1.5 cm | 1 cm |
| 1 ps | 0.30 mm | 0.20 mm |

先记下倒数第二行。1.4 会讲到一个 50 ps 的边沿。在它整个上升过程中，这条线上的扰动只来得及前进 1 cm。

### 四、从距离推到传播时延

**传播时延（propagation delay）**就是从一个截面走到另一个截面所花的时间。用 $\ell$ 表示整条线的长度，单位 m。用 $t_0$ 表示发出时刻，$t$ 表示读表时刻，二者单位都是 s。把 A 定为 $x=0$。

前沿走了多久？秒表从 $t_0$ 才开始计时，所以经过的时间是 $t-t_0$。匀速前进时，距离等于速度乘经过的时间。

$$
x=v_p(t-t_0),\qquad t\ge t_0.
$$

这只描述前沿从 A 向 B 传播的这段路。把到达 B 的时刻记作 $t_B$。这时刚好有 $x=\ell$，故

$$
\begin{aligned}
\ell &=v_p(t_B-t_0),\\
t_B-t_0&=\frac{\ell}{v_p},\\
\boxed{t_d=\frac{\ell}{v_p}}&\qquad
\boxed{t_B=t_0+t_d}.
\end{aligned}
$$

**时延是一段时间，到达时刻是时间轴上的一个点。** 如果把整个实验推迟 2 ns 才做，$t_B$ 也推迟 2 ns，$t_d$ 原封不动。

检查一下量纲。$\mathrm{m}/(\mathrm{m/s})=\mathrm{s}$，与要找的量一致。反过来，已知时延和速度就用 $\ell=v_pt_d$，已知线长和时延就用 $v_p=\ell/t_d$。

### 五、例 1　单程时延与示波器读数

> A transmission line is 10 cm long. The propagation velocity is $2\times10^8$ m/s. Calculate the one-way propagation delay.

自编基础题。看到 **one-way** 就在图上只画一个从 A 到 B 的箭头。用国际单位算一次。

$$
\begin{aligned}
\ell&=10\ \mathrm{cm}=0.10\ \mathrm m,\\
t_d&=\frac{0.10}{2\times10^8}\ \mathrm s\\
&=0.5\times10^{-9}\ \mathrm s=0.50\ \mathrm{ns}=500\ \mathrm{ps}.
\end{aligned}
$$

口算复核。每 ns 走 20 cm，走 10 cm 正好半个 ns。如果算成了 50 ns，先查有没有把“10 cm”当作“10 m”直接代入。

现在把探头固定在两端。横轴改成时间，每个探头各画一条曲线。

![同一时间轴上的发送端和接收端阶跃，接收端晚 0.5 ns](mw-fig/scope.png)

图上 B 的每个特征都比 A 晚出现 $t_d$。写成函数就是

$$
\boxed{V_B(t)=V_A(t-t_d)}.
$$

为什么信号明明向右移动，括号里却是减号？站在 B 端问“现在到我手上的这份信号是何时寄出的”。在 0.8 ns 收到的，是 0.3 ns 发出的，所以 $V_B(0.8\ \mathrm{ns})=V_A(0.3\ \mathrm{ns})=1\ \mathrm V$。在 0.2 ns 收到的，对应 A 端的 −0.3 ns，那时还没有接通，故读 0 V。

把 B 换成任意位置 $x$，只需把全程时延换成走到该处的时间。

$$
V(x,t)=V_A\!\left(t-\frac{x}{v_p}\right).
$$

试着改一个条件。让 A 在 0 时刻升到 1 V，在 0.30 ns 又降到 0 V。上升沿到 B 的时刻是 $0+0.50=0.50$ ns，下降沿到 B 的时刻是 $0.30+0.50=0.80$ ns。B 在中间这 0.30 ns 看到 1 V。**一个脉冲的两个边沿都晚到，脉冲宽度仍为 0.30 ns。** 这个结论依赖原样平移的假设。

### 六、例 2　由两个时刻反推导线长度

> A step is observed at the input at 1.20 ns and at the output at 1.95 ns. Determine the physical length if the propagation velocity is $2\times10^8$ m/s.

自编反求题。两台探头共用时基，观察的是同一条边沿。先在时间轴上标两个点，只有它们中间的一段是在路上花的时间。

$$
\begin{aligned}
t_d&=1.95-1.20=0.75\ \mathrm{ns},\\
\ell&=v_pt_d\\
&=(2\times10^8)(0.75\times10^{-9})\ \mathrm m\\
&=0.15\ \mathrm m=15\ \mathrm{cm}.
\end{aligned}
$$

拿 15 cm 除以每 ns 的 20 cm，再加回 1.20 ns，确实回到 1.95 ns。如果直接乘 1.95 ns，等于把信号发出之前的等待时间也折算成了线长。

### 七、例 3　线长不变，换一种介质

仍用 10 cm 的线，发出时刻仍为 0。把速度从 $2.0\times10^8$ 降到 $1.6\times10^8\ \mathrm{m/s}$，时延变为

$$
\begin{aligned}
t'_d&=\frac{0.10}{1.6\times10^8}\ \mathrm s\\
&=6.25\times10^{-10}\ \mathrm s=625\ \mathrm{ps}.
\end{aligned}
$$

读表时刻若固定在 550 ps，原来的 B 已经是 1 V，新线的 B 仍是 0 V。速度降低 20%，时间增加了 $(625-500)/500=25\%$。这个不对称来自倒数关系。

为什么板材会影响速度？先认识两个材料量。介电常数 $\varepsilon$ 描述电场与电位移的关系，磁导率 $\mu$ 描述磁场与磁通密度的关系。相对于真空的倍数分别为 $\varepsilon_r=\varepsilon/\varepsilon_0$ 和 $\mu_r=\mu/\mu_0$，都没有单位。

在均匀、各向同性、无损介质里，平面波的相速度为 $1/\sqrt{\mu\varepsilon}$。1.8 会从两条场方程推导。先把材料量代进去。

$$
\begin{aligned}
v_p&=\frac{1}{\sqrt{\mu_0\mu_r\varepsilon_0\varepsilon_r}}\\
&=\frac{1}{\sqrt{\mu_0\varepsilon_0}}\frac{1}{\sqrt{\mu_r\varepsilon_r}}
=\frac{c}{\sqrt{\mu_r\varepsilon_r}}.
\end{aligned}
$$

非磁性介质取 $\mu_r\approx1$。于是均匀介质填充的理想横电磁波传输线也可用

$$
v_p=\frac{c}{\sqrt{\varepsilon_r}},\qquad
t_d=\frac{\ell}{c/\sqrt{\varepsilon_r}}
=\frac{\ell\sqrt{\varepsilon_r}}{c}.
$$

把 $\varepsilon_r$ 从 1 改成 4，速度减半，时延加倍。若题目已经直接给了实际传播速度，就别再开一次平方根修正它。

### 八、课堂算例　5 英寸微带线，为什么要用有效介电常数

对应《第二章补充 1》第 6、23 页的 **Problem 2: propagation delay**。这里只借用这个算例，计算板上信号多久到达。

![微带线的横截面，电场同时经过空气和板材，返回导体在下方](mw-fig/strip.png)

图中上面窄窄的一条铜带是信号导体，底部宽的一层是参考平面。空气的相对介电常数接近 1，课件举的 FR4 板材约为 4.2。一部分电场经过空气，一部分经过基板。用单一等效值描述这种传播效果，得到**有效相对介电常数（effective relative permittivity）** $\varepsilon_{\rm eff}$。它和几何尺寸有关，不能随意对 1 和 4.2 取算术平均。

课件已经求得 $\varepsilon_{\rm eff}=2.84$。在这道题采用的准 TEM 近似里，先求速度，再把英寸变成米。

$$
\begin{aligned}
v_p&\approx\frac{3.00\times10^8}{\sqrt{2.84}}
=1.7802\times10^8\ \mathrm{m/s},\\
\ell&=5.0\ \mathrm{in}\times0.0254\ \mathrm{m/in}=0.127\ \mathrm m,\\
t_d&=\frac{0.127}{1.7802\times10^8}\ \mathrm s\\
&\approx7.134\times10^{-10}\ \mathrm s
=\boxed{713.4\ \mathrm{ps}}.
\end{aligned}
$$

课件写约 713 ps。末行代数时速度的 $10^8$ 容易漏读，要带上上一行的完整速度。换个方向检查，真空走 12.7 cm 约需 423 ps，乘 $\sqrt{2.84}\approx1.685$，正好落在 713 ps 左右。

### 九、例 4　为什么测返回时间要除以二

现在**只改终端**。让 15 cm 的线在 B 端产生反射。发送端发出一个窄脉冲，经过一段时间又在发送端看见它的第一次回波。速度仍取 20 cm/ns，忽略终端额外处理时间。

A 到 B 走 15 cm，需要 $15/20=0.75$ ns。B 回到 A 又走同样远，因此测到 $1.50$ ns。反过来，若题目只给回波延迟，就解这两行。

$$
\begin{aligned}
t_{\rm round}&=\frac{2\ell}{v_p},\\
\ell&=\frac{v_pt_{\rm round}}{2}\\
&=\frac{20\times1.50}{2}\ \mathrm{cm}=15\ \mathrm{cm}.
\end{aligned}
$$

**看探头的位置。** 在对端看首达，用 one-way delay。在原端看返回，用 round-trip delay。匹配负载没有这次回波，不能凭空给原来的例题加一条返回路径。

### 十、看书时为什么会碰到一半的电压

翻到 Pozar §2.8 *Transients on Transmission Lines*，印刷第 86 页图 2.21。先看 (b) 的横轴 $z$，前沿到 $z=v_pt$。再看 (c)，全线都已改变。教材以 $V_0$ 表示电源电动势，源内阻和接通瞬间线路呈现的阻抗都为 $Z_0$，两者串联分压。

$$
V_{\rm in}=V_0\frac{Z_0}{Z_0+Z_0}=\frac{V_0}{2}.
$$

我们的 1 V 已经是在线路入口测到的量。若要用书上这套相等内阻的电源重做实验，就把电源设成 2 V，入口才是 1 V。英文题要分清 **source voltage** 与 **a 1 V step is launched into the line**。

**本节收束**　画两端，圈出发出与观测时刻，按实际路程列式。算位置用“速度乘已经过去的时间”，算某点的电压则回到发送端查“多久以前”。第 09 节录播 20:48–21:31、21:50–22:11 可听老师从接收端和周围介质解释这个问题。

### 独立练习 1.1　Signal Propagation

这是开课时的自编题。请把四问的起算时刻和单位一起写下。

> A uniform, lossless transmission line is 13.5 cm long and is terminated in a matched load. The propagation velocity is $1.8\times10^8$ m/s.
>
> The line is initially unenergized. At $t=0.20$ ns, a 1 V voltage step is launched into the line at terminal A.
>
> (a) Calculate the one-way propagation delay in picoseconds.
>
> (b) At what time does the voltage step arrive at terminal B?
>
> (c) At $t=0.80$ ns, determine the position of the leading edge, measured from terminal A, and the voltage at terminal B.
>
> (d) If the signal must arrive at terminal B no later than $t=0.80$ ns, determine the maximum allowable length of the transmission line.

## 1.2 频率、周期与波长

保留 10 cm 这根线，也保留每 ns 前进 20 cm 的速度。现在只换信号源。让它从 1 V 开始，平滑下降到 0 V，再降到 −1 V，接着升回来，一遍一遍重复。眼下只研究已经稳定重复的那一段。

上一节你可以盯住一个阶跃的前沿。这次没有唯一的前沿了。怎么办？**给一个波峰做上记号，看看下一个波峰离它有多远。**

### 一、同一个波，为什么能画出两种横坐标

在 A 放一台示波器。第一个波峰出现在 0 ns，下一个出现在 1 ns，再下一个出现在 2 ns。

![上图固定探头看时间，两个峰相隔 1 ns。下图固定时刻看位置，两个峰相隔 20 cm](mw-fig/period.png)

上图只看 A 这一个点。相邻两次相同状态之间最小的正时间间隔叫**周期（period）**，记为 $T$。本例 $T=1$ ns。

下图把时间按停，读取沿线各处电压。一个周期以前发出的波峰已经前进了 20 cm，新波峰恰好在 A。相邻两个同相位点之间的最短正距离叫**波长（wavelength）**，记为 $\lambda$，读作 lambda。为了看到两个完整重复，图中的同种线路向右延长到了 40 cm。

为什么强调“同相位”？正弦波一个周期内两次经过零伏，一次向下、一次向上。这两点读数相等，接下来的变化方向相反。把它们之间的时间当一个周期，结果会少一半。找两个波峰，或者找两次同向过零，最省事。

### 二、从数次数推出三个公式

每隔 $T$ 秒重复一次，$N$ 次完整重复共花 $NT$ 秒。**频率（frequency）**就是次数除以总时间，单位 Hz，即每秒多少次。

$$
f=\frac{N}{NT}=\frac{1}{T},\qquad T=\frac1f.
$$

若每次只花 $10^{-9}$ s，一秒就能完成 $10^9$ 次，即 1 GHz。看见 GHz 和 ns，大多数情况下可以直接用倒数口算。

| 信号频率 | 每个周期耗时 | 一个周期内在本例线上前进的距离 |
|---|---:|---:|
| 10 MHz | 100 ns | 20 m |
| 100 MHz | 10 ns | 2 m |
| 1 GHz | 1 ns | 20 cm |
| 2 GHz | 0.5 ns | 10 cm |
| 10 GHz | 0.1 ns | 2 cm |

两次相邻波峰发出相差一个周期。第二个波峰刚离开 A 时，第一个已经走了 $v_pT$，这就是两峰间距。

$$
\boxed{\lambda=v_pT=\frac{v_p}{f}},\qquad
\boxed{v_p=f\lambda}.
$$

这个关系也可以反着读。每秒有 $f$ 个波峰经过一个点，每个重复单元长 $\lambda$ 米，每秒就推进 $f\lambda$ 米。

### 三、老师为什么说微波从一米到一毫米

第一章课件第 1 页给了两个范围。请把低频端和长波端用一条线连起来。

$$
\begin{aligned}
300\ \mathrm{MHz}&=3\times10^8\ \mathrm{Hz},\\
\lambda_0&=\frac{3\times10^8}{3\times10^8}\ \mathrm m=1\ \mathrm m.
\end{aligned}
$$

高频端的单位是 GHz，先把指数写完整。

$$
\begin{aligned}
300\ \mathrm{GHz}&=300\times10^9=3\times10^{11}\ \mathrm{Hz},\\
\lambda_0&=\frac{3\times10^8}{3\times10^{11}}\ \mathrm m\\
&=10^{-3}\ \mathrm m=1\ \mathrm{mm}.
\end{aligned}
$$

下标 0 特指自由空间。频率增大 1000 倍，波长缩为千分之一。考试如果让你换算自由空间波长，用下面一行很快。

$$
\begin{aligned}
\lambda_0(\mathrm{cm})&=\frac{30}{f(\mathrm{GHz})},\\
\lambda_0(\mathrm{mm})&=\frac{300}{f(\mathrm{GHz})}.
\end{aligned}
$$

这里括号表示按指定单位取数值。分子 30 来自真空中每 ns 走 30 cm。换到本例的线上，分子变成 20。

> **老师与教材的范围有一处差别。** 本班课件第 1 页采用 300 MHz–300 GHz，真空中对应 1 m–1 mm。Pozar §1.1 印刷第 1 页对 microwave 常用 3–300 GHz，对应 10 cm–1 mm。两处对名称的约定不同，波长计算完全一致。问本班定义就按课件答，若题目明确指定另一范围，先写出所用口径。

### 四、例 1　2.4 GHz 的信号进入板子，什么改变了

> A 2.4 GHz sinusoid travels along a uniform line with an effective relative permittivity of 2.25. Find its period, free-space wavelength and wavelength on the line.

自编题。题目同时出现 **free-space** 和 **on the line**，说明要在两个环境里分别计算。假设常规非磁性准 TEM 线，损耗与色散可忽略。

第一问只要看信号源多久重复一次。

$$
T=\frac1{2.4\times10^9}\ \mathrm s
=0.4167\ \mathrm{ns}=416.7\ \mathrm{ps}.
$$

第二问用光速。

$$
\lambda_0=\frac{30}{2.4}\ \mathrm{cm}=12.5\ \mathrm{cm}.
$$

第三问先根据板材求实际传播速度。

$$
v_p=\frac{c}{\sqrt{2.25}}=\frac{c}{1.5}
=20\ \mathrm{cm/ns}.
$$

于是

$$
\lambda_{\rm line}=v_pT=20\times0.4167\ \mathrm{cm}
\approx8.33\ \mathrm{cm}.
$$

用比值复核，$12.5/1.5=8.33$ cm。波峰间距缩短，依然每隔 416.7 ps 出现一次。在线性、参数不随时间变化的介质交界处，稳态激励的频率由源决定。若交界两边每秒振动的次数不同，就无法让相应的界面条件在每一时刻都满足。

### 五、例 2　反过来，用两张图识别材料

给你两份测量结果。一台示波器看到相邻波峰相差 0.20 ns，空间扫描看到相邻同向过零点相距 3.0 cm。已知这是均匀、非磁性、无损介质中的平面波。求频率、速度和相对介电常数。

第一份测量给 $T$，第二份给 $\lambda$。把这两句话写在草稿上，后面就顺了。

$$
\begin{aligned}
f&=1/(0.20\ \mathrm{ns})=5.0\ \mathrm{GHz},\\
v_p&=(3.0\ \mathrm{cm})/(0.20\ \mathrm{ns})=15\ \mathrm{cm/ns},\\
\sqrt{\varepsilon_r}&=c/v_p=30/15=2,\\
\varepsilon_r&=2^2=\boxed{4}.
\end{aligned}
$$

最后一步必须平方。把结果 4 代回速度公式，$30/\sqrt4=15$ cm/ns，恰好回到实测值。

如果只告诉你两处的电压在同一时刻恰好等于零，能直接把它们的间距当波长吗？不能。可能是相邻反向过零，也可能中间还有许多个周期没有采到。测量条件中的 **adjacent** 和 **same direction** 都有作用。

### 六、把字母频段读成一条刻度尺

老师在第 02 节让同学把字母与上下限对应起来。以下按课件第 2 页 *Approximate Band Designations* 抄核。先看大范围，再读字母频段。字母表里有重叠，不能把后一个频带的起点一律当作前一个频带的终点。

| 频段 | 课件近似范围 | 方便你反查的例子 |
|---|---:|---|
| MF · Medium Frequency | 300 kHz–3 MHz | 1 MHz |
| HF · High Frequency | 3–30 MHz | 10 MHz |
| VHF · Very High Frequency | 30–300 MHz | 100 MHz |
| UHF · Ultra High Frequency | 300 MHz–3 GHz | 900 MHz |
| L | 1–2 GHz | 1.5 GHz |
| S | 2–4 GHz | 2.4 GHz |
| C | 4–8 GHz | 6.3 GHz |
| X | 8–12 GHz | 10 GHz |
| Ku | 12–18 GHz | 15 GHz |
| K | 18–26 GHz | 24 GHz |
| Ka | 26–40 GHz | 30 GHz |
| U | 40–60 GHz | 45 GHz |
| V | 50–75 GHz | 55 GHz 同时也落在 U |
| E | 60–90 GHz | 70 GHz 同时也落在 V |
| W | 75–110 GHz | 80 GHz 同时也落在 E |
| F | 90–140 GHz | 100 GHz 同时也落在 W |

前四个字母 L、S、C、X 对着念五个数字 **1、2、4、8、12**。再把 Ku、K、Ka 接在后面，补上 **18、26、40**。最后五个重叠区间改用图记。

![按课件端点画出的两段频率尺，低段首尾衔接，高段相互重叠](mw-fig/bands.png)

举个英文问法。*Which band or bands include a free-space wavelength of 3.75 mm?* 看到 **or bands**，允许多选。先反算 $f=300/3.75=80$ GHz，再拿 80 分别和 E 的 60–90、W 的 75–110 比，两个都包含。若恰好为 8 GHz，可写“at the C/X boundary”，再按题目指定的边界约定归类。

**本节收束**　时间图找 $T$，空间图找 $\lambda$。只有自由空间才直接用 $c/f$。频率和波长反向变化。波段代号是工程命名，U 与 UHF 也要分开读。

回查第一章课件第 1–2 页，Pozar 第 1–2 页 §1.1、图 1.1，第 16–17 页式 (1.47)–(1.48)。第 02 节 23:28、27:33、39:59 附近可听范围、字母带与反向提问。

### 独立练习 1.2　Reading a wave

自编题。*At a fixed point, two successive positive peaks are 125 ps apart. In a snapshot, adjacent peaks are 18.75 mm apart.* 先求频率、相速度、自由空间波长。再假设介质均匀非磁性且无损，反推 $\varepsilon_r$。最后试着用英文说明这个频率在课件频段表中的位置。

## 1.3 从相位差到电长度，什么时候能把一根线当作一个节点

你已经知道 10 cm 这段路要走 0.50 ns。现在有两个同学争论。一个说“半纳秒那么短，肯定可以忽略”。另一个说“只要有延迟就一定要按传输线算”。我们不凭感觉选边。先给两端各放一个探头，再改变信号频率。

### 一、把“慢了半纳秒”换成“落后多少度”

**相位（phase）**表示正弦信号在一轮变化中走到了哪里。以余弦波为例，让它从最高点开始。想象一个长度为 1 的指针匀速逆时针转动，电压读数取它在水平轴上的投影。

| 自开始经过的时间 | 转过的角度 | 弧度 | 余弦值 | 下一瞬间的趋势 |
|---|---:|---:|---:|---|
| 0 | 0° | 0 | 1 | 开始下降 |
| $T/4$ | 90° | $\pi/2$ | 0 | 继续下降 |
| $T/2$ | 180° | $\pi$ | −1 | 开始上升 |
| $3T/4$ | 270° | $3\pi/2$ | 0 | 继续上升 |
| $T$ | 360° | $2\pi$ | 1 | 下一轮开始 |

角度和弧度只是两种刻度。一圈的弧长是 $2\pi r$，把弧长除以半径 $r$，就是 $2\pi$ 弧度。由此 $180^\circ=\pi$ rad。计算器算 $\cos 60^\circ$ 要选 DEG，算 $\cos(\pi/3)$ 要选 RAD，两次都该得 0.5。

一个周期转一圈，$t_d$ 占一圈的 $t_d/T$，故在这段时间内转过的正角度为

$$
\theta_{\rm deg}=360^\circ\frac{t_d}{T}=360^\circ ft_d.
$$

让 A 端发出 1 GHz 的正弦波，$T=1$ ns。B 看到的是半个周期前的 A，因而落后 $360^\circ\times0.50/1=180^\circ$。如果 A 现在在最高点 $+1$ V，B 恰好在最低点 $-1$ V。这里电压相对于同一参考导体，正弦波可正可负。

### 二、为什么正向传播，公式里却出现负号

一秒转 $f$ 圈，一圈 $2\pi$ rad。每秒转过的弧度为**角频率（angular frequency）** $\omega=2\pi f$，单位 rad/s。设峰值为 $V_m$，初相为 $\phi_0$。发送端波形为

$$
V_A(t)=V_m\cos(\omega t+\phi_0).
$$

沿用上一节的延迟公式。先把所有的 $t$ 换成 $t-x/v_p$，再展开括号。

$$
\begin{aligned}
V(x,t)&=V_A\!\left(t-\frac{x}{v_p}\right)\\
&=V_m\cos\!\left[\omega\left(t-\frac{x}{v_p}\right)+\phi_0\right]\\
&=V_m\cos\!\left(\omega t-\frac{\omega}{v_p}x+\phi_0\right).
\end{aligned}
$$

$\omega/v_p$ 的单位是 $(\mathrm{rad/s})/(\mathrm{m/s})=\mathrm{rad/m}$。它说明每向前走一米，相位会少多少弧度。把它叫作**相位常数（phase constant）** $\beta$。

$$
\beta=\frac{\omega}{v_p}=\frac{2\pi f}{f\lambda}
=\frac{2\pi}{\lambda}.
$$

于是正向行波的形式是

$$
\boxed{V(x,t)=V_m\cos(\omega t-\beta x+\phi_0)}.
$$

怎样独立判断它向哪边走？盯住一个波峰，需要让括号里的角度保持不变。时间增加 $\Delta t$ 后，位置得增加 $\Delta x$，使 $\omega\Delta t-\beta\Delta x=0$。解得 $\Delta x/\Delta t=+\omega/\beta$。因此它向 $+x$ 走。若写成 $\omega t+\beta x$，同理会得到负速度，波峰向 $-x$ 走。

### 三、电长度和相移到底差不差一个负号

**电长度（electrical length）**用波长或相位量出这一段物理长度。在很多题里它写成正的 $\theta=\beta\ell$。同一段长度可以有三种等价读法。

$$
\begin{aligned}
\frac{\ell}{\lambda}&=ft_d,\\
\theta&=\frac{2\pi\ell}{\lambda}=\omega t_d,\\
\theta_{\rm deg}&=360^\circ\frac{\ell}{\lambda}.
\end{aligned}
$$

第一项告诉你占了几圈，第二项给弧度，第三项给度数。对沿 $+x$ 传播的这一列波，固定时刻在 A 和 B 各读一次括号里的相位。

$$
\begin{aligned}
\phi_A&=\omega t+\phi_0,\\
\phi_B&=\omega t-\beta\ell+\phi_0,\\
\Delta\phi_{B-A}&=\phi_B-\phi_A=-\beta\ell=-\theta.
\end{aligned}
$$

所以，写“电长度为 $90^\circ$”“B 滞后 A $90^\circ$”“B 相对于 A 的相移为 $-90^\circ$”三句话，可以描述同一件事。若题目只写 **phase shift between**，把相减顺序和谁滞后谁都写出来最稳妥。

### 四、例 1　同一条 10 cm 线，换四个频率

速度按 20 cm/ns，忽略衰减和反射。先统一算时延 $t_d=10/20=0.50$ ns。设观察的一刻 A 在正峰值 $1$ V。

| $f$ | 线内波长 | $\ell/\lambda$ | 电长度 | 该时刻 B 读数 |
|---|---:|---:|---:|---:|
| 10 MHz | 20 m | 0.005 | 1.8° | 约 0.9995 V |
| 100 MHz | 2 m | 0.05 | 18° | 约 0.9511 V |
| 1 GHz | 20 cm | 0.50 | 180° | −1 V |
| 2 GHz | 10 cm | 1.00 | 360° | 1 V |

以 100 MHz 这一行为例，$100\ \mathrm{MHz}=0.1\ \mathrm{GHz}$，故 $\lambda=20/0.1=200$ cm。线长只占 $10/200=0.05$ 圈，电长度 $360^\circ\times0.05=18^\circ$。A 此时相位取零，B 的瞬时读数为 $\cos(-18^\circ)\ \mathrm V$。

![同一时刻沿线四种频率的电压。2 GHz 时两个端点同为正峰，线中间却是负峰](mw-fig/phase.png)

特别看最后一行。两端正好相等，能不能把整条线涂成一个等电位节点？走到中间 $x=5$ cm，已经跨过半个波长，此处为 $-1$ V。两个端点碰巧相同，里面还有一整圈变化。把信号源突然关掉，B 也要再过 0.50 ns 才知道。

还有一个隐蔽的误会。100 MHz 时表中的 0.9511 V 是**这一时刻**的读数。两端各自的峰值依然都是 1 V。仅凭一张瞬时照片，不能断言传输损耗为 4.89%。

### 五、集总与分布，真正舍掉的是什么

电阻、电容、电感画成一个元件时，我们通常只给它一个电压和一个电流随时间的函数，不追踪内部每一点的变化。这种处理叫**集总参数模型（lumped model）**。

假如一根线的前端已经充上电，后端还没有，整根线的电场和磁场就无法用同一个数描述了。把它分成很短的段，每段可以储存电场能量和磁场能量，还可能耗散能量。相邻段有自己的电压和电流。让分段越来越细，就得到**分布参数模型（distributed model）**，未知量变成 $V(x,t)$ 和 $I(x,t)$。

![一条互连先当成单节点，再分成多个存储电场和磁场能量的极短小段](mw-fig/lumped.png)

想象一条 1 m 的线，每米电容 100 pF，每米电感 250 nH。切出 1 cm，长度只占 0.01 m，这一小段相应有 $100\times0.01=1$ pF 和 $250\times0.01=2.5$ nH。电容体现在导体之间，电感与沿线电流建立的磁场有关。把同样的总电容全塞到末端，会丢掉“哪里先响应、哪里后响应”的信息。

当各处相位变化小到满足任务要求时，可以忽略空间变化。即便如此，必要的总电阻或总电容仍可能需要保留。判断能否用一个元件表示，以及能否直接用一根理想短线替掉它，是两层近似。

### 六、例 2　给定容许相位差，反求最长线长

> A 500 MHz sinusoid propagates at $2.0\times10^8$ m/s. The unwrapped phase lag along the interconnect must not exceed $5^\circ$. Find the maximum trace length.

自编设计题。**unwrapped** 表示相位沿路径连续累计，不能减去整圈再判断。题目把“足够小”具体化成 5°。先求一整圈的长度。

$$
\lambda=\frac{2.0\times10^8}{5.0\times10^8}\ \mathrm m=0.40\ \mathrm m.
$$

一整圈 360°，最多能用 $5/360$ 圈。列不等式。

$$
\begin{aligned}
360^\circ\frac{\ell}{\lambda}&\le 5^\circ,\\
\ell&\le\frac5{360}\times0.40\ \mathrm m\\
&=0.00556\ \mathrm m\approx\boxed{5.56\ \mathrm{mm}}.
\end{aligned}
$$

复核。500 MHz 的周期为 2 ns，5° 对应 $2\times5/360=0.02778$ ns。乘每 ns 的 20 cm 得 0.556 cm。两条路算到了同一点。若实际加工只能精确到 0.1 mm，严格不超限时应向下选 5.5 mm。

有人会记一条经验“短于 $\lambda/10$ 就够短”。把 $\ell=\lambda/10$ 放进公式，累计相位已经有 36°。它可作粗筛，本题的 5° 要求显然更严。没有给定容差时，说明自己采用的近似和得到的相位大小，不要把经验分界写成物理突变。

### 七、例 3　已知测得 90° 滞后，能唯一确定线长吗

已知频率 1 GHz、线内波长 20 cm，相位仪只显示一圈内的读数。读到 B 滞后 A 90°。

最短线长是 $20\times90/360=5$ cm。再加一个波长，25 cm 的累计滞后是 450°，仪器仍显示 90°。45 cm 也一样。写成通式为

$$
\ell=\left(\frac14+n\right)\lambda,\qquad n=0,1,2,\ldots
$$

题目如果再加 **the line is shorter than one wavelength**，就只剩 5 cm。换成“传播时延测得 1.25 ns”，就可从 $20\times1.25=25$ cm 判定 $n=1$。相位读数丢掉的整圈，被另一次独立测量找了回来。

**本节收束**　正弦稳态先找线内波长，再看 $\ell/\lambda$ 和题给容差。电长度通常报正数，有符号相移先写相减顺序。已知两端同相仍需检查中间的状态。

回查第一章课件第 4–5 页，第 03 节 24:10–24:27 的短线讨论，Pozar 第 16–17 页式 (1.46)–(1.48)，第 48–49 页 §2.1 开头与图 2.1。

### 独立练习 1.3　Electrical length

自编题。*A 30 mm trace carries a 1.5 GHz sinusoid. Its phase velocity is $1.8\times10^8$ m/s. Neglect reflected waves.* 求线内波长、电长度、$\phi_B-\phi_A$。若只能容许 12° 的累计相位滞后，线长最多多少？若相位仪只显示一圈内的相位，再举出另一条显示相同读数的线长。

## 1.4 只有 10 MHz 的时钟，为什么要分析几个 GHz

换一块数字电路板。时钟频率 10 MHz，走线 10 cm，传播速度 20 cm/ns。刚才算过，10 MHz 的正弦波在上面只有 1.8° 电长度。现在工程师却打算用传输线模型。是谁算错了吗？

把示波器的时基放大，先看一整轮，再放大到左侧的上升沿。你会发现“每隔多久来一次”和“每次变化多快”是两个独立的问题。

### 一、先读懂课件第 3 页的梯形波

实际电压从低到高需要时间。把近似直线的上升段、平顶和下降段拼起来，就得到**梯形脉冲（trapezoidal pulse）**。若它周期重复，我们用四个时间描述它。

![梯形波的周期、半高宽和两个边沿，局部放大 50 ps 的上升过程](mw-fig/edge.png)

| 记号 | 英文 | 用两支游标放在哪里 |
|---|---|---|
| $T$ | period | 相邻两次上升沿的同一高度，例如均为 50% |
| $\tau$ | pulse width | 同一个脉冲前后两次经过一半幅度的位置 |
| $\tau_r$ | rise time | 课件理想斜坡从底到顶的时间 |
| $\tau_f$ | fall time | 从顶到底的时间 |

以 10 MHz、占空比 50% 为例，$T=100$ ns，半高处量得 $\tau=50$ ns。假如 $\tau_r=50$ ps，也就是 0.05 ns，那么一轮里只用了

$$
\frac{0.05}{100}=0.0005=0.05\%
$$

的时间完成这次上升。用一张显示完整周期的截图看，0.05% 宽的小斜边几乎像竖线。把这个角放大 2000 倍，两支游标才容易放准。

### 二、先别碰频谱，直接看导线两端

假设起始为 0 V，输入端从 $t=0$ 线性上升到 1 V，共用 50 ps。上一节的线从 A 走到 B 要 500 ps。把两个数写在同一条时间轴上。

| 时刻 | A 端发生什么 | B 端发生什么 |
|---|---|---|
| 25 ps | 正好升到 0.5 V | 仍是 0 V |
| 50 ps | 刚到 1 V | 仍是 0 V |
| 250 ps | 保持 1 V | 仍是 0 V |
| 500 ps | 保持 1 V | 开始上升 |
| 525 ps | 保持 1 V | 升到 0.5 V |
| 550 ps | 保持 1 V | 到达 1 V |

在匹配无失真近似下，B 的上升时间依旧是 50 ps，只是整个过程延后了 500 ps。上升沿在空间占多长？

$$
\begin{aligned}
\ell_{\rm edge}&=v_p\tau_r\\
&=(0.20\ \mathrm{mm/ps})(50\ \mathrm{ps})\\
&=10\ \mathrm{mm}.
\end{aligned}
$$

当斜坡的尾端刚离开 A，最前面只走了 1 cm。整条线有 10 cm，完全可以容纳一整段高电平、一段斜坡和一段尚未改变的低电平。

比较下面两个无量纲的数。

$$
\frac{t_d}{T}=\frac{0.50}{100}=0.005,\qquad
\frac{t_d}{\tau_r}=\frac{500}{50}=10.
$$

前一个数小，说明相对时钟的重复周期，延迟只占很小一段。后一个数大，说明相对上升过程，延迟长得足以让两端处于完全不同的状态。现在就能回答开头的问题了。

### 三、从“波形尖锐”走到“需要高频成分”

让一条低频正弦波单独工作，它只能慢慢地弯上来、再弯下去。若想在很短的时间内迅速抬高电压，又要让后面一大段几乎不动，就要叠加不同频率、大小和相位的正弦分量。

对严格重复的周期波，可能出现的谱线频率为 $f_n=n/T$，$n=1,2,3,\ldots$。第一根基频在 10 MHz，后面可以有 20、30、40 MHz 等整数倍的频率。某些谱线会因波形对称而恰好消失。例如半波对称的交流部分没有偶次谐波。

把每根谱线的幅度画成一根竖线，再用一条平滑的上边界估计这些竖线总体下降得多快，这条边界就叫**频谱包络（spectral envelope）**。第一章课件第 3 页下图画的是分段直线近似。

![梯形脉冲幅度包络的两处转折，斜率依次为 0、负 20、负 40 dB 每十倍频程](mw-fig/spectrum.png)

读图从左到右。横轴按频率的倍数排布，纵轴看幅度的分贝值。

- 第一段，频率还低，近似上界平坦。
- 第二段，频率放大 10 倍，包络幅度大约变为原来的 $1/10$。
- 第三段，频率再放大 10 倍，包络幅度大约变为原来的 $1/100$。

为什么图上标的是 −20 和 −40？幅度比用 $20\log_{10}(A_2/A_1)$。代入 $1/10$ 得 $-20$ dB，代入 $1/100$ 得 $-40$ dB。**per decade** 指频率变为原来的 10 倍。若横轴从 1 GHz 到 2 GHz，只翻了一倍，不能直接减 20 dB。

### 四、推导补讲　公式里的 π 从哪里来

先从一个宽度为 $a$ 的平顶脉冲开始。我们只比较不同频率的相对大小，所以把零频处归一成 1。傅里叶分析在问“这段信号里，一种给定的振动能留下多少”。把 $-a/2$ 到 $a/2$ 上的复指数加起来并除以宽度。积分时把 $f$ 当常数，指数对 $t$ 求导会多出 $-j2\pi f$，所以求原函数时除以它。代上下限得到

$$
\begin{aligned}
F_a(f)&=\frac{1}{a}\int_{-a/2}^{a/2}e^{-j2\pi ft}\,dt\\
&=\frac{e^{j\pi fa}-e^{-j\pi fa}}{j2\pi fa}\\
&=\frac{\sin(\pi fa)}{\pi fa}.
\end{aligned}
$$

这里 $j^2=-1$，最后一步用了 $e^{ju}-e^{-ju}=2j\sin u$，1.8 会把这种写法再展开。若暂时没学过傅里叶变换，先接着看右边这个分式即可。$f=0$ 时按极限取 1。

当 $u=\pi fa$ 很小时，$\sin u\approx u$，分式约为 1。当 $u$ 很大，分子绝对值最大为 1，所以幅度上界按 $1/(\pi fa)$ 下降。用两段简单的估计，找它们的交点。

$$
1=\frac{1}{\pi fa}
\quad\Longrightarrow\quad f=\frac{1}{\pi a}.
$$

一个上升和下降都为 $\tau_r$、半高宽为 $\tau$ 的对称梯形，可以这样造出来。先画宽为 $\tau$ 的矩形，再拿宽为 $\tau_r$ 的小窗口滑过去，每次取窗口内的平均值。刚碰到矩形，重叠长度匀速增加，因而形成上升斜坡。窗口完全落入矩形，得到平顶。滑出时形成下降斜坡。

这种滑动平均是一次卷积。频域里相应的两个因子相乘。略去幅度常数，形状为

$$
\left|\frac{\sin(\pi f\tau)}{\pi f\tau}\right|
\left|\frac{\sin(\pi f\tau_r)}{\pi f\tau_r}\right|.
$$

当 $\tau>\tau_r$，第一个因子先开始下降，第二个随后开始下降。于是依次出现近似常数、$1/f$、$1/f^2$ 三段。周期重复时只在前面说的谐波位置取样。课件把较高的那个转折称为 upper cutoff frequency。

$$
f_1\approx\frac{1}{\pi\tau},\qquad
\boxed{f_{\rm cutoff}\approx\frac{1}{\pi\tau_r}}.
$$

这个推导还解释了三个常见误会。第一，$\sin(\pi fa)$ 的第一个非零频率零点在 $1/a$，与包络折点不同。第二，越过折点以后幅度继续快速下降，通常还有能量。第三，这里没要求功率恰好减半，所以不能把这个折点一律当作仪器的 −3 dB 带宽。

### 五、课件原例　50 ps 和约 6.3 GHz

按老师第 3 页的定义，$\tau_r=50\ \mathrm{ps}$。第一行先把单位写成秒。

$$
\begin{aligned}
\tau_r&=50\times10^{-12}\ \mathrm s=5.0\times10^{-11}\ \mathrm s,\\
\pi\tau_r&\approx1.5708\times10^{-10}\ \mathrm s,\\
f_{\rm cutoff}&\approx\frac{1}{1.5708\times10^{-10}}\ \mathrm{Hz}\\
&=6.3662\times10^9\ \mathrm{Hz}\approx\boxed{6.37\ \mathrm{GHz}}.
\end{aligned}
$$

课件标的是约 6.3 GHz。保留计算值再按需要取近似即可。老师接着问波段，在第 2 页找到 4–8 GHz，就能回答 **C band**。如果把 6.37 GHz 代入线内波长，得到 $20/6.37\approx3.14$ cm。10 cm 的走线对于这个频率已经超过 3 个波长。

这里的 6.37 GHz 是包络转折的估计。10 MHz 时钟只在谐波点上有谱线，即使转折频率本身没有一根谱线，也不影响读图。

### 六、变式　数据手册写的是 10% 到 90%，还能直接代吗

某自编题给出一段理想线性上升沿，从 0.1 V 到 0.9 V 用了 40 ps，低电平 0 V，高电平 1 V。要用老师的整段梯形斜坡定义求折点。

线性意味着上升相同电压所花的时间相同。0.1 V 到 0.9 V 占整个电压范围的 80%，所以

$$
0.8\tau_r=40\ \mathrm{ps}
\quad\Longrightarrow\quad
\tau_r=50\ \mathrm{ps}.
$$

再代课件公式，仍为约 6.37 GHz。若直接代 40 ps，会算出 7.96 GHz。两种数值差异出现在定义，不在计算器。对指数上升沿，不能套用这个 0.8，必须使用题目提供的具体模型。

再反着问。若要求按该模型估算的上转折频率不高于 4 GHz，整段上升时间至少多长？设 $\tau_r>0$，不等式两边乘正数，方向不变。

$$
\begin{aligned}
\frac1{\pi\tau_r}&\le4\times10^9,\\
1&\le4\times10^9\pi\tau_r,\\
\tau_r&\ge79.58\ \mathrm{ps}.
\end{aligned}
$$

直觉复核，想让高频成分少一点，就得让变化慢一点。“至少”和“至多”不能颠倒。

**本节收束**　看到数字信号，分别圈出时钟周期、脉宽和边沿时间。问路径上能否同步变化，比较 $t_d$ 与边沿时间。问课件包络上转折，找 $\tau_r$ 的定义。问时钟重复多快，回到 $1/T$。

回查第一章课件第 3–4 页。第 03 节 15:52 起读包络，17:57–18:25 代 50 ps，19:26 附近联系波段。上述分式与滑动平均为推导补讲，按对称线性梯形的条件使用。

### 独立练习 1.4　Slow clock, fast edges

自编题。*A 20 MHz clock has symmetric linear edges with a full rise time of 80 ps. It drives a 6 cm matched trace at $1.5\times10^8$ m/s.* 求周期、时延、$t_d/T$、$t_d/\tau_r$、上转折频率与课件波段。再将时钟改到 5 MHz，边沿不变。哪些答案跟着改？用一句话解释。

## 1.5 从场到电路，电压、电流和功率从哪里来

刚才我们把微带线的铜带和下面的参考平面画了出来。如果你把它交给电磁场仿真软件，软件能告诉你铜带左边、右边、上方、下方，每一个位置的场有多强、指向哪里。可是拿着万用表和示波器的工程师通常问的是另外几个问题。

这个端口有几伏？有多少安培的电流？能送出几瓦？负载呈现多少欧姆？

本班课件第 5 页说的 **terminal quantities**，就是这样的端口量。本节试着从一幅场分布图里把这些读数取出来。

### 一、先给电场箭头配上数字

电场强度 $\mathbf E$ 带方向。在一个地方放很小的正试探电荷，它所受电场力的方向就是电场方向。单位 V/m 可以读成“沿场方向每走一米，电势下降多少伏”，这句话在静电或合适的横截面电压定义下使用。

设两块足够宽的平行金属板间距 $d=0.5$ mm，上板为正，下板为参考。中间电场均匀向下，大小为 2000 V/m。忽略边缘弯曲。

![上下两块导体之间取一条向下的积分路径，右侧显示相同路径上的分段电压降](mw-fig/plates.png)

把 0.5 mm 分成 5 段，每段 0.1 mm。每走一段，沿路径方向的场贡献

$$
2000\ \mathrm{V/m}\times0.1\times10^{-3}\ \mathrm m=0.20\ \mathrm V.
$$

五段加起来是 1 V。这正是上板相对下板的电压。若场不均匀，就在每一小段用当地的场，分别乘小段长度再求和。段数越来越多，就是**线积分（line integral）**。

$$
V_{\rm top}-V_{\rm bottom}
=\int_{\rm top}^{\rm bottom}\mathbf E\cdot d\boldsymbol\ell.
$$

这里的点号叫点积。$\mathbf E\cdot d\boldsymbol\ell=E\,d\ell\cos\alpha$，$\alpha$ 为场与行进方向的夹角。顺着箭头走，$\cos0^\circ=1$。横着走，$\cos90^\circ=0$。倒着走，$\cos180^\circ=-1$。这就是换两支表笔时读数会反号的原因。

**成立条件要记住。** 静电场中两点间的积分与路径无关。理想 TEM 线中可在同一横截面上定义两导体间电压，微带线常采用准 TEM 近似。任意时变磁通穿过两条测量路径围成的面时，换条路可能使读数不同。1.7 的法拉第定律会算出这个差别。

### 二、从每平方米多少安培到导线中流过多少安培

**电流密度（current density）** $\mathbf J$ 的单位为 $\mathrm{A/m^2}$。把它想成穿过一个很小截面的电流除以面积。要数通过整块截面的电流，就把每一小块的贡献相加。

$$
I=\int_S\mathbf J\cdot\hat{\mathbf n}\,dS.
$$

$\hat{\mathbf n}$ 是你给截面选定的单位法向量，也就是垂直于截面的正方向。$dS$ 是一小块面积。这里数的是穿过去的分量。

**例 1（自编）**　一条铜带的横截面宽 0.50 mm、厚 0.020 mm，传导电流密度近似均匀，沿截面正法向为 $2.0\times10^6\ \mathrm{A/m^2}$。算电流。

$$
\begin{aligned}
S&=(0.50\times10^{-3})(0.020\times10^{-3})\ \mathrm{m^2}\\
&=1.0\times10^{-8}\ \mathrm{m^2},\\
I&=JS=2.0\times10^6\times10^{-8}\ \mathrm A\\
&=0.020\ \mathrm A=20\ \mathrm{mA}.
\end{aligned}
$$

面积换单位要平方。$1\ \mathrm{mm^2}=10^{-6}\ \mathrm{m^2}$。如果把截面正方向反过来，读数变为 −20 mA。若高频下电流挤在表面、密度严重不均，就应分区积分，不能取某个点上的最大值乘整个面积。

另一条路是看导线周围的磁场 $\mathbf H$。在准静态、所选面上的位移电流可忽略时，沿包围导线的一圈把切向磁场加起来，可以得到圈住的电流。为什么还要附加这个条件？下一节会拿一只电容来检验。

### 三、能量从哪里穿过去

**功率（power）**表示每秒传递或转换的能量。先从电路端看。电荷 $dq$ 在电压 $v$ 下转移能量 $dW=v\,dq$。两边除以时间 $dt$，利用 $i=dq/dt$，得到

$$
p(t)=\frac{dW}{dt}=v(t)i(t).
$$

规定电流流入电压正端时，$p>0$ 表示这个器件正在吸收能量。一只电阻端电压为 1 V、电流为 20 mA，吸收 $1\times0.020=20$ mW。若恒定 3 s，能量为 $0.020\times3=0.060$ J。瓦和焦耳之间就差这一段时间。

从空间看，描述能流的是**坡印廷矢量（Poynting vector）**。

$$
\mathbf S=\mathbf E\times\mathbf H,\qquad
P=\int_A\mathbf S\cdot\hat{\mathbf n}\,dA.
$$

$\mathbf S$ 的单位由 $(\mathrm{V/m})(\mathrm{A/m})=\mathrm{W/m^2}$ 得到。先看每平方米穿过多少瓦，再把所有小块相加。式子里的叉号叫叉积，$\mathbf E\times\mathbf H$ 的大小是 $EH\sin\alpha$，方向垂直于两者，按右手定则确定。把右手四指从第一个向量较小角度地转向第二个，大拇指指向结果。

记住三组循环关系便能处理直角坐标题。

$$
\hat{\mathbf x}\times\hat{\mathbf y}=\hat{\mathbf z},\quad
\hat{\mathbf y}\times\hat{\mathbf z}=\hat{\mathbf x},\quad
\hat{\mathbf z}\times\hat{\mathbf x}=\hat{\mathbf y}.
$$

交换顺序，符号取反。同向或反向的两个向量，叉积为零。点积得到一个数，适合问“沿着某方向有多少”。叉积得到一个有方向的量，适合问“能量往哪儿走”。

### 四、例 2　同一份功率，用场和电路各算一次

用一条理想宽平行板线做实验。板宽 $w=10$ mm，板间距 $d=0.50$ mm。取某一瞬间，均匀电场向下 $E=2000$ V/m，磁场沿板宽方向 $H=8$ A/m，两者互相垂直，能量沿线向前。假设板外场相互抵消，忽略边缘效应，只有一个向前的 TEM 波。

**场的算法。** 用与传播方向垂直的截面，上面每平方米穿过的瞬时功率为 $EH$。

$$
\begin{aligned}
S&=2000\times8=16000\ \mathrm{W/m^2},\\
A&=wd=0.010\times0.00050\ \mathrm{m^2}\\
&=5.0\times10^{-6}\ \mathrm{m^2},\\
P&=SA=(16000)(5.0\times10^{-6})\ \mathrm W\\
&=0.080\ \mathrm W.
\end{aligned}
$$

**电路的算法。** 在理想宽板模型中，导体表面每米宽度的电流等于板间切向 $H$。可以沿导体截面围一个贴着表面的窄长矩形，长边分别在板内与板外。理想导体内部场为零，短边缩得很短，只有板间那条长边贡献 $Hw$。在 1.7 你会看到这就是安培环路定律的应用。

$$
\begin{aligned}
V&=Ed=2000\times0.00050=1.0\ \mathrm V,\\
I&=Hw=8\times0.010=0.080\ \mathrm A,\\
p&=VI=1.0\times0.080=0.080\ \mathrm W.
\end{aligned}
$$

答案一致。把符号拼回去看得更清楚，$(Ed)(Hw)=(EH)(wd)$。左边把场归成端口量，右边把能流密度积过截面。两次都在算这 80 mW。

### 五、都是欧姆，为什么两个比值不一样

继续用上例。对这列单向波，取幅值比有

$$
\begin{aligned}
\frac{E}{H}&=\frac{2000}{8}=250\ \Omega,\\
\frac{V}{I}&=\frac{1.0}{0.080}=12.5\ \Omega.
\end{aligned}
$$

前一个是这列波的**波阻抗（wave impedance）**，后一个是这条线的**特性阻抗（characteristic impedance）** $Z_0$。平行板例子给出 $Z_0=(E/H)(d/w)$，多了一个几何比例。把板宽加倍，保持介质和板间距，场的比值不变，$Z_0$ 变成一半。第三个常见量是终端实际接上的**负载阻抗（load impedance）** $Z_L$，它由负载决定。

看到 $\Omega$ 时，要看分子、分母分别在哪儿取。若同时存在反射，端口总电压与总电流的相量之比也未必等于 $Z_0$。

### 六、为什么要研究微波，课堂上的三个名字有什么关系

第一章课件第 6–8 页把这件事放在了工程背景里。每个应用都可以从尺度或能量找切入点。

- **天线和通信。** 同一物理口径装得下的波长数随频率升高而增多。在口径效率等条件相近时，较短波长可以带来更高的天线增益。卫星、地面链路和无线网络还关心可用带宽。
- **感知与能量。** 雷达、遥感关注传播和收到的信号。课件还列出诊断、治疗和加热等应用。目标和材料对不同频率的响应各有差异，不应把某个应用的趋势当成无条件的定律。
- **高速电路与芯片。** 铜带和参考平面构成能传输电磁能量的结构，边沿越快，越容易暴露沿线的延时与场分布问题。

举个带宽的数字例子。绝对带宽 $B=f_H-f_L$，相对带宽 $B/f_c$，其中 $f_c$ 是中心频率。若两个系统都可用 10% 相对带宽，中心为 1 GHz 时绝对带宽 100 MHz，中心为 10 GHz 时绝对带宽 1 GHz。增加十倍的是绝对带宽。不能从载频变高直接断定相对带宽也增加。

按课件的历史线索，Maxwell 在 1873 年出版的著作中系统论述电磁理论，Heaviside 等人用向量方法整理出更便于计算的形式，Hertz 通过实验验证电磁波的存在。课件第 7 页还提到二战时期雷达应用带来的推动，以及固态器件、集成电路、计算机辅助设计和无线通信等后续发展。想看实验器材，翻 Pozar 第 5 页图 1.2。

**本节收束**　沿路径加电场，得到所定义的电压。穿过截面加电流密度，得到电流。穿过截面加能流密度，得到功率。每次动笔先标明路径、正方向与近似。

回查课件第 5–8 页，录播第 03 节 27:13、33:02、47:40、48:51 起，Pozar 第 2–6 页与 §1.6 *Energy and Power* 第 25–27 页。宽板例与带宽数字均为自编解释。

### 独立练习 1.5　From fields to terminals

自编题。沿用例 2 的理想宽平行板条件。*The plate spacing is 0.40 mm and the width is 12 mm. The instantaneous transverse fields have magnitudes 1500 V/m and 6 A/m.* 求瞬时电压、电流、功率，再用场量复核。若只把板宽加倍、保持给定场值，$E/H$ 与 $V/I$ 各如何变化？

## 1.6 麦克斯韦方程，先用一只正在充电的电容理解

现在回到一个在电路原理里很平常的场景。一只电容正在被充电，左边导线上有 2 mA 电流。两片极板之间是真空，电子不能直接穿过间隙。拿同一个环形探头围住导线，它测到的磁场究竟应该对应 2 mA 还是零？

这道题里藏着麦克斯韦方程最关键的一项。先让物理问题出现，再把四行公式写出来。

### 一、先认清四个场和三个源

把粗体字母看作一个箭头，箭头有大小和方向。电场在空气里和在不同材料里，即便强度 $E$ 一样，对应的电位移 $D$ 也可能不同。两套字母值得分开记。

| 记号 | 英文 | 中文和作用 | 单位 |
|---|---|---|---|
| $\mathbf E$ | electric field intensity | 电场强度，沿路径积分与电压有关 | V/m |
| $\mathbf D$ | electric flux density | 电位移或电通量密度，穿出闭面的总量与自由电荷有关 | C/m² |
| $\mathbf H$ | magnetic field intensity | 磁场强度，沿环路的积分与电流有关 | A/m |
| $\mathbf B$ | magnetic flux density | 磁通密度，穿过面的磁通变化会感生电场 | T 或 Wb/m² |
| $\mathbf J$ | electric current density | 电流密度，穿过面的积分为电流 | A/m² |
| $\rho$ | electric charge density | 体电荷密度，一个小体积内有多少自由电荷 | C/m³ |
| $\mathbf M$ | fictitious magnetic current density | 等效磁流密度，教材保留的数学源项 | V/m² |

同一个字母在不同上下文中可能另有含义。这里 $\mathbf M$ 按本课件代表等效磁流。普通没有等效磁源的题取 $\mathbf M=0$。书上时变场用花体字母，频域场用另一套字体。本讲义在时域写出 $t$，频域加波浪号，避免在屏幕上混淆。

在真空中，课件第 9 页右边的 **constitutive relations（本构关系）** 为

$$
\mathbf D=\varepsilon_0\mathbf E,\qquad
\mathbf B=\mu_0\mathbf H.
$$

换成简单线性、各向同性、无色散的材料，可用 $\mathbf D=\varepsilon\mathbf E$、$\mathbf B=\mu\mathbf H$。若只有欧姆传导，$\mathbf J_c=\sigma\mathbf E$。$\sigma$ 是电导率，单位 S/m。$\varepsilon$ 单位 F/m，$\mu$ 单位 H/m。用到数值时可取 $\varepsilon_0\approx8.854\times10^{-12}$ F/m，$\mu_0\approx4\pi\times10^{-7}$ H/m。

**试着验单位。** $\varepsilon E$ 的单位是 $(\mathrm{F/m})(\mathrm{V/m})=\mathrm{C/m^2}$，因为电容的定义是 $C=Q/V$。这也帮你解释了为什么下一步要把 $D$ 乘面积来数电荷。

### 二、让同一个闭合圈张出两张面

把一圈细铁丝想象成固定边框 $C$。一张橡皮膜平平地蒙在上面，叫 $S_1$。把另一张膜往右鼓起来，绕过左极板，鼓到电容的间隙里，叫 $S_2$。两张膜的边界完全一样。图是沿导线方向剖开后的侧视示意，边框的上下两点在空间里属于同一个圆。

![同一边界张成两张曲面。平面穿过导线，弯曲面经过电容极板间隙](mw-fig/cap.png)

先故意用少了一项的旧关系试试。令磁场沿边框绕一圈的累计量只等于穿过膜的传导电流。

- 取 $S_1$，导线穿膜，算得 2 mA。
- 取 $S_2$，膜穿过真空间隙，电子没有穿过，传导电流为 0。
- 左边一直是同一个边框、同一时刻、同一个磁场，两个结果却互相矛盾。

检查被我们漏掉的变化。电子虽然没穿过真空，左极板上的电荷却越积越多，间隙里的电场也越来越强。电位移随时间改变，这份变化可以贡献磁场的环流。

### 三、位移电流到底怎么计算

先从电容最熟悉的关系出发。令正极板上的自由电荷为 $Q$，面积为 $A$。忽略边缘效应，间隙内法向电位移近似均匀。取从正板到负板为正方向，$D=Q/A$。

$$
\begin{aligned}
Q&=DA,\\
I_{\rm wire}&=\frac{dQ}{dt}=\frac{d(DA)}{dt}\\
&=A\frac{dD}{dt}\qquad(A\ \text{固定}).
\end{aligned}
$$

把 $\partial\mathbf D/\partial t$ 定义为**位移电流密度（displacement current density）**。它对截面的通量就是位移电流。

$$
\mathbf J_d=\frac{\partial\mathbf D}{\partial t},\qquad
I_d=\int_S\frac{\partial\mathbf D}{\partial t}\cdot\hat{\mathbf n}\,dS.
$$

检查单位，$\mathrm{C/(m^2\,s)}=\mathrm{A/m^2}$，与 $\mathbf J$ 完全相同。理想充电过程中，间隙的 $I_d$ 等于导线电流，两张面得到相同的总电流。这个等效贡献没有要求自由电子横穿真空间隙。

**例 1（自编）**　一只 2 pF 电容，电压在 1 ns 内从 0 V 线性上升到 1 V。先从电路算。

$$
\begin{aligned}
I&=C\frac{dV}{dt}\\
&=2\times10^{-12}\frac{1}{10^{-9}}\ \mathrm A\\
&=2.0\times10^{-3}\ \mathrm A=2\ \mathrm{mA}.
\end{aligned}
$$

再从场看。设极板有效面积 $A=1\ \mathrm{cm^2}=10^{-4}\ \mathrm{m^2}$。在整个上升过程中积累的电荷为 $\Delta Q=C\Delta V=2$ pC。

$$
\begin{aligned}
\Delta D&=\Delta Q/A=2\times10^{-8}\ \mathrm{C/m^2},\\
J_d&=\Delta D/\Delta t=20\ \mathrm{A/m^2},\\
I_d&=J_dA=20\times10^{-4}\ \mathrm A=2\ \mathrm{mA}.
\end{aligned}
$$

两种算法吻合。现在把电压保持在 1 V。极板仍带电，间隙仍有电场，但不再变化，理想介质内 $J_d=0$。这句话比只背下 $\partial\mathbf D/\partial t$ 更能帮你应付变式。

### 四、把四个物理问题写成四个局部方程

先给 $\nabla$ 两种读法。$\nabla\times$ 读作旋度，关心在这个点附近绕一个微小圈有多强的环流。$\nabla\cdot$ 读作散度，关心在这个点附近取一个微小盒子，穿出去的总量比穿进来的多多少。下一节会用具体数字把它们算出来。

**第一条　法拉第定律 Faraday’s law**

$$
\boxed{\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}-\mathbf M}
$$

先取 $\mathbf M=0$。在桌面上放一只闭合线圈，如果穿过它的向上磁通正在增大，周围会产生绕行的电场。从上往下看，沿逆时针作为正方向时，电场环流为负，即沿顺时针。负号体现楞次定律。磁场很强但不随时间变化，固定回路的这一项仍为零。

**第二条　安培–麦克斯韦定律 Ampère–Maxwell law**

$$
\boxed{\nabla\times\mathbf H=\mathbf J+\frac{\partial\mathbf D}{\partial t}}
$$

右边两项就是刚才的导线电流密度和位移电流密度。在真空间隙可以有 $\mathbf J=0$ 而 $\partial\mathbf D/\partial t\ne0$。这条式子正好消除了两张膜的矛盾。

**第三条　电场的高斯定律 Gauss’s law for electricity**

$$
\boxed{\nabla\cdot\mathbf D=\rho}
$$

在一个小盒子内部多放一些正自由电荷，就应有相应的电通量净流出。若盒内正负电荷总和为零，净通量为零，但盒子各处仍可能有很强的场。把均匀电场画成一排平行箭头穿过盒子，左进多少、右出多少，就是一个反例。

**第四条　磁场的高斯定律 Gauss’s law for magnetism**

$$
\boxed{\nabla\cdot\mathbf B=0}
$$

磁通穿入一个封闭盒子多少，就必须穿出多少。把一根条形磁铁对半切开，每一段仍有两个磁极。这里没有单独的磁荷源。等效磁流项 $\mathbf M$ 的引入也不能用来声称找到了真正的磁单极子。

> 课件第 9 页写了 $\mathbf M$。第 04 节 16:21–16:48，老师说明通常题目可以不写这一项。若题目要照课件默写完整式，保留它并说明普通情形取零。若题目指定无源区域，还要分别判断 $\mathbf J$、$\rho$ 以及介质的传导条件。

### 五、例 2　绝缘材料里还有没有电流项

给定均匀线性材料 $\varepsilon=4\varepsilon_0$、$\sigma=10^{-4}\ \mathrm{S/m}$。某一时刻的局部场沿 $+x$，$E_x=100$ V/m 且 $\partial E_x/\partial t=3\times10^9\ \mathrm{V/(m\,s)}$。只考虑欧姆传导和位移两项。题目要求 **find the total current density in Ampère’s law**。

第一项看此刻场有多大。第二项看此刻场变得多快。

$$
\begin{aligned}
J_{c,x}&=\sigma E_x=10^{-4}\times100=0.0100\ \mathrm{A/m^2},\\
J_{d,x}&=\varepsilon\frac{\partial E_x}{\partial t}\\
&=4(8.854\times10^{-12})(3\times10^9)\\
&\approx0.10625\ \mathrm{A/m^2}.
\end{aligned}
$$

两项在这个时刻均沿 $+x$，合起来约 $0.11625\hat{\mathbf x}\ \mathrm{A/m^2}$。如果只把变化率改成相同大小的负值，传导项仍为正，位移项变负，合量约为 $-0.09625\hat{\mathbf x}\ \mathrm{A/m^2}$。所以不能见到两个“大小”就直接相加。

### 六、为什么课件说四式线性，却又不完全独立

先说线性。固定材料参数，且材料关系是线性的。第一组源产生一组场，第二组源产生另一组场。把两组源相加，场也可以相加，因为求导、积分都可分配到每一项。若介电常数本身依赖场强，随意叠加就可能失败。

再看联系。对第二条两侧取散度。任意足够光滑的向量场，其旋度的散度为零。直觉上，一个闭盒表面拆成很多小块，相邻小块沿公共边走向相反，所有小环流加起来相互抵消。

$$
\begin{aligned}
0&=\nabla\cdot(\nabla\times\mathbf H)\\
&=\nabla\cdot\mathbf J+
\frac{\partial}{\partial t}(\nabla\cdot\mathbf D)\\
&=\nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}.
\end{aligned}
$$

最后一步用了第三条。得到**连续性方程（continuity equation）**。

$$
\boxed{\nabla\cdot\mathbf J=-\frac{\partial\rho}{\partial t}}.
$$

一个小盒子里净流出去的电流越多，里面的正电荷就减少得越快。比如某盒子持续流入 5 mA、流出 2 mA，持续 4 ns，盒内电荷增加 $(5-2)\times10^{-3}\times4\times10^{-9}=12$ pC。若漏掉位移项，取散度会强迫 $\nabla\cdot\mathbf J=0$，就无法描述这样的局部电荷积累。

同理，对第一条取散度且令 $\mathbf M=0$，得到 $\partial(\nabla\cdot\mathbf B)/\partial t=0$。这保证初始为零时往后仍为零。**“不随时间改变”还需要初始值才能确定常数**，所以写题时保留两条散度约束。

**本节收束**　默写先在纸上排四个左边，顺序是旋 E、旋 H、散 D、散 B。第一行对着变化的 B 带负号，第二行对着变化的 D 加 J，最后两行分别填自由电荷密度和零。写完拿充电电容检验第二行有没有少项。

回查第一章课件第 9 页，Pozar §1.2 第 6–7 页式 (1.1a–d)、(1.2)、(1.3)。第 04 节 05:35 起是默写提示，09:52 起追问含义，12:18 附近讨论电流项。老师要求解释各式的物理意义。

### 独立练习 1.6　Current across a gap

自编题。*An ideal 5 pF capacitor is charged linearly from 0 to 1.2 V in 3 ns and then held at 1.2 V. The effective plate area is 2 cm².* 画导线与间隙两张面，求上升期间的导线电流、平均位移电流密度和保持期间的位移电流。若有人说“真空间隙没有传导电流，所以没有磁场环流”，他漏了方程的哪一项？

## 1.7 散度、旋度、通量与环流，怎样从微分式写到积分式

把电磁场想象成一张布满小箭头的地图。我们可以在十字路口问“这个点周围的箭头往哪里转”，也可以沿整个街区走一圈，把顺路和逆路的分量合起来。这两种尺度对应微分形式和积分形式。

从一道题的要求入手。给你某处 $D=4\ \mathrm{C/m^2}$，能否直接说里面有 4 C 电荷？不能。你还不清楚场从哪个方向穿过多大的面，也不知道这个面是否封闭。

### 一、两种加法，一种穿过去，一种绕一圈

![左图数穿过盒子表面的净通量，右图沿闭合框逐边加切向分量](mw-fig/flux.png)

**通量（flux）**是在一个面上，把垂直于面的分量乘以小块面积，再加起来。设 $\hat{\mathbf n}$ 是选定的单位法向量。

$$
\Phi=\int_S\mathbf A\cdot d\mathbf S
=\int_S\mathbf A\cdot\hat{\mathbf n}\,dS.
$$

若 $\mathbf A$ 是均匀向量，面又是平面，直接化成 $\Phi=AS\cos\alpha$。其中 $\alpha$ 是场与**法向**的夹角。场若与面本身成 30°，就和法向成 60°，还要根据穿入还是穿出确定正负。

**例 1（自编）**　一块 $3\ \mathrm{cm}\times2\ \mathrm{cm}$ 的平面，均匀磁通密度大小 0.20 T，和指定法向成 60°。求磁通。

$$
\begin{aligned}
\Phi_B&=0.20\times(6\times10^{-4})\times\cos60^\circ\\
&=6.0\times10^{-5}\ \mathrm{Wb}.
\end{aligned}
$$

把指定法向翻转，答案是 $-60$ μWb。若把面转到和场平行，箭头贴面划过，磁通变成零。

**环流（circulation）**是在一条闭合路线上，把顺着所走方向的分量乘小段长度，再加起来。

$$
\Gamma=\oint_C\mathbf A\cdot d\boldsymbol\ell.
$$

积分号上的圈表示最终回到出发点。沿四条边分别获得 $+4,+3,-1,-2$ V 的电场线积分，总环流为 $4+3-1-2=4$ V。若沿原路反向走，四项都反号。你可以通过单位防止把两种加法写串，$E$ 乘长度给 V，而 $B$ 乘面积给 Wb。

### 二、散度就是把小盒子的账算到单位体积

先用数字算。小盒子右面向外穿出 8 nC 的电通量，左面穿入 5 nC，其他四面没有贡献。所有法向都取朝外，左面是负号。

$$
\Phi_D=8-5=3\ \mathrm{nC}.
$$

由电高斯定律，盒内净自由电荷就是 3 nC。如果盒子体积为 $1\ \mathrm{cm^3}=10^{-6}\ \mathrm{m^3}$，平均体电荷密度为

$$
\frac{3\times10^{-9}}{10^{-6}}
=3\times10^{-3}\ \mathrm{C/m^3}.
$$

让盒子围绕某一点越缩越小，净向外通量除以体积的极限叫该点的**散度（divergence）**。看直角小盒子的两张 $x$ 面，就能知道为什么散度写成三个偏导相加。令 $\Delta\Phi_x$ 表示右面流出减左面流入的净通量，小盒子体积为 $\Delta V=\Delta x\Delta y\Delta z$。

$$
\begin{aligned}
\Delta\Phi_x&=[D_x(x+\Delta x)-D_x(x)]\,\Delta y\,\Delta z,\\
\frac{\Delta\Phi_x}{\Delta V}
&=\frac{D_x(x+\Delta x)-D_x(x)}{\Delta x}\\
&\longrightarrow\frac{\partial D_x}{\partial x}.
\end{aligned}
$$

对 $y$、$z$ 两组面重复一遍，就得到

$$
\nabla\cdot\mathbf D=
\frac{\partial D_x}{\partial x}+
\frac{\partial D_y}{\partial y}+
\frac{\partial D_z}{\partial z}.
$$

偏导的意思是只改变正在求导的那个量，暂时固定其他量。例如 $D_x=2x+3y$，对 $x$ 求导只剩 2。求散度时按同名分量与坐标配对。

**例 2（自编）**　设各坐标以 m 代数，场分量以 $\mathrm{C/m^2}$ 表示，$\mathbf D=(2x,3y,-z)$。求原点到 $(1,1,1)$ 围成、各边平行坐标轴的单位立方体内净电荷。系数按相应国际单位理解。

先算局部。$\nabla\cdot\mathbf D=2+3-1=4\ \mathrm{C/m^3}$，处处一样。乘 1 m³ 得 4 C。再直接看六个面。三个处在零坐标的面，其法向分量都为零。另三面的通量为 $2,3,-1$ C，相加也为 4 C。注意最后一个面虽然在 $z=1$，箭头却指向盒内，所以贡献负值。

### 三、旋度就是小环流除以小面积，还带方向

在 $xy$ 平面上放一只很小的方框。右手大拇指指向 $+z$，四指弯曲的方向就是正绕向。从 $+z$ 一侧看，沿逆时针绕框。把环流除以面积并让面积趋近零，得到**旋度（curl）在法向上的分量**。

为什么这个分量里出现两个偏导的差？矩形的右边向上走，左边向下走，因此两边相加衡量的是 $A_y$ 沿 $x$ 的变化。下边向右走，上边向左走，衡量的是 $A_x$ 沿 $y$ 变化的相反数。除以小面积后得到

$$
(\nabla\times\mathbf A)_z
=\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}.
$$

把坐标循环改名，就能得到另外两个分量。

$$
\begin{aligned}
(\nabla\times\mathbf A)_x&=\partial_y A_z-\partial_z A_y,\\
(\nabla\times\mathbf A)_y&=\partial_z A_x-\partial_x A_z,\\
(\nabla\times\mathbf A)_z&=\partial_x A_y-\partial_y A_x.
\end{aligned}
$$

缩写 $\partial_y A_z$ 就是 $\partial A_z/\partial y$。散度给一个数，旋度给一个向量。若只有一个绕行平面，先算垂直这个平面的分量即可。

**例 3（自编）**　取 $\mathbf E=(-y,x,0)$，坐标以 m 代入，场分量取 V/m，比例系数按 SI 单位理解。沿单位正方形 $(0,0)\to(1,0)\to(1,1)\to(0,1)\to(0,0)$ 做环流。

| 边 | 固定条件与走向 | 沿路贡献 |
|---|---|---:|
| 下 | $y=0$，向右，$E_x=0$ | 0 V |
| 右 | $x=1$，向上，$E_y=1$ | 1 V |
| 上 | $y=1$，向左，$E_x=-1$，$dx$ 为负 | 1 V |
| 左 | $x=0$，向下，$E_y=0$ | 0 V |

合计 2 V。再用旋度检查，$\partial_x E_y-\partial_y E_x=1-(-1)=2\ \mathrm{V/m^2}$，乘面积 $1\ \mathrm{m^2}$ 得 2 V。这个场的散度为零，因为 $\partial_x(-y)+\partial_y x=0$。所以**没有净流出，也完全可以有环流**。

### 四、两座桥　什么时候用哪个定理

把许多小方框拼成一张大面。共享的边在相邻方框中方向相反，各自的线积分相加抵消，最后只剩外圈。这就是**斯托克斯定理（Stokes’ theorem）**的几何原因。

$$
\int_S(\nabla\times\mathbf A)\cdot d\mathbf S
=\oint_{\partial S}\mathbf A\cdot d\boldsymbol\ell.
$$

这里 $\partial S=C$ 表示面的边界曲线，$\partial$ 在这个位置读“边界”。弯曲面也可以使用，边界方向与面法向服从右手规则。

把许多小盒子拼成一只大盒子。每对共享面的外法向相反，内部通量相互抵消，只留下大盒子的外表面。这就是**散度定理（divergence theorem）**。

$$
\int_{\mathcal V}(\nabla\cdot\mathbf A)\,dV
=\int_{\partial\mathcal V}\mathbf A\cdot d\mathbf S.
$$

$\mathcal V$ 是体积区域，$\partial\mathcal V$ 表示完整闭合外表面。下文看见 $\int_{\partial\mathcal V}$ 就按闭面积分读。

![四个小方框的内边相反抵消，外圈保留。相邻两个体积的公共面也成对抵消](mw-fig/stokes.png)

判断口诀可以很短。**旋度对面，边界是一圈。散度对体，边界是一层壳。**

### 五、逐行把微分形式变成积分形式

下面的路径和面固定不动，场足够光滑。这样时间求导可以移进移出积分号。运动导体还要考虑运动效应，不能直接照搬。

**第一行。** 取 $\nabla\times\mathbf E=-\partial_t\mathbf B-\mathbf M$，两边与 $d\mathbf S$ 点乘并在同一张面上积分。左侧用斯托克斯，右侧把固定面上的时间偏导提到积分外。为看清变形，先把磁流项写成 $I_M=\int_S\mathbf M\cdot d\mathbf S$。

$$
\begin{aligned}
\int_S(\nabla\times\mathbf E)\cdot d\mathbf S
&=-\int_S\partial_t\mathbf B\cdot d\mathbf S-I_M,\\
\oint_C\mathbf E\cdot d\boldsymbol\ell
&=-\frac{d}{dt}\int_S\mathbf B\cdot d\mathbf S-I_M.
\end{aligned}
$$

普通题 $\mathbf M=0$，记 $\Phi_B=\int_S\mathbf B\cdot d\mathbf S$，得到 $\mathcal E=-d\Phi_B/dt$，其中 $\mathcal E$ 是单匝感应电动势。

**第二行。** 对 $\nabla\times\mathbf H=\mathbf J+\partial_t\mathbf D$ 做同样的操作。

$$
\begin{aligned}
\oint_C\mathbf H\cdot d\boldsymbol\ell
&=\int_S\mathbf J\cdot d\mathbf S+\frac{d}{dt}\int_S\mathbf D\cdot d\mathbf S\\
&=I_{\rm through}+I_d.
\end{aligned}
$$

这就是刚才电容里两张膜应当算出同一结果的精确说法。左边只依赖边框，右边必须把穿过选定面的两种贡献一起计入。

**第三行。** 这次开头是散度，取一个体积，两边乘 $dV$ 后积分，再用散度定理。

$$
\begin{aligned}
\int_{\partial\mathcal V}\mathbf D\cdot d\mathbf S
&=\int_{\mathcal V}\nabla\cdot\mathbf D\,dV\\
&=\int_{\mathcal V}\rho\,dV=Q_{\rm enclosed}.
\end{aligned}
$$

**第四行。** 沿用同样的体积步骤。

$$
\int_{\partial\mathcal V}\mathbf B\cdot d\mathbf S
=\int_{\mathcal V}(\nabla\cdot\mathbf B)\,dV=0.
$$

第三、四行中的面必须闭合。第一行用的是以线圈为边界的一张面，可以只是一片圆盘。第四行的零绝不意味着穿过任意圆盘的磁通都为零。前面的例 1 就在一块敞开的矩形面上算出了 60 μWb。

### 六、例 4　一匝线圈，怎样连正负号一起算对

> A stationary single-turn loop has area 4 cm². The normal points along $+z$. A uniform field $B_z$ rises from 0.10 T to 0.16 T in 3 ms at a constant rate. Find the induced emf for the positive contour.

自编题。**stationary** 排除了面积和姿态变化，**single-turn** 表示只算一匝，**positive contour** 由法向按右手确定。场垂直线圈，取 $\mathbf M=0$。

$$
\begin{aligned}
A&=4\times10^{-4}\ \mathrm{m^2},\\
\frac{dB_z}{dt}&=\frac{0.16-0.10}{3\times10^{-3}}=20\ \mathrm{T/s},\\
\mathcal E&=-A\frac{dB_z}{dt}
=-(4\times10^{-4})(20)\ \mathrm V\\
&=\boxed{-8\ \mathrm{mV}}.
\end{aligned}
$$

从 $+z$ 看正绕向是逆时针，负值表示实际感生电场环流沿顺时针。若改为 $B_z$ 等速减小，环流反向。若场恒定为 0.16 T，磁通不为零，电动势却为零。问“磁通”和问“磁通变化率”，单位也分别为 Wb 和 V。

### 七、例 5　为什么长直导线周围的磁场要除以圆周长

一根理想长直导线通 2 A 稳恒电流，沿 $+z$ 方向。求距轴 1 cm、处在导线外部的磁场强度。取以导线为轴、半径为 $r$ 的圆。由对称性，$\mathbf H$ 沿切线，圆周上大小相同。稳恒条件使位移电流项为零。

$$
\begin{aligned}
\oint_C\mathbf H\cdot d\boldsymbol\ell
&=H\oint_Cd\ell=H(2\pi r)=I,\\
H&=\frac{2}{2\pi(0.01)}\ \mathrm{A/m}\\
&\approx31.8\ \mathrm{A/m}.
\end{aligned}
$$

将半径加倍，圈住的电流没变，环路长度加倍，$H$ 减半。这种直接把 $H$ 提出积分号的做法靠的是对称性。若导线附近有另一条不对称放置的导线，只知道总环流，未必知道圈上每一点的场强。

**本节收束**　题目给局部场函数，优先试散度和旋度。给回路、通量、包围电荷或高度对称的几何形状，优先试积分式。线积分先画绕向，面积分先画法向。最后检查两边的单位。

回查课件第 10 页，Pozar 第 7–8 页式 (1.4)–(1.7)、图 1.3。第 04 节 18:06、18:50 附近回听两种积分定理。教材把高斯两式先编号，课件先列两条旋度式，读左边即可对应。

### 独立练习 1.7　Curl or divergence?

自编题。① 在 SI 单位下，$\mathbf D=(3x,-y,2z)$，求体电荷密度和边长 2 cm 的立方体内的净电荷。② 一个固定单匝回路面积 5 cm²，正法向为 $+z$。$B_z$ 在 2 ms 内由 0.08 T 匀速降到 0.02 T。求沿正绕向的感应电动势，并说清两小问各用了哪个定理。

## 1.8 相量与时谐形式，为什么求导能变成乘以 jω

假设老师在黑板上写下

$$
\begin{aligned}
v_1(t)&=3\cos(\omega t)\ \mathrm V,\\
v_2(t)&=4\sin(\omega t)\ \mathrm V.
\end{aligned}
$$

问两个电压相加后的峰值。直觉可能会冒出 7 V。可是第一项到 3 V 的时候，第二项恰好是零。第二项到 4 V 的时候，第一项又是零。两个峰值没有同时出现，怎样算出真正的最大值？

这就是**相量（phasor）**要解决的一类问题。对于同一个频率的正弦稳态量，保留每个量的大小和初始角度，把大家共同的旋转暂时拿掉。算完以后再放回去。

### 一、先用一根会转动的箭头理解复数

在复平面上，横轴是实部，纵轴是虚部。电工中用 $j$ 表示虚数单位，$j^2=-1$，以免和电流 $i$ 混淆。复数 $3+j4$ 表示从原点向右走 3、向上走 4 到达的点。

$$
\begin{aligned}
|3+j4|&=\sqrt{3^2+4^2}=5,\\
\phi&=\tan^{-1}(4/3)\approx53.13^\circ.
\end{aligned}
$$

用长度和角度写，就是 $5\angle53.13^\circ$。若点落在左半平面，单用普通反正切可能错一个象限，要结合实、虚部符号，或用 $\operatorname{atan2}(\mathrm{Im},\mathrm{Re})$。

![复平面上 3 加 j4 的直角三角形，以及乘以 j 后由 (3,4) 旋转到 (−4,3)](mw-fig/complex.png)

为什么乘一个 $j$ 就是逆时针转 90°？直接乘。

$$
j(3+j4)=3j+4j^2=-4+j3.
$$

坐标从 $(3,4)$ 变成 $(-4,3)$。长度仍为 5，方向恰好转了四分之一圈。再乘一次 $j$ 就是乘 $-1$，转到原来反方向。这个事实稍后会用两次。

### 二、把真实电压藏进转动的复数里

欧拉公式把一根长度为 1、与横轴夹角为 $\alpha$ 的箭头写成

$$
e^{j\alpha}=\cos\alpha+j\sin\alpha.
$$

只取横坐标，就得到 $\operatorname{Re}\{e^{j\alpha}\}=\cos\alpha$。因此

$$
\begin{aligned}
v(t)&=V_m\cos(\omega t+\phi)\\
&=\operatorname{Re}\{V_me^{j(\omega t+\phi)}\}\\
&=\operatorname{Re}\{\underbrace{V_me^{j\phi}}_{\widetilde V}\,e^{j\omega t}\}.
\end{aligned}
$$

本班课件和 Pozar 使用 **$e^{+j\omega t}$、余弦参考、峰值相量**。$\widetilde V=V_me^{j\phi}$ 是相量。它只记住峰值和起跑角度。$e^{j\omega t}$ 让每个相量以相同速度转动。最后取实部，才得到示波器看到的实数。

拿 $\widetilde V=2\angle60^\circ$ V 做一次来回转换。

$$
\widetilde V=2(\cos60^\circ+j\sin60^\circ)=(1+j\sqrt3)\ \mathrm V.
$$

这里单位 V 作用于整个复数。时域波形 $v(t)=2\cos(\omega t+60^\circ)$ V。在 $t=0$ 读 1 V，在 $T/4$ 时读 $2\cos150^\circ=-\sqrt3$ V。相量的模是 2，示波器并非每时每刻都显示 2。

### 三、例 1　回到 3 V 与 4 V 的加法

先统一成余弦参考。利用 $\sin\alpha=\cos(\alpha-90^\circ)$，

$$
\begin{aligned}
\widetilde V_1&=3\angle0^\circ=3,\\
\widetilde V_2&=4\angle(-90^\circ)=-j4,\\
\widetilde V&=3-j4=5\angle(-53.13^\circ).
\end{aligned}
$$

恢复时间因子并取实部。

$$
\boxed{v(t)=5\cos(\omega t-53.13^\circ)\ \mathrm V}.
$$

峰值为 5 V。用两个时刻核对。$t=0$ 得 $5\cos(-53.13^\circ)=3$ V。$t=T/4$ 得 $5\cos36.87^\circ=4$ V，和原式都一致。若第二项改成 $4\cos(2\omega t)$，就不能把它和第一项塞进同一根相量。两者的转速不同，需按频率分别处理，最后回时域合成。

### 四、现在推导时间求导规则

设 $\widetilde V$ 不随时间变。对真实波形求导，实部运算和求导可交换。常数相量先留在原处，指数按链式法则求导。

$$
\begin{aligned}
\frac{dv}{dt}
&=\operatorname{Re}\left\{\widetilde V\frac{d}{dt}e^{j\omega t}\right\}\\
&=\operatorname{Re}\left\{\widetilde V(j\omega)e^{j\omega t}\right\}\\
&=\operatorname{Re}\left\{(j\omega\widetilde V)e^{j\omega t}\right\}.
\end{aligned}
$$

把最后一行和原来的形式并排看，共同的时间因子还在，相量从 $\widetilde V$ 变成了 $j\omega\widetilde V$。因此

$$
\boxed{\partial_t\ \longleftrightarrow\ j\omega},\qquad
\boxed{\partial_t^2\ \longleftrightarrow\ (j\omega)^2=-\omega^2}.
$$

乘 $\omega$ 放大幅度，乘 $j$ 让相位超前 90°。直接对 $\cos\omega t$ 求导得到 $-\omega\sin\omega t=\omega\cos(\omega t+90^\circ)$，符号正好对上。

**空间会不会也一起消失？** 取 $\widetilde E_y(x)=5e^{-j\beta x}$。对时间求导的相量是 $j\omega\widetilde E_y$。对空间 $x$ 求导，却是

$$
\frac{d\widetilde E_y}{dx}=-j\beta\widetilde E_y.
$$

第一项的变化率是每秒多少，第二项是每米多少。只有先知道空间依赖确为这个指数，才可以写后一个简化。对任意未知的空间分布，旋度和散度都要保留。

### 五、例 2　给电容接正弦电压

> A 2 pF capacitor has $v(t)=3\cos(2\pi\cdot10^9t-30^\circ)$ V across it. Find its current phasor and instantaneous current using the passive sign convention.

自编题。电流取流入电压正端为正。先写 $Q=Cv$，电容恒定，故 $i=dQ/dt=C\,dv/dt$。变到相量域。

$$
\widetilde I=j\omega C\widetilde V.
$$

题目已经直接给出了角频率 $2\pi\cdot10^9$，不要再乘一个 $2\pi$。电压峰值 3 V，初相 −30°。

$$
\begin{aligned}
|\widetilde I|&=2\pi(10^9)(2\times10^{-12})(3)\\
&=0.03770\ \mathrm A=37.70\ \mathrm{mA},\\
\angle\widetilde I&=-30^\circ+90^\circ=60^\circ.
\end{aligned}
$$

相量答案是 $37.70\angle60^\circ$ mA。再写出题目要求的瞬时电流。

$$
i(t)=37.70\cos(2\pi\cdot10^9t+60^\circ)\ \mathrm{mA}.
$$

在 $t=0$，原电压斜率为正，结果也给出 $+18.85$ mA。若误把 $j$ 当成滞后 90°，这里符号会立刻露出问题。

### 六、把四条方程改成时谐形式

**时谐（time harmonic）**指各场随时间作同频的正弦变化。把 $\mathbf E(\mathbf r,t)$ 写为 $\operatorname{Re}\{\widetilde{\mathbf E}(\mathbf r)e^{j\omega t}\}$，其余量也这样写。所有项都有同一个时间因子。空间算子只作用于 $\mathbf r$，时间偏导才变为 $j\omega$。

$$
\begin{aligned}
\nabla\times\widetilde{\mathbf E}&=-j\omega\widetilde{\mathbf B}-\widetilde{\mathbf M},\\
\nabla\times\widetilde{\mathbf H}&=\phantom{-}j\omega\widetilde{\mathbf D}+\widetilde{\mathbf J},\\
\nabla\cdot\widetilde{\mathbf D}&=\widetilde\rho,\\
\nabla\cdot\widetilde{\mathbf B}&=0.
\end{aligned}
$$

最后两行原来没有时间求导，因此不会凭空多一个 $j\omega$。若换一本书规定 $e^{-j\omega t}$，求导规则变成 $-j\omega$，传播指数和超前滞后的解读也要成套切换。先在草稿角上写一句 *Use the $e^{j\omega t}$ convention.*

**例 3（自编）**　无等效磁流，$f=100$ MHz，某点 $\widetilde{\mathbf B}=2\angle30^\circ\,\hat{\mathbf z}$ nT。求 $\nabla\times\widetilde{\mathbf E}$。用第一式，$-j$ 使角度减少 90°，幅度为 $2\pi(10^8)(2\times10^{-9})=1.257$。结果是 $1.257\angle(-60^\circ)\,\hat{\mathbf z}\ \mathrm{V/m^2}$。单位要由 T/s 换成 $\mathrm{V/m^2}$，这是电场的空间变化率。

### 七、两条旋度式怎样给出最初的传播速度

现在兑现 1.1 的约定。选择最小的平面波模型去解，避开不必要的三维代数。介质均匀、线性、各向同性、无损，区域内没有外加源。取电场沿 $y$，磁场沿 $z$，只随 $x$ 变化。$\hat{\mathbf y}\times\hat{\mathbf z}=\hat{\mathbf x}$，所以能量可沿 $+x$ 走。

回看 1.7 旋度的分量公式。$\widetilde{\mathbf E}$ 只有 $y$ 分量，旋度只有 $z$ 分量 $d\widetilde E_y/dx$。$\widetilde{\mathbf H}$ 只有 $z$ 分量，其旋度的 $y$ 分量是 $-d\widetilde H_z/dx$。用 $\widetilde B_z=\mu\widetilde H_z$、$\widetilde D_y=\varepsilon\widetilde E_y$，得到

$$
\begin{aligned}
\frac{d\widetilde E_y}{dx}&=-j\omega\mu\widetilde H_z,\\
\frac{d\widetilde H_z}{dx}&=-j\omega\varepsilon\widetilde E_y.
\end{aligned}
$$

为什么要对第一行再求一次导？因为我们想先只留下电场。第一行右边一求导就出现第二行的左边，可以消掉磁场。材料均匀，$\mu$ 不随 $x$ 改变。

$$
\begin{aligned}
\frac{d^2\widetilde E_y}{dx^2}
&=-j\omega\mu\frac{d\widetilde H_z}{dx}\\
&=(-j\omega\mu)(-j\omega\varepsilon)\widetilde E_y\\
&=-\omega^2\mu\varepsilon\widetilde E_y.
\end{aligned}
$$

一道二阶方程出现了。你已经见过对自己求两次导后等于自身乘负常数的函数，正弦和余弦就满足这种关系。试一个向右传播的相量 $\widetilde E_y=E_0e^{-j\beta x}$。一次导数乘 $-j\beta$，两次导数乘 $-\beta^2$。对比上式，取正的相位常数。

$$
\beta^2=\omega^2\mu\varepsilon,\qquad
\beta=\omega\sqrt{\mu\varepsilon}.
$$

1.3 追踪同一波峰时已经推出 $v_p=\omega/\beta$。现在立刻得到

$$
\boxed{v_p=\frac{\omega}{\omega\sqrt{\mu\varepsilon}}
=\frac{1}{\sqrt{\mu\varepsilon}}}.
$$

再回到第一条一阶方程，代一次空间导数便可找磁场。

$$
\begin{aligned}
-j\beta\widetilde E_y&=-j\omega\mu\widetilde H_z,\\
\frac{\widetilde E_y}{\widetilde H_z}
&=\frac{\omega\mu}{\beta}
=\sqrt{\frac{\mu}{\varepsilon}}\equiv\eta.
\end{aligned}
$$

$\eta$ 叫介质的**本征阻抗（intrinsic impedance）**，无损均匀介质中单一平面行波的场强比等于它。真空中 $\eta_0\approx377\ \Omega$，非磁性材料中 $\eta\approx377/\sqrt{\varepsilon_r}$ Ω。速度由乘积 $\mu\varepsilon$ 决定，场强比由比值 $\mu/\varepsilon$ 决定。下一节就用这两个量做书后题。

### 八、峰值相量算平均功率，为什么会冒出二分之一

让 $v=V_m\cos(\omega t+\phi_v)$，$i=I_m\cos(\omega t+\phi_i)$。瞬时功率为 $vi$。利用 $\cos a\cos b=[\cos(a-b)+\cos(a+b)]/2$，

$$
\begin{aligned}
p(t)&=\frac{V_m I_m}{2}\cos(\phi_v-\phi_i)\\
&\quad+\frac{V_m I_m}{2}\cos(2\omega t+\phi_v+\phi_i).
\end{aligned}
$$

后一项在一整周期内正负抵消，平均值为零。前一项是常数，保留下来。

$$
P_{\rm av}=\frac12 V_m I_m\cos(\phi_v-\phi_i)
=\frac12\operatorname{Re}\{\widetilde V\widetilde I^*\}.
$$

星号表示复共轭，角度变号，相乘后得到电压与电流的相位**差**。有效值 RMS 是“平方后平均再开根”，余弦平方的周期平均是 $1/2$，所以 $V_{\rm rms}=V_m/\sqrt2$。两项都改用有效值以后，$1/2$ 已经吸收进去了。

**例 4（自编）**　峰值相量 $\widetilde V=10\angle30^\circ$ V，$\widetilde I=0.20\angle(-30^\circ)$ A，按关联参考方向。相位差为 $30^\circ-(-30^\circ)=60^\circ$，所以平均吸收功率为 $10\times0.20\times0.5/2=0.50$ W。若相差 90°，瞬时功率可以来回变化，平均有功功率却为零。理想电容例题正符合这一点。

**本节收束**　先统一时间约定和峰值口径。求导乘 $j\omega$，空间照常求导。恢复真实波形要乘回时间因子并取实部。算平均功率要检查共轭、角度差和峰值或有效值。

回查课件第 11 页。第 04 节 19:42–20:39、20:49–21:19 讨论时间与空间变化。Pozar 第 8–10 页式 (1.8)–(1.14)，第 16–17 页式 (1.44)–(1.49) 及第 25–27 页能量与功率部分。

### 独立练习 1.8　Phasors

自编题。*Use peak phasors and the $e^{j\omega t}$ convention.* 已知 $v(t)=4\sin(\omega t+30^\circ)$ V，频率 500 MHz。写出电压相量。若它加在 1 pF 的理想电容上，写出电流相量、瞬时电流与平均吸收功率。最后对 $\widetilde E_y=4e^{-j12x}$ 分别说明时间偏导与空间偏导在相量域对应的操作。

## 1.9 用英文题意与变式把这一章串起来

回头看那根 10 cm 的线。1.1 让我们看见传播需要时间，1.2–1.4 把时间差变成相位差和模型判断，1.5–1.8 又把速度和场强比从电磁方程里算了出来。现在把这些关系藏进英文题干，练习怎样自己找第一步。

### 一、先从题目中圈出四类词

| 英文短语 | 从中读出的条件 | 第一笔写什么 |
|---|---|---|
| in free space | 真空或按自由空间处理 | $v_p=c$，$\eta=\eta_0$ |
| in a lossless nonmagnetic dielectric | 无损、非磁性，仍需看是否均匀 | 均匀平面波用 $\mu_r=1$、$v_p=c/\sqrt{\varepsilon_r}$ |
| guided wavelength / wavelength on the line | 已在特定结构中量波长 | 直接用给定的 $\lambda_g$，别再除一次折射率 |
| traveling in the positive x-direction | 传播方向已知 | 取 $e^{j\omega t}$ 时前向因子为 $e^{-j\beta x}$ |
| phase shift of point 2 relative to point 1 | 比较同一时刻 | $\phi_2-\phi_1$ |
| amplitude and direction | 既要大小也要方向 | 写向量，核对叉积 |
| peak / rms / time-average | 峰值、有效值、时间平均 | 先标幅值约定再算功率 |
| at most / no later than / at least | 上界、最迟、下界 | 先写不等号，最后再取整 |

再检查一次，题目里的 “1.2” 是教材习题号、教材节号，还是本讲义的小节号？后面的聚苯乙烯题在教材章末 Problems 内，书上 §1.2 本身讲的是 Maxwell’s Equations。

### 二、教材例题　已知线索是频率和介质内波长

**来源**　Pozar 英文第四版，印刷第 17 页，Example 1.1 *Basic Plane Wave Parameters*。按原题条件重述，顺序按便于你起步的方式调整。

已知介质内部的波长为 3.0 cm，波频为 5.0 GHz。按均匀无损非磁性介质处理，分别求传播常数中的相位项、相速度、相对介电常数和介质波阻抗。

题给的是 **in the material**。波长已经是介质里的 3 cm，求 $\beta$ 不需要猜介电常数。求 $\varepsilon_r$ 和 $\eta$ 时沿用书中按非磁性介质处理的条件。

$$
\begin{aligned}
\lambda&=3.0\times10^{-2}\ \mathrm m,\\
\beta&=\frac{2\pi}{0.03}\approx209.44\ \mathrm{rad/m},\\
v_p&=f\lambda=(5.0\times10^9)(0.03)\ \mathrm{m/s}\\
&=1.50\times10^8\ \mathrm{m/s},\\
\varepsilon_r&=(c/v_p)^2=2^2=4,\\
\eta&=\eta_0/\sqrt{\varepsilon_r}=377/2=188.5\ \Omega.
\end{aligned}
$$

这其实就是 1.2 例 2 的同一组物理量。那时给的是 0.20 ns 的峰间距，现在直接给 5.0 GHz。若只背输入数据的外观就很难认出它们。把数据先还原成 $T,f,\lambda,v_p$，两题就合在一起了。

### 三、教材习题 1.2　完整做完四问

**来源**　Pozar 英文第四版，印刷第 45 页 Problems 1.2。下面按原题数据整理英文，保留四问顺序。原题没有附图，下方坐标图为讲解补绘。

把课本条件换成一张读题卡：介电常数比 2.54，原波沿正 x，电场沿 y，频率 2.4 GHz，电场峰值 5.0 V/m。需要说明磁场、速度、波长，并比较沿传播方向相距 0.05 m 的两点相位。

**第一遍读题只画图。** $E_y$ 的下标说电场朝 $y$ 轴振动，括号里的 $x$ 说波沿 $x$ 轴传播。这两个方向不能混为一谈。$k$ 在这个无损平面波题中就是前面写的 $\beta$。

![电场沿正 y、磁场沿正 z、传播沿正 x，两个观察位置相距五厘米](mw-fig/plane.png)

**第二遍读题补条件。** 题给材料的 $\varepsilon_r$，没有另给磁导率和损耗。按本章基础模型，把聚苯乙烯看作均匀、各向同性、近似无损的非磁性介质，取 $\mu_r=1$。用 $c=3.00\times10^8$ m/s、$\eta_0=377$ Ω。若介质磁性未知，仅有 $\varepsilon_r$ 就不足以唯一确定速度和阻抗。先算一个四问都用得上的数，$\sqrt{2.54}=1.59374$。

#### (a) 磁场的幅度与方向

先找方向。令余弦恰好等于 1，电场沿 $+\hat{\mathbf y}$。保持 $\omega t-kx$ 为常数，随时间增加 $x$ 必须增加，所以传播方向为 $+\hat{\mathbf x}$。场的叉积必须指着能量前进的方向。

$$
\hat{\mathbf y}\times\hat{\mathbf z}=\hat{\mathbf x}.
$$

因此磁场对应 $+\hat{\mathbf z}$ 的极化方向。若想从公式一次写出，则 $\mathbf H=(\hat{\mathbf k}\times\mathbf E)/\eta$，$\hat{\mathbf k}=\hat{\mathbf x}$。两种判断一致。

再找大小。先用场强比求介质本征阻抗。

$$
\begin{aligned}
\eta&=\sqrt{\mu/\varepsilon}
=\frac{377}{\sqrt{2.54}}\ \Omega
\approx236.55\ \Omega,\\
H_0&=\frac{E_0}{\eta}
=\frac{5.0\ \mathrm{V/m}}{236.55\ \mathrm{V/A}}\\
&\approx0.02114\ \mathrm{A/m}=21.14\ \mathrm{mA/m}.
\end{aligned}
$$

把方向、幅值和随时间的变化合起来。

$$
\boxed{\mathbf H(x,t)=\hat{\mathbf z}\,(0.02114)\cos(\omega t-kx)\ \mathrm{A/m}}.
$$

“沿 $+z$”描述电场取正峰时的对应方向。余弦变负时，电场和磁场一起反向，叉积仍向 $+x$。若只写 21.14 mA/m 就漏掉了题目的 direction。

#### (b) 相速度

相速度问“追着一个波峰跑要多快”。取介质速度。

$$
v_p=\frac{3.00\times10^8}{1.59374}
\approx\boxed{1.8824\times10^8\ \mathrm{m/s}}.
$$

这里速度低于真空光速，符合本题的普通无损介质模型。不要把 $5.0$ V/m 代进速度公式。线性介质中把场强翻倍，只改变场的幅度。

#### (c) 波长

$$
\begin{aligned}
\lambda&=\frac{v_p}{f}
=\frac{1.8824\times10^8}{2.4\times10^9}\ \mathrm m\\
&\approx0.078432\ \mathrm m=\boxed{7.843\ \mathrm{cm}}.
\end{aligned}
$$

另一条路先求自由空间波长 $30/2.4=12.5$ cm，再除以 1.59374，也得 7.843 cm。这比 1.2 里同频但 $\varepsilon_{\rm eff}=2.25$ 的 8.33 cm 更短，因为本题中的相速度更小。

#### (d) 两个位置之间的相移

最容易发生的错误是直接把 $x_2=0.15$ m 当成传播距离。题目让你从第一个位置看第二个位置。先把两个式子都写全。

$$
\begin{aligned}
\phi_1&=\omega t-kx_1,\\
\phi_2&=\omega t-kx_2,\\
\phi_2-\phi_1&=-k(x_2-x_1).
\end{aligned}
$$

同一时刻的 $\omega t$ 正好消去。真正的间距为 0.05 m，约占 $0.05/0.078432=0.63750$ 圈。

$$
\begin{aligned}
k&=\frac{2\pi}{0.078432}\approx80.11\ \mathrm{rad/m},\\
\Delta\phi_{2-1}&=-(80.11)(0.05)=-4.0055\ \mathrm{rad}\\
&=-4.0055\frac{180^\circ}{\pi}\approx\boxed{-229.5^\circ}.
\end{aligned}
$$

英文答题可以写成 *The field at the second point lags that at the first by about 229.5°.* 若按 $(-180^\circ,180^\circ]$ 的主值报数，$-229.5^\circ+360^\circ=+130.5^\circ$。这是同一个相位关系在一圈内的表示。传播造成的实际延迟仍为正。

再用时间检查。$\Delta t=0.05/v_p\approx265.62$ ps，$T=1/f\approx416.67$ ps。$360^\circ\times265.62/416.67\approx229.5^\circ$，与空间算法一致。

#### 再做三次只改一处的变式

**变式 A　把减号改成加号。** 若 $E_y=E_0\cos(\omega t+kx)$，保持相位不变时 $x$ 随时间减小。波向 $-x$ 走。正电场指向 $+y$ 时磁场必须指向 $-z$，$\phi_2-\phi_1$ 变成 $+229.5^\circ$。材料和频率没变，所以速度大小与波长不变。

**变式 B　频率翻倍。** 假定材料参数仍不变，$v_p$ 和 $\eta$ 不变。波长变成 $7.843/2=3.922$ cm，$k$ 翻倍，同一间距的累计相移变为约 $-459.0^\circ$。传播的时间依然是 265.62 ps，因为同一段路的传播速度没变。

**变式 C　再问平均功率密度。** 这道题给峰值，电、磁场同相。每平方米的时间平均能流大小为

$$
\begin{aligned}
\langle S\rangle&=\frac12 E_0H_0\\
&=\frac12(5.0)(0.02114)\ \mathrm{W/m^2}\\
&\approx0.05284\ \mathrm{W/m^2}.
\end{aligned}
$$

方向沿 $+x$。如果题目问通过某个面积的功率，还得投影并乘面积。只给 W/m² 不能回答“多少瓦”。

### 四、旧卷读图训练　看到 λ 的分数，先换成角度

来源为上海交通大学 2022–2023 学年第 1 学期《微波与天线》A 卷第 3 题图 1、第 4 题题干和第 5 题。该卷与本班课名有差异，这里只提取电长度条件练读图，不代替原题的匹配、功率或谐振求解。

第 3 题图 1 中出现 $\lambda_g/4$、$\lambda_g/3$、$\lambda_g/2$ 等线长。下标 g 提醒你用结构中的导波波长。把角度先写在线段旁边，分支方向和终端条件留给后面章节。

| 图上标注 | 跨过几圈 | 单程电长度 | 沿同段去再回的累计角度 |
|---|---:|---:|---:|
| $\lambda_g/4$ | 1/4 | 90° | 180° |
| $\lambda_g/3$ | 1/3 | 120° | 240° |
| $\lambda_g/2$ | 1/2 | 180° | 360° |
| 整个波长 | 1 | 360° | 720° |

第 4 题给 $\lambda_g=100$ mm。**自编追问**，如果某一小段长 20 mm，它对应多少电长度？$360^\circ(20/100)=72^\circ$。第 5 题中的 one-wavelength 描述一个导波波长，已经足以判定相位累计一圈。即便两个端点同相，你也不能抹掉线内部的分布。到这里就完成了本章需要的读图训练。

### 五、综合带做　同一块板，模拟信号与数字信号各看什么

自编英文题，综合前四节。

> A 30 mm matched PCB trace has an effective relative permittivity of 4. Assume negligible loss and dispersion. In test A it carries a 100 MHz sinusoid. In test B it carries a 100 MHz clock with a full linear rise time of 100 ps. A designer allows at most 10° one-way phase lag for test A. Evaluate the trace in both tests.

**先只读公共条件。** 线长 30 mm，准 TEM 非磁性近似，$v_p=c/\sqrt4=1.5\times10^8$ m/s。两个实验的物理路径相同。

$$
t_d=\frac{0.030}{1.5\times10^8}\ \mathrm s=200\ \mathrm{ps}.
$$

**测试 A。** 100 MHz 的周期为 10 ns，电长度 $360^\circ(0.20/10)=7.2^\circ$。只按指定的 10° 容差，可以接受。再反算最长长度，线内波长 $1.5$ m，$\ell_{\max}=1.5(10/360)=41.67$ mm。30 mm 确在范围内。

**测试 B。** $t_d/\tau_r=200/100=2$。发端完成整个上升时，前沿离终点还有 15 mm。若要看到边沿在整条线上的变化，就不能把两端当成同步节点。用课件估计 $f_{\rm cutoff}=1/(\pi\times100\ \mathrm{ps})\approx3.18$ GHz。这个频率对应波长 $1.5\times10^8/(3.183\times10^9)\approx47.12$ mm，30 mm 已经占 0.637 圈。

**用两句英文交卷。** *The sinusoidal phase lag is 7.2°, within the specified tolerance. For the clock, the one-way delay is twice the rise time, so a distributed model is needed to describe the transition along the trace.* 题目已给匹配条件，不能再凭空断言收端一定有振铃。

### 独立练习 1.9　Plane wave in a dielectric

自编题。*In a homogeneous, lossless, nonmagnetic medium, $\mathbf E=\hat{\mathbf z}\,6\cos(2\pi\cdot10^9t+\beta x)$ V/m. The measured wavelength is 15 cm.* 求传播方向、相速度、$\varepsilon_r$、波阻抗、磁场向量以及 $x_2=8$ cm 相对 $x_1=2$ cm 的相位差。最后检验 $\mathbf E\times\mathbf H$ 的方向。

## 章末回顾与复测

### 一、只用一张草稿纸把第一章重新推出来

先画一条长度为 $\ell$ 的线，写出时延，再画一个周期 $T$ 的余弦。一次行进的距离是 $v_pT$，得到波长。电长度等于“路长占几圈”乘 $2\pi$。如果是一道数字互连题，再画一条上升沿，比较 $t_d/\tau_r$。接着把线沿横截面剪开，标出 $\mathbf E$、$\mathbf H$ 和返回导体。最后用右手确定环路和法向，默写以下三套表达。

| 定律 | 时域微分式 | 时谐式，省略相量上的波浪号 |
|---|---|---|
| Faraday | $\nabla\times\mathbf E=-\partial_t\mathbf B-\mathbf M$ | $\nabla\times\mathbf E=-j\omega\mathbf B-\mathbf M$ |
| Ampère–Maxwell | $\nabla\times\mathbf H=\mathbf J+\partial_t\mathbf D$ | $\nabla\times\mathbf H=\mathbf J+j\omega\mathbf D$ |
| Electric Gauss | $\nabla\cdot\mathbf D=\rho$ | $\nabla\cdot\mathbf D=\rho$ |
| Magnetic Gauss | $\nabla\cdot\mathbf B=0$ | $\nabla\cdot\mathbf B=0$ |

积分式另起一行写。固定边框 $C=\partial S$，闭面记作 $\partial\mathcal V$。

$$
\begin{aligned}
\oint_C\mathbf E\cdot d\boldsymbol\ell &=-\frac{d\Phi_B}{dt}-\int_S\mathbf M\cdot d\mathbf S,\\
\oint_C\mathbf H\cdot d\boldsymbol\ell &=I_{\rm through}+\frac{d\Phi_D}{dt},\\
\int_{\partial\mathcal V}\mathbf D\cdot d\mathbf S&=Q_{\rm enclosed},\\
\int_{\partial\mathcal V}\mathbf B\cdot d\mathbf S&=0.
\end{aligned}
$$

这里 $\Phi_B$ 与 $\Phi_D$ 都是穿过以 $C$ 为边界的指定面的通量。自查时遮住右侧，先说明每一行的物理对象，再把式子补完。

### 二、怎么在英文教材里快速翻到想找的内容

| 要找什么 | 英文节名或醒目标志 | 印刷页 | 本讲义 |
|---|---|---:|---|
| 微波定义与频谱图 | §1.1 Introduction to Microwave Engineering，Fig. 1.1 | 1–2 | 1.2，留意本班下限不同 |
| 端口量、应用与历史 | Applications，Fig. 1.2 | 2–6 | 1.5 |
| 四条微分式、源的单位 | §1.2 Maxwell’s Equations，(1.1a–d) | 6–7 | 1.6 |
| 真空本构关系与电荷守恒 | (1.2)、(1.3) | 7 | 1.6 |
| 闭面、开面、边界 | (1.4)–(1.7)，Fig. 1.3 | 7–8 | 1.7 |
| 余弦相量、恢复实部 | (1.8)–(1.10) | 8 | 1.8 |
| 平方平均与有效值 | (1.11)–(1.13) | 8–9 | 1.8 |
| 时谐方程 | (1.14a–d) | 10 | 1.8 |
| 波速、波长、场强比 | §1.4 The Wave Equation and Basic Plane Wave Solutions，(1.47)–(1.49) | 16–17 | 1.8–1.9 |
| 平均能流、功率 | §1.6 Energy and Power | 25–27 | 1.5、1.8 |
| 聚苯乙烯题 | Problems 1.2 | 45 | 1.9 |
| 逐段建模、阶跃传播图 | Fig. 2.1，Fig. 2.21 | 49、86 | 仅借图理解 1.1、1.3 |

拿实体书练一次。看到 **displacement current** 先翻第 7 页，看到 **phasor form** 翻第 10 页，看到 **phase velocity** 翻第 16 页。老师的 50 ps 和 $1/(\pi\tau_r)$ 在本班课件第 3 页，要靠读图和推理记住。不要假定考场能打开本讲义。

### 三、章末独立自测　建议 35 分钟

以下均为自编训练，未发现本班第一章单独布置的作业。先只看英文题目，写出条件、起手式、单位和一句结果检查。做完可以分题提交。

**A · 频段与材料。** *A monochromatic wave has a free-space wavelength of 24 mm and a wavelength of 16 mm in a nonmagnetic lossless homogeneous dielectric. Find the frequency, the band used in the course slides, the phase velocity and the relative permittivity.*

**B · 延迟与相位。** *Two matched traces have lengths of 8 cm and 14 cm. Both have a propagation velocity of $2.0\times10^8$ m/s. Identical steps are launched simultaneously. Find the arrival-time difference. If the steps are replaced by in-phase 1 GHz sinusoids, find the phase of the longer trace output relative to the shorter one.* 用时间差再独立算一遍相位差。

**C · 边沿。** *A 25 MHz clock has a 10%–90% rise time of 64 ps. Assume a linear ramp and a trace delay of 240 ps.* 按课件定义求整段上升时间和上转折频率。对比 $t_d/T$ 和 $t_d/\tau_r$，说明只看 25 MHz 会漏掉什么。

**D · 物理解释与积分。** *A 20 pF ideal capacitor is charged at a constant rate of 0.25 V/ns. Sketch two surfaces bounded by the same loop around its lead. Evaluate the circulation of the magnetic field using each surface.* 说明极板间是否有自由电子穿越。再从微分式推导连续性方程。

**E · 相量与场。** *For a wave in a lossless, nonmagnetic, uniform medium, $\widetilde{\mathbf E}=\hat{\mathbf x}\,8e^{-j40\pi z}$ V/m and $f=3$ GHz. Use the $e^{j\omega t}$ convention.* 求实时间波形、传播方向、波长、相速度、介电常数、磁场相量和平均功率密度。这里的 8 是峰值。

### 四、隔天复测　建议 20 分钟

1. 不翻书，先写一遍时域微分四式。给真空电容画图，再从其中一式解释为什么理想电容在充电时有电流。把两条旋度式改成时谐式。
2. 有人说“线路传输正弦波时两端同相，因此可以视为同一个理想节点”。请自选线长和频率构造一个能直接画出来的反例。
3. 一条线的首个回波在发出后 1.6 ns 返回，速度 15 cm/ns。求单程长度。若断开原有回波条件、改成理想匹配，远端何时开始响应，原端还应不应该看到同样的回波？
4. 一张纸只写了 $6.3\ \mathrm{GHz}$。还原老师课件的 50 ps 估算，解释它属于哪个波段、为什么超过该频率仍可能有频谱分量。
5. 一平面波沿 $-z$ 传播，电场正峰朝 $+y$，介质非磁性且 $\varepsilon_r=9$。不看图判断磁场对应方向，再把 9 改为 4，说清频率固定时速度、波长与波阻抗如何变化。

### 五、回听与课件对照

| 第一章课件页 | 主题 | 录播定位 | 回到讲义 |
|---|---|---|---|
| 1–2 | 微波范围与字母频段 | 第 02 节 23:28、27:33、39:59 | 1.2 |
| 3 | 梯形波包络与 50 ps | 第 03 节 15:52、17:57、19:26 | 1.4 |
| 4 | 尺寸与电波长 | 第 03 节 24:10，第 09 节 20:48 补传播 | 1.1、1.3 |
| 5 | 从场到端口量 | 第 03 节 27:13 | 1.5 |
| 6–8 | 应用、历史与三位学者 | 第 03 节 33:02、47:40、48:51 | 1.5 |
| 9 | 写四式、讲含义、等效磁流 | 第 04 节 05:35、09:52、12:18、16:21 | 1.6 |
| 10 | 两个积分定理 | 第 04 节 18:06、18:50 | 1.7 |
| 11 | 时间微分和空间变化 | 第 04 节 19:42、20:49 | 1.8 |

第 02 节为第 1 周周四第 4 节，第 03、04 节为第 2 周周二第 3、4 节，第 09 节为第 4 周周六第 3 节。以上为本机录播起点计时的片段定位，来自转写检索和对应原音抽听，没有把整堂课记成人工逐秒听审。补充例题用《第二章补充 1》第 6、23 页。未标作课件、教材或旧卷的例子和插图为本讲义自编。

**第一章到这里结束。** 如果你能用“传播需要时间”解释同一条线上两端的电压差，又能从麦克斯韦方程推回波速，就已经把本章开头和结尾接上了。检验这件事最好的办法，是挑一道没看过解答的题从第一行写起。




[习题解析网页](./microwave-answers.html)
