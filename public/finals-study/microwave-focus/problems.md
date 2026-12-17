# 微波技术 · 120 道英文专项题

120 道自编变式，按唐旻班的课堂重点和作业方法编排。先独立写出第一行关系，再按需展开提示或解析。每题下方可回到对应讲解。

## 约定与教材定位

统一用 $e^{j\omega t}$。取 $c=3.00\times10^8$ m/s，非磁性介质。除非另有说明，传输线均匀无耗，$d$ 从负载向源量。支节和主线各按自己的波长归一化。

S 参数使用相同实参考阻抗 $50\,\Omega$ 和归一化功率波，$|a_i|^2$、$|b_i|^2$ 以瓦计。未提及的未激励端口匹配。电压题按题面标明的峰值或有效值计算。

矩形腔全填充、弱损耗。铜壁取 $\sigma=5.80\times10^7$ S/m，$\mu_0=4\pi\times10^{-7}$ H/m，$\eta\simeq377/\sqrt{\varepsilon_r}\,\Omega$。讲义原例按原题的铜参数计算。

S 组对照 Pozar 第四版 §4.3–4.4，M 组 §2.4、§5.2–5.4，R 组 §6.1–6.3，T 组 §2.3、§2.7–2.8，W 组 §3.2–3.3、§3.8，E 组第 1 章和课堂高速互连补充。

## 先练这 12 题

[S06](#S06) · [S16](#S16) · [S23](#S23) · [S30](#S30) · [M06](#M06) · [M13](#M13) · [M15](#M15) · [M22](#M22) · [R09](#R09) · [R13](#R13) · [R17](#R17) · [R24](#R24)

## 全部题面

### S　S 参数与网络

<a id="S01"></a>

#### S01　读下标 · 基础

With only port 3 excited, $a_3=2$ and $b_1=-j0.8$. Which S-parameter is measured? Give its magnitude and phase.

[分步解析](#a-S01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="S02"></a>

#### S02　匹配端有无出射波 · 基础

Port 2 is matched and unexcited while $a_1=1$. If $S_{21}=0.6j$, find $a_2$ and $b_2$. How much power reaches port 2?

[分步解析](#a-S02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="S03"></a>

#### S03　只给一列 · 基础

A four-port has first column $[0.1,j0.5,0.4,0]^T$. Drive port 1 with 10 W and match all other ports. Find reflected, transmitted and dissipated power.

[分步解析](#a-S03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="S04"></a>

#### S04　回波损耗反推 · 基础

A load has a return loss of 20 dB. Find the reflected power for 5 W incident and the VSWR.

[分步解析](#a-S04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#snet)

<a id="S05"></a>

#### S05　正反向幅度相等 · 基础

For equal real reference impedances, $S_{12}=0.5j$ and $S_{21}=-0.5j$. Does equal transmission magnitude imply reciprocity?

[分步解析](#a-S05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="S06"></a>

#### S06　酉矩阵的交叉项 · 应用

Is $S=\frac1{\sqrt2}\begin{bmatrix}1&j\\j&1\end{bmatrix}$ matched, reciprocal and lossless?

[分步解析](#a-S06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="S07"></a>

#### S07　两列各自合格 · 应用

A measured two-port has $S=\frac1{\sqrt2}\begin{bmatrix}1&1\\1&1\end{bmatrix}$. Can it be passive? Demonstrate your answer with an excitation.

[分步解析](#a-S07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="S08"></a>

#### S08　补一个未知相位 · 应用

A symmetric reciprocal lossless two-port has $S_{11}=S_{22}=0.6$ and $S_{21}=t$. Find all possible complex values of $t$.

[分步解析](#a-S08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="S09"></a>

#### S09　从阻抗得到传输相位 · 基础

A matched reciprocal lossless line has electrical length $135^\circ$. Write its scattering matrix and evaluate the insertion loss.

[分步解析](#a-S09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sold)

<a id="S10"></a>

#### S10　反推隔离口 · 应用

Port 2 is driven with 2 W. The only nonzero entries of column 2 are $S_{12}=0.6$ and $S_{42}=0.3e^{-j\pi/4}$. Find the isolated port other than the drive port, $P_4$ and $IL_{2\to4}$.

[分步解析](#a-S10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#snet)

<a id="S11"></a>

#### S11　同相输入 · 应用

Given $S_{31}=0.5$ and $S_{32}=j0.5$, set $a_1=a_2=1$ with port 3 matched. Find $b_3$ and the power at port 3.

[分步解析](#a-S11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="S12"></a>

#### S12　使输出相消 · 应用

For $b_3=0.5a_1+j0.5a_2$ with $a_1=1$, choose $a_2$ for a null. What if the phase of $a_2$ is then reversed by $180^\circ$?

[分步解析](#a-S12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="S13"></a>

#### S13　从双激励还原一行 · 应用

Measurements give $b_1=0.7+j0.2$ for $a=(1,1)^T$ and $b_1=0.3-j0.2$ for $a=(1,-1)^T$. Recover the first row of $S$.

[分步解析](#a-S13)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="S14"></a>

#### S14　端口与内部功率 · 应用

A two-port has $S_{11}=0.3$ and $S_{21}=0.8$ with port 2 matched. What fraction of the power accepted at port 1 reaches the load?

[分步解析](#a-S14)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#shw)

<a id="S15"></a>

#### S15　反推负载 · 综合

A two-port has $S_{11}=0.1,\ S_{22}=0.2,\ S_{12}=S_{21}=0.5$. The measured input reflection is $0.225$. Find the load impedance for $Z_0=50\,\Omega$.

[分步解析](#a-S15)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S16"></a>

#### S16　两个端口同时返回 · 综合

A three-port obeys $b_1=0.1a_1+0.3a_2+0.4a_3$, $b_2=0.3a_1+0.2a_3$, $b_3=0.4a_1+0.2a_2$. Port 2 is open and port 3 shorted. Find $\Gamma_{\rm in,1}$.

[分步解析](#a-S16)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S17"></a>

#### S17　级联的内部回波 · 应用

Two networks A then B share a reference impedance. $A_{21}=0.8,\ A_{22}=0.5,\ B_{11}=0.4,\ B_{21}=0.6$. Find the forward transmission with matched output.

[分步解析](#a-S17)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#cascade)

<a id="S18"></a>

#### S18　级联相位反转 · 应用

If $A_{21}=0.7,\ B_{21}=-j0.6,\ A_{22}=j0.5,\ B_{11}=j0.4$, find the composite $S_{21}$ and its phase.

[分步解析](#a-S18)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#cascade)

<a id="S19"></a>

#### S19　用传输矩阵先后相乘 · 应用

A series $25\,\Omega$ resistor precedes a shunt $0.02$ S conductance. Find the ABCD matrix and the input impedance with a $50\,\Omega$ load. Use output current directed toward the load.

[分步解析](#a-S19)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#cascade)

<a id="S20"></a>

#### S20　两线同向与反向 · 应用

Two identical coupled lines are launched at $(3,1)$ V. Find the even and odd amplitudes per line. If their voltage gains are $0.8$ and $0.5$, find both output voltages.

[分步解析](#a-S20)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#odd)

<a id="S21"></a>

#### S21　是否存在匹配无耗三端口 · 综合

Can a reciprocal lossless three-port be matched at all ports? Give a column-orthogonality argument.

[分步解析](#a-S21)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="S22"></a>

#### S22　理想变换器的散射描述 · 综合

A lossless reciprocal two-port has $S_{11}=0.6$ and $S_{21}=0.8$. Determine $S_{12}, S_{22}$ and the matched-output input resistance for $Z_0=50\,\Omega$.

[分步解析](#a-S22)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="S23"></a>

#### S23　三口短接与抵消 · 应用

A four-port has $S_{11}=j0.18,\ S_{13}=0.28284271+j0.28284271,\ S_{31}=0.28284271+j0.28284271,\ S_{33}=0$. Drive port 1 with 2 W incident. Terminate port 3 in a short circuit and match the remaining ports. Find the input reflection, return loss and net power delivered to port 3.

[分步解析](#a-S23)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S24"></a>

#### S24　换激励口再开路 · 应用

A four-port has $S_{22}=0.1,\ S_{24}=j0.25,\ S_{42}=j0.25,\ S_{44}=0$. Drive port 2 with 2 W incident. Terminate port 4 in an open circuit and match the remaining ports. Find the input reflection, return loss and net power delivered to port 4.

[分步解析](#a-S24)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S25"></a>

#### S25　非互易时分别读两项 · 综合

A four-port has $S_{33}=0.15,\ S_{31}=0.3,\ S_{13}=0.4,\ S_{11}=-0.2$. Drive port 3 with 2 W incident. Terminate port 1 in a short circuit and match the remaining ports. Find the input reflection, return loss and net power delivered to port 1.

[分步解析](#a-S25)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S26"></a>

#### S26　多次返回与开路 · 综合

A four-port has $S_{11}=-0.15,\ S_{12}=0.5,\ S_{21}=0.5,\ S_{22}=0.2$. Drive port 1 with 2 W incident. Terminate port 2 in an open circuit and match the remaining ports. Find the input reflection, return loss and net power delivered to port 2.

[分步解析](#a-S26)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S27"></a>

#### S27　纯电阻端接 · 综合

A four-port has $S_{22}=j0.1,\ S_{21}=j0.3,\ S_{12}=j0.3,\ S_{11}=0.2$. Drive port 2 with 2 W incident. Terminate port 1 in $Z_L=(100)\,\Omega$ and match the remaining ports. Find the input reflection, return loss and net power delivered to port 1.

[分步解析](#a-S27)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S28"></a>

#### S28　低阻端接与负反射 · 综合

A four-port has $S_{11}=0.12,\ S_{14}=0.32,\ S_{41}=0.32,\ S_{44}=0.15$. Drive port 1 with 2 W incident. Terminate port 4 in $Z_L=(12.5)\,\Omega$ and match the remaining ports. Find the input reflection, return loss and net power delivered to port 4.

[分步解析](#a-S28)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S29"></a>

#### S29　纯电抗端接 · 综合

A four-port has $S_{44}=j0.06,\ S_{42}=0.3,\ S_{24}=0.3,\ S_{22}=-j0.2$. Drive port 4 with 2 W incident. Terminate port 2 in $Z_L=(j100)\,\Omega$ and match the remaining ports. Find the input reflection, return loss and net power delivered to port 2.

[分步解析](#a-S29)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="S30"></a>

#### S30　复负载与非互易通道 · 综合

A four-port has $S_{33}=0.1,\ S_{32}=j0.4,\ S_{23}=0.25,\ S_{22}=j0.1$. Drive port 3 with 2 W incident. Terminate port 2 in $Z_L=(50-j50)\,\Omega$ and match the remaining ports. Find the input reflection, return loss and net power delivered to port 2.

[分步解析](#a-S30)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

### M　单支节与阻抗匹配

<a id="M01"></a>

#### M01　并联支节从哪里起算 · 基础

A $75\,\Omega$ line is terminated by $60+j30\,\Omega$. Compute the normalized quantity to plot for a shunt stub. Can a lossless stub be placed directly at the load?

[分步解析](#a-M01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M02"></a>

#### M02　串联的符号 · 基础

At the chosen point $z=1+j$. Find the shortest open-circuited series stub of equal characteristic impedance.

[分步解析](#a-M02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="M03"></a>

#### M03　为什么只调长度不够 · 基础

At a fixed tee $y=0.8+j1.4$. What is the smallest possible $|\Gamma|$ using one lossless shunt stub?

[分步解析](#a-M03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="M04"></a>

#### M04　短路并联 · 基础

At the tee $y=1+j\sqrt3$. Find the shortest short-circuited shunt stub.

[分步解析](#a-M04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="M05"></a>

#### M05　长度换算 · 基础

A design gives $(d,l)=(0.18,0.32)\lambda_g$ at 2 GHz. The phase velocity is $1.8\times10^8$ m/s. Give both physical dimensions in millimetres.

[分步解析](#a-M05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#stubhw)

<a id="M06"></a>

#### M06　换一种端接 · 应用

A matched design uses an open shunt stub of $0.38\lambda_g$. Replace it by the shortest shorted stub with the same $Z_0$. Should the tee move?

[分步解析](#a-M06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M07"></a>

#### M07　两组答案不能拆配 · 应用

Two candidate tees present $1+j0.8$ and $1-j0.8$. A stub designed for the first is moved to the second. Find the new VSWR.

[分步解析](#a-M07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M08"></a>

#### M08　特性阻抗不同 · 应用

On a $50\,\Omega$ main line the tee has $y=1-j$. A $100\,\Omega$ open shunt stub is available. Find its shortest length in stub wavelengths.

[分步解析](#a-M08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="M09"></a>

#### M09　串联支节阻抗不同 · 应用

At the insertion point $z=1+j0.5$ on a $50\,\Omega$ line. Find the shortest $25\,\Omega$ shorted series stub.

[分步解析](#a-M09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="M10"></a>

#### M10　Smith 圆图转多少 · 应用

A load has $\Gamma_L=0.5\angle120^\circ$. Move $0.1\lambda_g$ toward the generator. Find the reflection coefficient there and the first voltage maximum measured from the load.

[分步解析](#a-M10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#smith)

<a id="M11"></a>

#### M11　四分之一波长变换 · 应用

Match a $200\,\Omega$ resistor to $50\,\Omega$ at 3 GHz using a quarter-wave line with $v_p=2.4\times10^8$ m/s. Find its impedance and shortest length.

[分步解析](#a-M11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#double)

<a id="M12"></a>

#### M12　复负载先走到哪里 · 综合

A load on a $50\,\Omega$ line has $\Gamma_L=0.5\angle90^\circ$. Before a quarter-wave transformer, move to the nearest real-impedance plane toward the generator. Find $d$ and $Z_t$ for a $50\,\Omega$ source line.

[分步解析](#a-M12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#smith)

<a id="M13"></a>

#### M13　正切丢掉的一根 · 综合

For a shunt match let $y_L=0.5+j0.5$. Find both tee positions in $0\le d<\lambda_g/2$ and both open stub lengths.

[分步解析](#a-M13)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M14"></a>

#### M14　固定间距的限制 · 综合

Two shunt stubs are separated by $\lambda_g/8$. The normalized conductance at the first tee is 3. Can any first stub yield unit conductance at the second tee?

[分步解析](#a-M14)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#double)

<a id="M15"></a>

#### M15　并联开路与感性负载 · 应用

Match $Z_L=(80+j30)\,\Omega$ to a $50\,\Omega$ main line with one $50\,\Omega$ open-circuited shunt stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M15)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M16"></a>

#### M16　并联开路与容性负载 · 应用

Match $Z_L=(25-j15)\,\Omega$ to a $50\,\Omega$ main line with one $50\,\Omega$ open-circuited shunt stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M16)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M17"></a>

#### M17　串联开路与正电抗 · 应用

Match $Z_L=(45+j60)\,\Omega$ to a $75\,\Omega$ main line with one $75\,\Omega$ open-circuited series stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M17)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="M18"></a>

#### M18　串联开路与负电抗 · 应用

Match $Z_L=(120-j45)\,\Omega$ to a $75\,\Omega$ main line with one $75\,\Omega$ open-circuited series stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M18)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="M19"></a>

#### M19　纯电阻与并联短路 · 应用

Match $Z_L=(100)\,\Omega$ to a $50\,\Omega$ main line with one $50\,\Omega$ short-circuited shunt stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M19)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M20"></a>

#### M20　串联短路与负角换算 · 应用

Match $Z_L=(30+j20)\,\Omega$ to a $50\,\Omega$ main line with one $50\,\Omega$ short-circuited series stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M20)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="M21"></a>

#### M21　从导纳落点选短支节 · 应用

Match $Z_L=(30-j30)\,\Omega$ to a $60\,\Omega$ main line with one $60\,\Omega$ short-circuited shunt stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M21)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M22"></a>

#### M22　用正切求串联长度 · 应用

Match $Z_L=(75+j25)\,\Omega$ to a $50\,\Omega$ main line with one $50\,\Omega$ short-circuited series stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M22)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="M23"></a>

#### M23　异阻抗并联开路 · 综合

Match $Z_L=(120+j40)\,\Omega$ to a $75\,\Omega$ main line with one $50\,\Omega$ open-circuited shunt stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M23)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M24"></a>

#### M24　异阻抗串联开路 · 综合

Match $Z_L=(30-j40)\,\Omega$ to a $50\,\Omega$ main line with one $75\,\Omega$ open-circuited series stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M24)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="M25"></a>

#### M25　异阻抗并联短路 · 综合

Match $Z_L=(65-j35)\,\Omega$ to a $50\,\Omega$ main line with one $100\,\Omega$ short-circuited shunt stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M25)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="M26"></a>

#### M26　异阻抗串联短路 · 综合

Match $Z_L=(90+j45)\,\Omega$ to a $75\,\Omega$ main line with one $50\,\Omega$ short-circuited series stub. Find both pairs $(D,L)=(d/\lambda_g,l/\lambda_s)$ in $[0,0.5)$ and select the shorter stub.

[分步解析](#a-M26)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="M27"></a>

#### M27　并联支节做长 · 综合

A $50\,\Omega$ line feeds $Z_L=(80+j30)\,\Omega$. An equal-impedance open shunt stub is placed at $d=0.195205\lambda_g$. Its specified length is $0.405960\lambda_g$, but the built length is $0.415960\lambda_g$. Calculate the actual input reflection at the junction, the VSWR and the required length correction.

[分步解析](#a-M27)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="M28"></a>

#### M28　并联支节做短 · 综合

A $50\,\Omega$ line feeds $Z_L=(25-j15)\,\Omega$. An equal-impedance open shunt stub is placed at $d=0.464834\lambda_g$. Its specified length is $0.390251\lambda_g$, but the built length is $0.370251\lambda_g$. Calculate the actual input reflection at the junction, the VSWR and the required length correction.

[分步解析](#a-M28)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="M29"></a>

#### M29　串联支节做长 · 综合

A $75\,\Omega$ line feeds $Z_L=(45+j60)\,\Omega$. An equal-impedance open series stub is placed at $d=0.041667\lambda_g$. Its specified length is $0.113593\lambda_g$, but the built length is $0.138593\lambda_g$. Calculate the actual input reflection at the junction, the VSWR and the required length correction.

[分步解析](#a-M29)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="M30"></a>

#### M30　串联支节做短 · 综合

A $75\,\Omega$ line feeds $Z_L=(120-j45)\,\Omega$. An equal-impedance open series stub is placed at $d=0.356301\lambda_g$. Its specified length is $0.155960\lambda_g$, but the built length is $0.140960\lambda_g$. Calculate the actual input reflection at the junction, the VSWR and the required length correction.

[分步解析](#a-M30)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

### R　谐振器与矩形腔

<a id="R01"></a>

#### R01　低于截止的目标 · 基础

An air-filled rectangular cavity has $a=30$ mm. Can any finite length give a $\mathrm{TE}_{101}$ resonance at 4 GHz?

[分步解析](#a-R01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#length6)

<a id="R02"></a>

#### R02　哪条边不会改变频率 · 基础

For a uniformly filled $\mathrm{TE}_{102}$ cavity, halve $b$ while keeping $a,d$ fixed. Which of the resonance frequency and the conductor Q must be recalculated?

[分步解析](#a-R02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#length6)

<a id="R03"></a>

#### R03　数半波 · 基础

At the desired frequency $\lambda_g=42$ mm. Give the two shortest cavity lengths for the $\mathrm{TE}_{10\ell}$ family. What does the integer count?

[分步解析](#a-R03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="R04"></a>

#### R04　反求填充介质 · 应用

A cavity with $a=40$ mm and $d=30$ mm resonates in $\mathrm{TE}_{101}$ at 5 GHz. Infer $\varepsilon_r$.

[分步解析](#a-R04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="R05"></a>

#### R05　从尺寸识别模式 · 应用

For $a=30$ mm, $d=40$ mm and air filling, the transverse indices are $(1,0)$. A resonance occurs at $\sqrt{13}\times2.5$ GHz. Find the longitudinal index.

[分步解析](#a-R05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="R06"></a>

#### R06　介质损耗上限 · 应用

A uniformly filled cavity has $\tan\delta=5\times10^{-4}$. Could perfect walls yield $Q_0=3000$? Find the actual $Q_0$ for $Q_c=6000$.

[分步解析](#a-R06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#loss6)

<a id="R07"></a>

#### R07　表面电阻的比例 · 应用

At the same frequency and permeability, the wall conductivity is increased fourfold. If initially $Q_c=3000$ and $Q_d=3000$, find the new unloaded Q.

[分步解析](#a-R07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#loss6)

<a id="R08"></a>

#### R08　反推介质损耗角正切 · 应用

For a filled resonator, $Q_L=1000$, $Q_e=4000$ and $Q_c=2000$. Find $Q_0$ and $\tan\delta$. Assume only these loss channels.

[分步解析](#a-R08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#loss6)

<a id="R09"></a>

#### R09　开路四分之一波长 · 基础

An open-ended lossless line is one quarter wavelength long. Classify its input resonance and predict the shift in reactance sign just above resonance.

[分步解析](#a-R09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#line6)

<a id="R10"></a>

#### R10　短路三倍四分之一波长 · 基础

A shorted stub has length $3\lambda_g/4$. Classify the resonance. Would opening the far end interchange the type?

[分步解析](#a-R10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#line6)

<a id="R11"></a>

#### R11　同一根线的两种谐振 · 应用

A shorted nondispersive line is 30 mm long with $v_p=1.8\times10^8$ m/s. Find the lowest positive series and parallel resonances.

[分步解析](#a-R11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#line6)

<a id="R12"></a>

#### R12　开路整波长的有限峰值 · 应用

An open $60\,\Omega$ line is one wavelength long with $\alpha l=0.012$. Estimate its resonant resistance and unloaded Q for weak loss and negligible dispersion.

[分步解析](#a-R12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#resonator)

<a id="R13"></a>

#### R13　串联等效参数 · 应用

A shorted half-wave $50\,\Omega$ line resonates at 2 GHz with $\alpha l=0.01$. Find the equivalent series $R,L,C$ near resonance. Assume weak loss and constant phase velocity.

[分步解析](#a-R13)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#line6)

<a id="R14"></a>

#### R14　带宽和外部加载 · 应用

A narrow isolated peak is centered at 6 GHz and its half-power points are 5.997 and 6.003 GHz. If $Q_0=2500$, find $Q_L$ and $Q_e$.

[分步解析](#a-R14)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#quality)

<a id="R15"></a>

#### R15　可行的公差 · 综合

An air-filled $\mathrm{TE}_{101}$ cavity has $a=40$ mm, $d=30$ mm. Estimate the frequency change if $d$ increases by 0.30 mm. Hold $a$ fixed.

[分步解析](#a-R15)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="R16"></a>

#### R16　双端口加载 · 综合

A cavity has $Q_0=12000$ and two independent external channels with $Q_{e1}=6000$ and $Q_{e2}=4000$. Find the loaded Q and bandwidth at 10 GHz. Remove only the second coupler and repeat.

[分步解析](#a-R16)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#quality)

<a id="R17"></a>

#### R17　空气腔的基模 · 应用

Design a copper $\mathrm{TE}_{101}$ cavity with $a=40$ mm, $b=20$ mm, $\varepsilon_r=1$ and $\tan\delta=0$ for $5$ GHz. Find $d$, $Q_c$ and $Q_0$. Check the target frequency from the resulting dimensions.

[分步解析](#a-R17)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="R18"></a>

#### R18　同频率的二阶腔 · 综合

Design a copper $\mathrm{TE}_{102}$ cavity with $a=40$ mm, $b=20$ mm, $\varepsilon_r=1$ and $\tan\delta=0$ for $5$ GHz. Find $d$, $Q_c$ and $Q_0$. With $Q_e=9500$, also estimate $Q_L$ and the isolated half-power bandwidth.

[分步解析](#a-R18)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="R19"></a>

#### R19　改变宽边尺寸 · 应用

Design a copper $\mathrm{TE}_{101}$ cavity with $a=48$ mm, $b=20$ mm, $\varepsilon_r=2.25$ and $\tan\delta=0.0004$ for $5$ GHz. Find $d$, $Q_c$ and $Q_0$. Check the target frequency from the resulting dimensions.

[分步解析](#a-R19)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="R20"></a>

#### R20　只改变窄边尺寸 · 综合

Design a copper $\mathrm{TE}_{101}$ cavity with $a=48$ mm, $b=12$ mm, $\varepsilon_r=2.25$ and $\tan\delta=0.0004$ for $5$ GHz. Find $d$, $Q_c$ and $Q_0$. With $Q_e=7000$, also estimate $Q_L$ and the isolated half-power bandwidth.

[分步解析](#a-R20)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="R21"></a>

#### R21　高介电常数与二阶腔 · 应用

Design a copper $\mathrm{TE}_{102}$ cavity with $a=32$ mm, $b=16$ mm, $\varepsilon_r=4$ and $\tan\delta=0.0008$ for $4$ GHz. Find $d$, $Q_c$ and $Q_0$. Check the target frequency from the resulting dimensions.

[分步解析](#a-R21)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="R22"></a>

#### R22　刚超过截止频率 · 应用

Design a copper $\mathrm{TE}_{101}$ cavity with $a=30$ mm, $b=12$ mm, $\varepsilon_r=1$ and $\tan\delta=0$ for $5.1$ GHz. Find $d$, $Q_c$ and $Q_0$. Check the target frequency from the resulting dimensions.

[分步解析](#a-R22)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="R23"></a>

#### R23　第三个纵向半波 · 综合

Design a copper $\mathrm{TE}_{103}$ cavity with $a=24$ mm, $b=10$ mm, $\varepsilon_r=2.56$ and $\tan\delta=0.0002$ for $8$ GHz. Find $d$, $Q_c$ and $Q_0$. With $Q_e=4500$, also estimate $Q_L$ and the isolated half-power bandwidth.

[分步解析](#a-R23)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="R24"></a>

#### R24　空气腔接外部耦合器 · 综合

Design a copper $\mathrm{TE}_{101}$ cavity with $a=22.86$ mm, $b=10.16$ mm, $\varepsilon_r=1$ and $\tan\delta=0$ for $10$ GHz. Find $d$, $Q_c$ and $Q_0$. With $Q_e=6000$, also estimate $Q_L$ and the isolated half-power bandwidth.

[分步解析](#a-R24)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

### T　传输线与暂态

<a id="T01"></a>

#### T01　复负载的反射系数 · 基础

A $50\,\Omega$ line feeds $50+j50\,\Omega$. Find $\Gamma_L$ in polar form and the fraction of incident power reflected.

[分步解析](#a-T01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="T02"></a>

#### T02　反推复阻抗 · 基础

On a $75\,\Omega$ line, $\Gamma_L=-j0.5$. Recover $Z_L$. Is it capacitive or inductive?

[分步解析](#a-T02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="T03"></a>

#### T03　半波与四分之一波 · 基础

A $50\,\Omega$ line ends in $25\,\Omega$. Compare the input resistances at lengths $0.25\lambda_g$, $0.5\lambda_g$ and $0.75\lambda_g$.

[分步解析](#a-T03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#zin)

<a id="T04"></a>

#### T04　从开短路反求线参数 · 应用

A uniform lossless line gives $Z_{\rm sc}=j30\,\Omega$ and $Z_{\rm oc}=-j120\,\Omega$ at the same frequency. Find $Z_0$ and the shortest electrical length.

[分步解析](#a-T04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#zin)

<a id="T05"></a>

#### T05　八分之一波长 · 应用

Compute $Z_{\rm in}$ for a $50\,\Omega$ line of length $\lambda_g/8$ terminated in $100\,\Omega$. Check the sign by rotating $\Gamma$.

[分步解析](#a-T05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#linehw)

<a id="T06"></a>

#### T06　驻波最小位置 · 应用

On a $50\,\Omega$ line the VSWR is 3. The first voltage minimum is $\lambda_g/8$ from the load toward the generator. Find $Z_L$.

[分步解析](#a-T06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="T07"></a>

#### T07　用电压极值求净功率 · 应用

A $50\,\Omega$ lossless line has peak voltage envelopes $V_{\max}=12$ V and $V_{\min}=4$ V. Determine the forward and net average powers.

[分步解析](#a-T07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#power)

<a id="T08"></a>

#### T08　有损线的往返 · 应用

A matched generator launches 1 W into a line with 3 dB one-way loss. $|\Gamma_L|=0.5$. Find the load dissipation and the reflected power reaching the source.

[分步解析](#a-T08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#power)

<a id="T09"></a>

#### T09　从测量平面去嵌 · 应用

At the input of a uniform line $|\Gamma_{\rm in}|=0.25$. The line has a one-way power loss of 3.0103 dB and real $Z_0$. Recover $|\Gamma_L|$ and its return loss.

[分步解析](#a-T09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="T10"></a>

#### T10　阶跃初值 · 基础

A 6 V Thevenin step with $R_g=25\,\Omega$ drives a $50\,\Omega$ line of one-way delay 2 ns. The far end is open. Find the source-end voltage at 1 ns and the load voltage just after 2 ns.

[分步解析](#a-T10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#step)

<a id="T11"></a>

#### T11　第二次跳变 · 应用

A 9 V step with source resistance $100\,\Omega$ drives a $50\,\Omega$ open line of delay $T$. Find the load voltage at $T^+$ and $3T^+$. What is the final value?

[分步解析](#a-T11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#step)

<a id="T12"></a>

#### T12　负载短路的电流 · 应用

A matched source launches a 3 V step down a $75\,\Omega$ line. Find the load voltage and current at first arrival at a short circuit. Take current positive into the load.

[分步解析](#a-T12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#step)

<a id="T13"></a>

#### T13　初始像短路的电容 · 综合

A matched source launches a 2 V step toward a $100$ pF capacitor on a $50\,\Omega$ line. Find the capacitor voltage 5 ns after arrival. Assume zero initial charge.

[分步解析](#a-T13)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#step)

<a id="T14"></a>

#### T14　由分布参数求传播 · 应用

A lossless line has $L'=250$ nH/m and $C'=100$ pF/m. Find $Z_0$, $v_p$ and the delay of 40 cm.

[分步解析](#a-T14)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="T15"></a>

#### T15　从相移反求线长 · 综合

A matched line has $v_p=2\times10^8$ m/s. At 1 GHz its transmission phase is $-90^\circ$ modulo $360^\circ$. The length is between 20 and 40 cm. Find it.

[分步解析](#a-T15)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#zin)

<a id="T16"></a>

#### T16　复源与最大功率 · 综合

A Thevenin generator has $Z_g=25+j10\,\Omega$ and an open-circuit rms voltage of 10 V. What impedance should the lossless network present to the source for maximum power, and what is that power?

[分步解析](#a-T16)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#power)

### W　波导与平面线

<a id="W01"></a>

#### W01　矩形波导主模 · 基础

An air-filled guide has $a=40$ mm and $b=20$ mm. Identify the dominant mode, its cutoff and the next cutoff.

[分步解析](#a-W01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="W02"></a>

#### W02　模式是否合法 · 基础

Which of $\mathrm{TE}_{00},\mathrm{TE}_{01},\mathrm{TM}_{10},\mathrm{TM}_{11}$ are valid nonzero modes of a hollow rectangular waveguide?

[分步解析](#a-W02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="W03"></a>

#### W03　不漏掉简并模式 · 应用

A rectangular air guide has $a=60$ mm and $b=40$ mm. List all propagating modes at 5 GHz, excluding modes at cutoff.

[分步解析](#a-W03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#wavehw)

<a id="W04"></a>

#### W04　介质填充的影响 · 应用

An air-filled guide has a dominant cutoff at 9 GHz. Fill it with a uniform nonmagnetic medium of $\varepsilon_r=2.25$. Can an 8 GHz wave propagate in the dominant mode? Find its guide wavelength.

[分步解析](#a-W04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="W05"></a>

#### W05　相速度与群速度 · 应用

At 10 GHz a lossless air guide operates in a mode with $f_c=6$ GHz. Find $\beta,v_p,v_g$.

[分步解析](#a-W05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="W06"></a>

#### W06　TE 与 TM 波阻抗 · 应用

For the same allowed pair $(m,n)$ in air, $f_c/f=0.6$. Find both TE and TM wave impedances. Use $\eta=377\,\Omega$.

[分步解析](#a-W06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="W07"></a>

#### W07　截止以下的衰减 · 应用

A below-cutoff air guide has $f_c=10$ GHz and $f=8$ GHz. Find the length for a 20 dB field decrease of a single decaying mode. Ignore interface effects.

[分步解析](#a-W07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#below)

<a id="W08"></a>

#### W08　反推波导宽边 · 应用

At 10 GHz an air-filled rectangular guide in $\mathrm{TE}_{10}$ has $\lambda_g=50$ mm. Determine $a$.

[分步解析](#a-W08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#wavehw)

<a id="W09"></a>

#### W09　工作频段约束 · 综合

Design an air guide with $b=a/2$ for strictly single-mode operation throughout 8–12 GHz. Give the allowable interval for $a$.

[分步解析](#a-W09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#wavehw)

<a id="W10"></a>

#### W10　平行板最低高阶模 · 应用

Two perfect parallel plates in air are 10 mm apart. Which guided mode families can propagate at 12 GHz and at 18 GHz? Assume infinite width.

[分步解析](#a-W10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#real)

<a id="W11"></a>

#### W11　微带的有效介电常数 · 应用

A quasi-TEM microstrip has a measured guided wavelength of 25 mm at 6 GHz. Infer $\varepsilon_{\rm eff}$ and the length of a $90^\circ$ section. Neglect dispersion.

[分步解析](#a-W11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#real)

<a id="W12"></a>

#### W12　波导封端成腔 · 综合

An air guide has $a=25$ mm, $b=10$ mm. At 10 GHz, close both ends with perfect conductors. Find the shortest length for the $\mathrm{TE}_{10}$ transverse pattern.

[分步解析](#a-W12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

### E　电磁与高速信号

<a id="E01"></a>

#### E01　频段与介质 · 基础

A 10 GHz carrier enters a lossless medium with $\varepsilon_r=4$. State its microwave band and wavelengths in air and in the medium.

[分步解析](#a-E01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#bands)

<a id="E02"></a>

#### E02　时延与相位 · 基础

A 10 cm trace has $v_p=2\times10^8$ m/s. Find its delay and the unwrapped phase lag at 100 MHz and 1 GHz.

[分步解析](#a-E02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#first)

<a id="E03"></a>

#### E03　低时钟快边沿 · 应用

A 10 MHz clock has a linear 10–90% rise time of 40 ps. Estimate the spectral-envelope breakpoint using the full-ramp convention $1/(\pi T)$.

[分步解析](#a-E03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#edge)

<a id="E04"></a>

#### E04　判断集总近似 · 应用

Adopt $l\le\lambda/10$ as a design criterion. For a 12 mm trace with $v_p=1.8\times10^8$ m/s, find the highest allowed frequency and the phase lag there.

[分步解析](#a-E04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#edge)

<a id="E05"></a>

#### E05　默写四式 · 基础

Write the four differential Maxwell equations with electric sources and no magnetic sources. Which term restores current continuity?

[分步解析](#a-E05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#maxwell)

<a id="E06"></a>

#### E06　电容中的电流 · 应用

A 20 pF ideal capacitor is charged by a voltage ramp of 3 V/ns. Find the displacement current in the gap and compare it with the lead current.

[分步解析](#a-E06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#maxwell)

<a id="E07"></a>

#### E07　时谐与传播方向 · 应用

Let $E_x=4\cos(2\pi10^9t-40z+30^\circ)$ V/m, with $z$ in metres. Give the peak phasor and direction, and find the phase velocity.

[分步解析](#a-E07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#maxwell)

<a id="E08"></a>

#### E08　由电场反推磁场 · 应用

A plane wave travels along $+z$ in free space. Its peak electric field is $12$ V/m along $+x$. Find the magnetic-field amplitude, direction and mean power density.

[分步解析](#a-E08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#maxwell)

## 分步解析

<a id="a-S01"></a>

### S01　读下标

**思路**　先写输出行，再写输入列。

1. 其余口匹配，$a_1=a_2=0$。第 1 行只剩 $b_1=S_{13}a_3$。

2. $S_{13}=-j0.8/2=-j0.4=0.4\angle-90^\circ$。若写成 $S_{31}$，激励端与观察端就颠倒了。

[回题面](#S01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="a-S02"></a>

### S02　匹配端有无出射波

**思路**　匹配约束的是从负载返回网络的那一个量。

1. $a_2=\Gamma_L b_2=0$，代回第 2 行得到 $b_2=0.6j$。

2. 负载收到 $|b_2|^2-|a_2|^2=0.36$ W。匹配端可以吸收功率。

[回题面](#S02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="a-S03"></a>

### S03　只给一列

**思路**　按每个端口的模平方分账。

1. 反射 $10(0.1)^2=0.1$ W。2、3、4 口分别收到 $2.5,1.6,0$ W。

2. 网络内部净吸收 $10-0.1-2.5-1.6=5.8$ W。这里已列全端口，缺失的能量才可计入内部。

[回题面](#S03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="a-S04"></a>

### S04　回波损耗反推

**思路**　20 对应幅度，10 对应功率。

1. $|\Gamma|=10^{-20/20}=0.1$，反射功率比为 $0.01$，得到 $P_r=50$ mW。

2. $\mathrm{VSWR}=1.1/0.9=1.222$。反射越小，驻波比越接近 1。

[回题面](#S04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#snet)

<a id="a-S05"></a>

### S05　正反向幅度相等

**思路**　把相位也纳入等号。

1. 互易网络要求 $S^T=S$。这里两方向幅度均为 0.5，但相位相差 $180^\circ$。

2. $S_{12}\ne S_{21}$，所以该网络不互易。只测功率看不出这个差异。

[回题面](#S05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="a-S06"></a>

### S06　酉矩阵的交叉项

**思路**　对第一列取共轭再点乘第二列。

1. 对角元都不为零，两个口均失配。非对角元相等，所以互易。

2. 两列模平方和均为 1，内积 $(j-j)/2=0$，故 $S^\dagger S=I$，无耗。失配也可以无耗。

[回题面](#S06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="a-S07"></a>

### S07　两列各自合格

**思路**　让两路等幅同相入射。

1. 两列各自范数为 1，但内积为 1。取 $a=(1,1)^T/\sqrt2$，总入射功率 1 W。

2. $b=(1,1)^T$，总出射功率 2 W。因此这个测量结果不可能来自被动二端口。

[回题面](#S07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="a-S08"></a>

### S08　补一个未知相位

**思路**　先用对角元求模，再用非对角元定方向。

1. 列归一给 $|t|=\sqrt{1-0.6^2}=0.8$。互易给 $S_{12}=t$。

2. 正交条件 $0.6(t+t^*)=0$，实部必须为零，所以 $t=\pm j0.8$，两种相位都可行。

[回题面](#S08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="a-S09"></a>

### S09　从阻抗得到传输相位

**思路**　无耗匹配线只给行波加入单程相移。

1. 反射为零，两向传输均为 $e^{-j135^\circ}$。故 $S=\begin{bmatrix}0&e^{-j135^\circ}\\e^{-j135^\circ}&0\end{bmatrix}$。

2. $IL=-20\log_{10}1=0$ dB。负相位不等于有衰减。

[回题面](#S09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sold)

<a id="a-S10"></a>

### S10　反推隔离口

**思路**　激励哪一口，就读哪一列。

1. $S_{32}=0$，第 3 口隔离。匹配负载 4 吸收 $2(0.3)^2=0.18$ W。

2. $IL_{2\to4}=10\log_{10}(2/0.18)=10.46$ dB。$-45^\circ$ 只改变相位。

[回题面](#S10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#snet)

<a id="a-S11"></a>

### S11　同相输入

**思路**　先加复幅度，后算模平方。

1. $b_3=0.5+j0.5$。正交分量的模平方相加，故 $P_3=0.25+0.25=0.5$ W。

2. 结果相位为 $45^\circ$。两个入射同相，传播到第 3 口时相位已不同。

[回题面](#S11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="a-S12"></a>

### S12　使输出相消

**思路**　把置零条件写成复数方程。

1. $j a_2=-1$，所以 $a_2=j$。代入得 $0.5+j^2/2=0$。

2. 再反相，$a_2=-j$，此时 $b_3=1$，匹配负载得到 1 W。

[回题面](#S12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="a-S13"></a>

### S13　从双激励还原一行

**思路**　两次相加消掉第二项，相减消掉第一项。

1. 第一组为 $S_{11}+S_{12}$，第二组为 $S_{11}-S_{12}$。

2. 和为 1，差为 $0.4+j0.4$，除以 2 得 $S_{11}=0.5,\ S_{12}=0.2+j0.2$。复代两次都成立。

[回题面](#S13)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#sdef)

<a id="a-S14"></a>

### S14　端口与内部功率

**思路**　accepted 已先扣除了反射。

1. 设入射 1 W，被接受的功率 $1-0.3^2=0.91$ W，传到负载 $0.8^2=0.64$ W。

2. 所求 $0.64/0.91=70.33\%$。若题目问入射功率的比例，才是 $64\%$。

[回题面](#S14)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#shw)

<a id="a-S15"></a>

### S15　反推负载

**思路**　把测得的总反射先减去直接反射。

1. 令 $\Delta=0.225-0.1=0.125$。由 $\Delta=0.25\Gamma_L/(1-0.2\Gamma_L)$ 得 $\Gamma_L=0.125/(0.25+0.025)=5/11$。

2. $Z_L=50(1+\Gamma_L)/(1-\Gamma_L)=133.33\,\Omega$。正反射对应大于 50 Ω 的纯电阻。

[回题面](#S15)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S16"></a>

### S16　两个端口同时返回

**思路**　取 $a_1=1$。未知量有两个，不能把端接公式各算一遍再相加。

1. 开路 $a_2=b_2$，短路 $a_3=-b_3$，所以 $a_2=0.3+0.2a_3,\ a_3=-0.4-0.2a_2$。

2. 消元得 $1.04a_2=0.22$，于是 $a_2=0.211538,\ a_3=-0.442308$。代入第 1 行，$\Gamma_{\rm in}=0.1+0.3a_2+0.4a_3=-0.013462$。小负值说明两条路径几乎抵消。

[回题面](#S16)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S17"></a>

### S17　级联的内部回波

**思路**　界面每多走一个往返会乘哪个数？

1. 首程是 $0.8(0.6)=0.48$，每次往返乘 $0.5(0.4)=0.2$。

2. 等比求和 $S_{21}=0.48/(1-0.2)=0.6$。忽略界面反射会少算 0.12。

[回题面](#S17)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#cascade)

<a id="a-S18"></a>

### S18　级联相位反转

**思路**　两个 $j$ 相乘留下负号。

1. 往返因子 $j0.5\,j0.4=-0.2$。分母 $1-(-0.2)=1.2$，分子 $-j0.42$。

2. $S_{21}=-j0.35$，相位 $-90^\circ$。反射使总幅度小于首程幅度。

[回题面](#S18)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#cascade)

<a id="a-S19"></a>

### S19　用传输矩阵先后相乘

**思路**　第一个元件的矩阵放左侧。

1. $\begin{bmatrix}1&25\\0&1\end{bmatrix}\begin{bmatrix}1&0\\0.02&1\end{bmatrix}=\begin{bmatrix}1.5&25\\0.02&1\end{bmatrix}$。

2. $Z_{\rm in}=(1.5\times50+25)/(0.02\times50+1)=50\,\Omega$。电路直接算也是 $25+(50\parallel50)=50\,\Omega$。

[回题面](#S19)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#cascade)

<a id="a-S20"></a>

### S20　两线同向与反向

**思路**　沿 $(1,1)$ 与 $(1,-1)$ 分解。

1. 偶模分量 $(3+1)/2=2$ V，奇模分量 $(3-1)/2=1$ V。传播后分别为 1.6 V 与 0.5 V。

2. 第一线相加得到 $2.1$ V，第二线相减得到 $1.1$ V。若增益全取 1，应还原原激励。

[回题面](#S20)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#odd)

<a id="a-S21"></a>

### S21　是否存在匹配无耗三端口

**思路**　对角线置零，把三个非对角量记为 $a,b,c$。

1. 互易给 $S=\begin{bmatrix}0&a&b\\a&0&c\\b&c&0\end{bmatrix}$。列正交要求 $b^*c=a^*c=a^*b=0$。

2. 三者至多一个非零，会留下至少一个零列，违反每列范数为 1。故三个要求不能同时满足。

[回题面](#S21)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="a-S22"></a>

### S22　理想变换器的散射描述

**思路**　把互易与无耗分开使用。

1. 互易给 $S_{12}=0.8$。列正交要求 $0.6(0.8)+0.8S_{22}=0$，故 $S_{22}=-0.6$。

2. 匹配输出时 $\Gamma_{\rm in}=0.6$，输入电阻 $50(1.6/0.4)=200\,\Omega$。第二列模平方和也等于 1。

[回题面](#S22)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#unitary)

<a id="a-S23"></a>

### S23　三口短接与抵消

**思路**　只保留第 1 和 3 行。由负载的反射关系建立第三个方程。

1. 该端接给出 $\Gamma_L=-1$。未激励匹配口的入射波均为零。由 $a_3=\Gamma_L b_3$，得 $b_3/a_1=S_{31}/(1-S_{33}\Gamma_L)=0.28284+j0.28284$。

2. 在激励口按复数相加，$\Gamma_{\rm in}=S_{11}+S_{13}\Gamma_L b_3/a_1=j0.02$。$RL=-20\log_{10}|\Gamma_{\rm in}|=33.979$ dB。

3. 恢复实际入射功率，$P_{L}=2|b_3/a_1|^2(1-|\Gamma_L|^2)=0$ W。纯反射端的出射波不为零，净吸收仍为零。

[回题面](#S23)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S24"></a>

### S24　换激励口再开路

**思路**　只保留第 2 和 4 行。由负载的反射关系建立第三个方程。

1. 该端接给出 $\Gamma_L=1$。未激励匹配口的入射波均为零。由 $a_4=\Gamma_L b_4$，得 $b_4/a_2=S_{42}/(1-S_{44}\Gamma_L)=j0.25$。

2. 在激励口按复数相加，$\Gamma_{\rm in}=S_{22}+S_{24}\Gamma_L b_4/a_2=0.0375$。$RL=-20\log_{10}|\Gamma_{\rm in}|=28.519$ dB。

3. 恢复实际入射功率，$P_{L}=2|b_4/a_2|^2(1-|\Gamma_L|^2)=0$ W。纯反射端的出射波不为零，净吸收仍为零。

[回题面](#S24)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S25"></a>

### S25　非互易时分别读两项

**思路**　只保留第 3 和 1 行。由负载的反射关系建立第三个方程。

1. 该端接给出 $\Gamma_L=-1$。未激励匹配口的入射波均为零。由 $a_1=\Gamma_L b_1$，得 $b_1/a_3=S_{13}/(1-S_{11}\Gamma_L)=0.5$。

2. 在激励口按复数相加，$\Gamma_{\rm in}=S_{33}+S_{31}\Gamma_L b_1/a_3=0$。$RL=-20\log_{10}|\Gamma_{\rm in}|=+\infty$ dB。

3. 恢复实际入射功率，$P_{L}=2|b_1/a_3|^2(1-|\Gamma_L|^2)=0$ W。纯反射端的出射波不为零，净吸收仍为零。

[回题面](#S25)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S26"></a>

### S26　多次返回与开路

**思路**　只保留第 1 和 2 行。由负载的反射关系建立第三个方程。

1. 该端接给出 $\Gamma_L=1$。未激励匹配口的入射波均为零。由 $a_2=\Gamma_L b_2$，得 $b_2/a_1=S_{21}/(1-S_{22}\Gamma_L)=0.625$。

2. 在激励口按复数相加，$\Gamma_{\rm in}=S_{11}+S_{12}\Gamma_L b_2/a_1=0.1625$。$RL=-20\log_{10}|\Gamma_{\rm in}|=15.783$ dB。

3. 恢复实际入射功率，$P_{L}=2|b_2/a_1|^2(1-|\Gamma_L|^2)=0$ W。纯反射端的出射波不为零，净吸收仍为零。

[回题面](#S26)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S27"></a>

### S27　纯电阻端接

**思路**　只保留第 2 和 1 行。由负载的反射关系建立第三个方程。

1. $\Gamma_L=(Z_L-50)/(Z_L+50)=0.33333$。未激励匹配口的入射波均为零。由 $a_1=\Gamma_L b_1$，得 $b_1/a_2=S_{12}/(1-S_{11}\Gamma_L)=j0.32143$。

2. 在激励口按复数相加，$\Gamma_{\rm in}=S_{22}+S_{21}\Gamma_L b_1/a_2=-0.032143+j0.1$。$RL=-20\log_{10}|\Gamma_{\rm in}|=19.573$ dB。

3. 恢复实际入射功率，$P_{L}=2|b_1/a_2|^2(1-|\Gamma_L|^2)=0.183673$ W。负载吸收的功率等于到达功率减去返回功率。

[回题面](#S27)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S28"></a>

### S28　低阻端接与负反射

**思路**　只保留第 1 和 4 行。由负载的反射关系建立第三个方程。

1. $\Gamma_L=(Z_L-50)/(Z_L+50)=-0.6$。未激励匹配口的入射波均为零。由 $a_4=\Gamma_L b_4$，得 $b_4/a_1=S_{41}/(1-S_{44}\Gamma_L)=0.29358$。

2. 在激励口按复数相加，$\Gamma_{\rm in}=S_{11}+S_{14}\Gamma_L b_4/a_1=0.063633$。$RL=-20\log_{10}|\Gamma_{\rm in}|=23.926$ dB。

3. 恢复实际入射功率，$P_{L}=2|b_4/a_1|^2(1-|\Gamma_L|^2)=0.110321$ W。负载吸收的功率等于到达功率减去返回功率。

[回题面](#S28)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S29"></a>

### S29　纯电抗端接

**思路**　只保留第 4 和 2 行。由负载的反射关系建立第三个方程。

1. $\Gamma_L=(Z_L-50)/(Z_L+50)=0.6+j0.8$。未激励匹配口的入射波均为零。由 $a_2=\Gamma_L b_2$，得 $b_2/a_4=S_{24}/(1-S_{22}\Gamma_L)=0.35-j0.05$。

2. 在激励口按复数相加，$\Gamma_{\rm in}=S_{44}+S_{42}\Gamma_L b_2/a_4=0.075+j0.135$。$RL=-20\log_{10}|\Gamma_{\rm in}|=16.225$ dB。

3. 恢复实际入射功率，$P_{L}=2|b_2/a_4|^2(1-|\Gamma_L|^2)=0$ W。纯反射端的出射波不为零，净吸收仍为零。

[回题面](#S29)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-S30"></a>

### S30　复负载与非互易通道

**思路**　只保留第 3 和 2 行。由负载的反射关系建立第三个方程。

1. $\Gamma_L=(Z_L-50)/(Z_L+50)=0.2-j0.4$。未激励匹配口的入射波均为零。由 $a_2=\Gamma_L b_2$，得 $b_2/a_3=S_{23}/(1-S_{22}\Gamma_L)=0.2603+j0.00542$。

2. 在激励口按复数相加，$\Gamma_{\rm in}=S_{33}+S_{32}\Gamma_L b_2/a_3=0.141215+j0.021692$。$RL=-20\log_{10}|\Gamma_{\rm in}|=16.901$ dB。

3. 恢复实际入射功率，$P_{L}=2|b_2/a_3|^2(1-|\Gamma_L|^2)=0.10846$ W。负载吸收的功率等于到达功率减去返回功率。

[回题面](#S30)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw44)

<a id="a-M01"></a>

### M01　并联支节从哪里起算

**思路**　并联时相加的是归一化导纳。

1. $y_L=75/(60+j30)=1-j0.5$。其实部已经等于 1，可以在负载处接入。

2. 所需 $y_s=+j0.5$。若用同阻抗开路支节，$\tan\beta l=0.5$，最短 $l/\lambda_g=0.07379$。

[回题面](#M01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M02"></a>

### M02　串联的符号

**思路**　开路支节的阻抗要写成余切。

1. 所需串联阻抗为 $-j$。开路支节 $z_s=-j\cot(\beta l)$，故 $\cot(\beta l)=1$。

2. 最短正角 $\pi/4$，即 $l=\lambda_g/8$。相加得到 1。

[回题面](#M02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="a-M03"></a>

### M03　为什么只调长度不够

**思路**　固定实部后，考察剩余虚部对反射模平方的影响。

1. 总导纳为 $0.8+jB$，所以 $|\Gamma|^2=(0.04+B^2)/(3.24+B^2)$，随 $B^2$ 增大。

2. 最优支节提供 $-j1.4$。此时 $|\Gamma|=0.2/1.8=1/9$。想降到零还要移动接入点。

[回题面](#M03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="a-M04"></a>

### M04　短路并联

**思路**　先写支节自身的导纳。

1. 需要 $y_s=-j\sqrt3$。短路支节满足 $y_s=-j\cot(\beta l)$。

2. $\cot(\beta l)=\sqrt3$，最短 $\beta l=\pi/6$，故 $l/\lambda_g=1/12$。检验虚部一正一负。

[回题面](#M04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="a-M05"></a>

### M05　长度换算

**思路**　用线上相速度。

1. $\lambda_g=v_p/f=90$ mm。于是 $d=0.18(90)=16.2$ mm，$l=0.32(90)=28.8$ mm。

2. 两者之比仍为 $9/16$。若直接取真空波长 150 mm，实物会做长。

[回题面](#M05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#stubhw)

<a id="a-M06"></a>

### M06　换一种端接

**思路**　用 $\tan\theta=-\cot(\theta+\pi/2)$。

1. 同导纳要求 $l_{\rm short}/\lambda_g=0.38+0.25=0.63$，减半波得 $0.13$。

2. 支节导纳不变，接入位置保持不变。这一等效关系针对设计频率。

[回题面](#M06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M07"></a>

### M07　两组答案不能拆配

**思路**　先求错配后的总导纳。

1. 第一根支节提供 $-j0.8$，移到第二处得到 $y=1-j1.6$。

2. $|\Gamma|=1.6/\sqrt{4+1.6^2}=0.62470$，驻波比 $(1+|\Gamma|)/(1-|\Gamma|)=4.33$。误配后均不是匹配点。

[回题面](#M07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M08"></a>

### M08　特性阻抗不同

**思路**　支节的实际导纳要除以主线的 $Y_0$。

1. 所需归一化虚部为 $+1$。实际开路支节导纳 $j\tan\beta_s l/100$，除以 $1/50$ 得 $j0.5\tan\beta_s l$。

2. $\tan\beta_s l=2$，得 $l=0.17621\lambda_s$。同阻抗公式在此会少乘系数。

[回题面](#M08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="a-M09"></a>

### M09　串联支节阻抗不同

**思路**　先把所需虚部还原为欧姆。

1. 需要 $-j25\,\Omega$。短路支节 $Z_s=j25\tan(\beta_s l)$，所以 $\tan\beta_s l=-1$。

2. 最小正角为 $3\pi/4$，故 $l=0.375\lambda_s$。不能直接交负长度。

[回题面](#M09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="a-M10"></a>

### M10　Smith 圆图转多少

**思路**　反射系数的相移是单程相移的两倍。

1. 向源转 $-720^\circ(0.1)=-72^\circ$，所以 $\Gamma=0.5\angle48^\circ$。

2. 电压最大时反射系数为正实数。由 $120^\circ-720^\circ d/\lambda_g=0$ 得首个波腹距负载 $\lambda_g/6$。

[回题面](#M10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#smith)

<a id="a-M11"></a>

### M11　四分之一波长变换

**思路**　四分之一波长让输入阻抗等于特性阻抗平方除以负载。

1. $Z_t^2/200=50$，取正根得 $Z_t=100\,\Omega$。

2. $\lambda_g=80$ mm，取 $l=20$ mm。代入 $100^2/200=50\,\Omega$。

[回题面](#M11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#double)

<a id="a-M12"></a>

### M12　复负载先走到哪里

**思路**　先找反射系数第一次落到实轴的点。

1. 向源转 $90^\circ$，故 $d=0.125\lambda_g$。此处 $\Gamma=0.5$，$R=50(1+0.5)/(1-0.5)=150\,\Omega$。

2. 再加四分之一波长变换段，$Z_t=\sqrt{50(150)}=86.60\,\Omega$。两段线的长度分别计算。

[回题面](#M12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#smith)

<a id="a-M13"></a>

### M13　正切丢掉的一根

**思路**　二次项消失时，单独代入四分之一波长处。

1. 令 $t=\tan\beta d$。实部条件 $(g^2+b^2-g)t^2-2bt+1-g=0$ 退化成 $-t+0.5=0$。得 $d_1=0.07379\lambda_g$，代回 $y_1=1+j$，开路支节 $l_1=0.375\lambda_g$。

2. 另一位置 $d_2=\lambda_g/4$ 对应正切无穷。直接取倒数 $1/y_L=1-j$，配 $l_2=0.125\lambda_g$。两组总导纳都是 1。

[回题面](#M13)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M14"></a>

### M14　固定间距的限制

**思路**　第一根只能改虚部，把第一处总导纳写成 $3+jB$。

1. 两处间的 $t=\tan(\pi/4)=1$。变换后实部为 $6/[(1-B)^2+9]$。

2. 当 $B=1$ 时已取得最大值 $2/3$，仍小于 1。第二根也只能改虚部，因此该固定间距无法匹配。

[回题面](#M14)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#double)

<a id="a-M15"></a>

### M15　并联开路与感性负载

**思路**　并联用导纳，支节虚部还要乘主线阻抗与支节阻抗之比。

1. 归一化 $y_L=Z_0/Z_L=0.54795-j0.20548$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(y_L+jt)/(1+jy_Lt)]=1$。

2. 展开得 $-0.205479t^2+0.410959t+0.452055=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1\,\tan(2\pi L)$，令它等于接入点虚部的相反数。

3. 方案 A　$t=2.78885$，$D=0.195205$，$y(D)=1+j0.67082$。支节需提供 $-j0.67082$，解得 $L=0.405960$。

4. 方案 B　$t=-0.78885$，$D=0.393699$，$y(D)=1-j0.67082$。支节需提供 $j0.67082$，解得 $L=0.094040$。

5. 选方案 B。将配对的 $D,L$ 代回，$y_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M15)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M16"></a>

### M16　并联开路与容性负载

**思路**　并联用导纳，支节虚部还要乘主线阻抗与支节阻抗之比。

1. 归一化 $y_L=Z_0/Z_L=1.47059+j0.88235$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(y_L+jt)/(1+jy_Lt)]=1$。

2. 展开得 $1.470588t^2-1.764706t-0.470588=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1\,\tan(2\pi L)$，令它等于接入点虚部的相反数。

3. 方案 A　$t=1.42462$，$D=0.152593$，$y(D)=1-j0.82462$。支节需提供 $j0.82462$，解得 $L=0.109749$。

4. 方案 B　$t=-0.22462$，$D=0.464834$，$y(D)=1+j0.82462$。支节需提供 $-j0.82462$，解得 $L=0.390251$。

5. 选方案 A。将配对的 $D,L$ 代回，$y_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M16)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M17"></a>

### M17　串联开路与正电抗

**思路**　串联用阻抗，支节虚部还要乘支节阻抗与主线阻抗之比。

1. 归一化 $z_L=Z_L/Z_0=0.6+j0.8$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(z_L+jt)/(1+jz_Lt)]=1$。

2. 展开得 $0.400000t^2-1.600000t+0.400000=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1\,[-\cot(2\pi L)]$，令它等于接入点虚部的相反数。

3. 方案 A　$t=0.26795$，$D=0.041667$，$z(D)=1+j1.1547$。支节需提供 $-j1.1547$，解得 $L=0.113593$。

4. 方案 B　$t=3.73205$，$D=0.208333$，$z(D)=1-j1.1547$。支节需提供 $j1.1547$，解得 $L=0.386407$。

5. 选方案 A。将配对的 $D,L$ 代回，$z_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M17)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="a-M18"></a>

### M18　串联开路与负电抗

**思路**　串联用阻抗，支节虚部还要乘支节阻抗与主线阻抗之比。

1. 归一化 $z_L=Z_L/Z_0=1.6-j0.6$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(z_L+jt)/(1+jz_Lt)]=1$。

2. 展开得 $1.320000t^2+1.200000t-0.600000=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1\,[-\cot(2\pi L)]$，令它等于接入点虚部的相反数。

3. 方案 A　$t=0.35857$，$D=0.054795$，$z(D)=1-j0.67082$。支节需提供 $j0.67082$，解得 $L=0.344040$。

4. 方案 B　$t=-1.26766$，$D=0.356301$，$z(D)=1+j0.67082$。支节需提供 $-j0.67082$，解得 $L=0.155960$。

5. 选方案 B。将配对的 $D,L$ 代回，$z_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M18)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="a-M19"></a>

### M19　纯电阻与并联短路

**思路**　并联用导纳，支节虚部还要乘主线阻抗与支节阻抗之比。

1. 归一化 $y_L=Z_0/Z_L=0.5$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(y_L+jt)/(1+jy_Lt)]=1$。

2. 展开得 $-0.250000t^2-0.000000t+0.500000=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1\,[-\cot(2\pi L)]$，令它等于接入点虚部的相反数。

3. 方案 A　$t=1.41421$，$D=0.152043$，$y(D)=1+j0.70711$。支节需提供 $-j0.70711$，解得 $L=0.152043$。

4. 方案 B　$t=-1.41421$，$D=0.347957$，$y(D)=1-j0.70711$。支节需提供 $j0.70711$，解得 $L=0.347957$。

5. 选方案 A。将配对的 $D,L$ 代回，$y_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M19)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M20"></a>

### M20　串联短路与负角换算

**思路**　串联用阻抗，支节虚部还要乘支节阻抗与主线阻抗之比。

1. 归一化 $z_L=Z_L/Z_0=0.6+j0.4$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(z_L+jt)/(1+jz_Lt)]=1$。

2. 展开得 $-0.080000t^2-0.800000t+0.400000=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1\,\tan(2\pi L)$，令它等于接入点虚部的相反数。

3. 方案 A　$t=0.47723$，$D=0.070866$，$z(D)=1+j0.7303$。支节需提供 $-j0.7303$，解得 $L=0.399610$。

4. 方案 B　$t=-10.47723$，$D=0.265145$，$z(D)=1-j0.7303$。支节需提供 $j0.7303$，解得 $L=0.100390$。

5. 选方案 B。将配对的 $D,L$ 代回，$z_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M20)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="a-M21"></a>

### M21　从导纳落点选短支节

**思路**　并联用导纳，支节虚部还要乘主线阻抗与支节阻抗之比。

1. 归一化 $y_L=Z_0/Z_L=1+j1$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(y_L+jt)/(1+jy_Lt)]=1$。

2. 展开得 $1.000000t^2-2.000000t+0.000000=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1\,[-\cot(2\pi L)]$，令它等于接入点虚部的相反数。

3. 方案 A　$t=0.00000$，$D=0.000000$，$y(D)=1+j1$。支节需提供 $-j1$，解得 $L=0.125000$。

4. 方案 B　$t=2.00000$，$D=0.176208$，$y(D)=1-j1$。支节需提供 $j1$，解得 $L=0.375000$。

5. 选方案 A。将配对的 $D,L$ 代回，$y_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M21)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M22"></a>

### M22　用正切求串联长度

**思路**　串联用阻抗，支节虚部还要乘支节阻抗与主线阻抗之比。

1. 归一化 $z_L=Z_L/Z_0=1.5+j0.5$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(z_L+jt)/(1+jz_Lt)]=1$。

2. 展开得 $1.000000t^2-1.000000t-0.500000=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1\,\tan(2\pi L)$，令它等于接入点虚部的相反数。

3. 方案 A　$t=1.36603$，$D=0.149428$，$z(D)=1-j0.57735$。支节需提供 $j0.57735$，解得 $L=0.083333$。

4. 方案 B　$t=-0.36603$，$D=0.444156$，$z(D)=1+j0.57735$。支节需提供 $-j0.57735$，解得 $L=0.416667$。

5. 选方案 A。将配对的 $D,L$ 代回，$z_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M22)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="a-M23"></a>

### M23　异阻抗并联开路

**思路**　并联用导纳，支节虚部还要乘主线阻抗与支节阻抗之比。

1. 归一化 $y_L=Z_0/Z_L=0.5625-j0.1875$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(y_L+jt)/(1+jy_Lt)]=1$。

2. 展开得 $-0.210938t^2+0.375000t+0.437500=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1.5\,\tan(2\pi L)$，令它等于接入点虚部的相反数。

3. 方案 A　$t=2.58128$，$D=0.191176$，$y(D)=1+j0.63465$。支节需提供 $-j0.63465$，解得 $L=0.436297$。

4. 方案 B　$t=-0.80351$，$D=0.392272$，$y(D)=1-j0.63465$。支节需提供 $j0.63465$，解得 $L=0.063703$。

5. 选方案 B。将配对的 $D,L$ 代回，$y_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M23)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M24"></a>

### M24　异阻抗串联开路

**思路**　串联用阻抗，支节虚部还要乘支节阻抗与主线阻抗之比。

1. 归一化 $z_L=Z_L/Z_0=0.6-j0.8$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(z_L+jt)/(1+jz_Lt)]=1$。

2. 展开得 $0.400000t^2+1.600000t+0.400000=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $1.5\,[-\cot(2\pi L)]$，令它等于接入点虚部的相反数。

3. 方案 A　$t=-3.73205$，$D=0.291667$，$z(D)=1+j1.1547$。支节需提供 $-j1.1547$，解得 $L=0.145586$。

4. 方案 B　$t=-0.26795$，$D=0.458333$，$z(D)=1-j1.1547$。支节需提供 $j1.1547$，解得 $L=0.354414$。

5. 选方案 A。将配对的 $D,L$ 代回，$z_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M24)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="a-M25"></a>

### M25　异阻抗并联短路

**思路**　并联用导纳，支节虚部还要乘主线阻抗与支节阻抗之比。

1. 归一化 $y_L=Z_0/Z_L=0.59633+j0.3211$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(y_L+jt)/(1+jy_Lt)]=1$。

2. 展开得 $-0.137615t^2-0.642202t+0.403670=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $0.5\,[-\cot(2\pi L)]$，令它等于接入点虚部的相反数。

3. 方案 A　$t=0.56111$，$D=0.081381$，$y(D)=1+j0.66795$。支节需提供 $-j0.66795$，解得 $L=0.102270$。

4. 方案 B　$t=-5.22777$，$D=0.280081$，$y(D)=1-j0.66795$。支节需提供 $j0.66795$，解得 $L=0.397730$。

5. 选方案 A。将配对的 $D,L$ 代回，$y_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M25)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw51)

<a id="a-M26"></a>

### M26　异阻抗串联短路

**思路**　串联用阻抗，支节虚部还要乘支节阻抗与主线阻抗之比。

1. 归一化 $z_L=Z_L/Z_0=1.2+j0.6$。沿主线向源量，令 $t=\tan(2\pi D)$，要求 $\Re[(z_L+jt)/(1+jz_Lt)]=1$。

2. 展开得 $0.600000t^2-1.200000t-0.200000=0$。取 $D=\arctan(t)/(2\pi)$，负值补 0.5。支节的归一化虚部为 $0.666667\,\tan(2\pi L)$，令它等于接入点虚部的相反数。

3. 方案 A　$t=2.15470$，$D=0.180844$，$z(D)=1-j0.57735$。支节需提供 $j0.57735$，解得 $L=0.113593$。

4. 方案 B　$t=-0.15470$，$D=0.475572$，$z(D)=1+j0.57735$。支节需提供 $-j0.57735$，解得 $L=0.386407$。

5. 选方案 A。将配对的 $D,L$ 代回，$z_{\rm total}\simeq1+j0$。计算中保留未舍入的根。

[回题面](#M26)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw52)

<a id="a-M27"></a>

### M27　并联支节做长

**思路**　先用实做长度求失配，最后再比较图纸长度。

1. 接入点 $y_L=0.54795-j0.20548$，取 $t=\tan(2\pi\cdot0.195205)=2.78887$，所以 $y(d)=(y_L+jt)/(1+jy_Lt)=1+j0.67082$。

2. 把实做长度代入 $j\tan(2\pi l/\lambda_g)$ 得 $y_s=-j0.58329$。相加后总归一化阻抗 $z=0.99239-j0.08687$。

3. $\Gamma=(z-1)/(z+1)=-0.00191-j0.04368$，$S=(1+|\Gamma|)/(1-|\Gamma|)=1.0915$。按题设长度修正量为 $-0.010\lambda_g$，正号加长，负号缩短。

[回题面](#M27)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="a-M28"></a>

### M28　并联支节做短

**思路**　先用实做长度求失配，最后再比较图纸长度。

1. 接入点 $y_L=1.47059+j0.88235$，取 $t=\tan(2\pi\cdot0.464834)=-0.22462$，所以 $y(d)=(y_L+jt)/(1+jy_Lt)=1+j0.82462$。

2. 把实做长度代入 $j\tan(2\pi l/\lambda_g)$ 得 $y_s=-j1.06153$。相加后总归一化阻抗 $z=0.94686+j0.22432$。

3. $\Gamma=(z-1)/(z+1)=-0.01384+j0.11682$，$S=(1+|\Gamma|)/(1-|\Gamma|)=1.2666$。按题设长度修正量为 $+0.020\lambda_g$，正号加长，负号缩短。

[回题面](#M28)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="a-M29"></a>

### M29　串联支节做长

**思路**　先用实做长度求失配，最后再比较图纸长度。

1. 接入点 $z_L=0.6+j0.8$，取 $t=\tan(2\pi\cdot0.041667)=0.26795$，所以 $z(d)=(z_L+jt)/(1+jz_Lt)=1+j1.1547$。

2. 把实做长度代入 $-j\cot(2\pi l/\lambda_g)$ 得 $z_s=-j0.84227$。相加后总归一化阻抗 $z=1+j0.31243$。

3. $\Gamma=(z-1)/(z+1)=0.02382+j0.15249$，$S=(1+|\Gamma|)/(1-|\Gamma|)=1.3650$。按题设长度修正量为 $-0.025\lambda_g$，正号加长，负号缩短。

[回题面](#M29)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="a-M30"></a>

### M30　串联支节做短

**思路**　先用实做长度求失配，最后再比较图纸长度。

1. 接入点 $z_L=1.6-j0.6$，取 $t=\tan(2\pi\cdot0.356301)=-1.26766$，所以 $z(d)=(z_L+jt)/(1+jz_Lt)=1+j0.67082$。

2. 把实做长度代入 $-j\cot(2\pi l/\lambda_g)$ 得 $z_s=-j0.81716$。相加后总归一化阻抗 $z=1-j0.14634$。

3. $\Gamma=(z-1)/(z+1)=0.00533-j0.07278$，$S=(1+|\Gamma|)/(1-|\Gamma|)=1.1574$。按题设长度修正量为 $+0.015\lambda_g$，正号加长，负号缩短。

[回题面](#M30)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#stub)

<a id="a-R01"></a>

### R01　低于截止的目标

**思路**　先把封闭腔想成无限长的同截面波导。

1. 横向截止频率 $f_c=c/(2a)=5$ GHz。目标 4 GHz 更低，$\beta^2=k^2-(\pi/a)^2<0$。

2. 没有实数传播常数能满足 $\beta d=\pi$。即使 $f=f_c$，有限长度也无法容纳一个纵向半波。

[回题面](#R01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#length6)

<a id="a-R02"></a>

### R02　哪条边不会改变频率

**思路**　区分尺寸在频率公式和损耗公式中的作用。

1. $f=c\sqrt{a^{-2}+4d^{-2}}/(2\sqrt{\varepsilon_r})$，因为第二个模指标为零，理想频率不变。

2. 窄边会改变体积与壁面磁场积分，所以铜损品质因数 $Q_c$ 必须重算。结论只涉及指定的这个模式。

[回题面](#R02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#length6)

<a id="a-R03"></a>

### R03　数半波

**思路**　金属端板要求切向电场为零。

1. 两端电场节点之间有整数个半波，$d=\ell\lambda_g/2$。

2. $\ell=1,2$ 时分别为 21 mm、42 mm。这里固定频率，比较的是两只长度不同的腔。

[回题面](#R03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="a-R04"></a>

### R04　反求填充介质

**思路**　先在空气中算同一几何尺寸的谐振频率。

1. 空气中 $f_{\rm air}=(c/2)\sqrt{25^2+(100/3)^2}=6.25$ GHz。

2. 均匀填充后 $f=f_{\rm air}/\sqrt{\varepsilon_r}$，所以 $\varepsilon_r=(6.25/5)^2=1.5625$。介质使谐振频率降低。

[回题面](#R04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="a-R05"></a>

### R05　从尺寸识别模式

**思路**　先扣掉横向截止频率的平方。

1. 横向 $f_c=5$ GHz。纵向等效频率 $\sqrt{f^2-f_c^2}=\sqrt{81.25-25}=7.5$ GHz。

2. 每一阶增加 $c/(2d)=3.75$ GHz 的纵向项，所以 $\ell=2$。回代得 $\mathrm{TE}_{102}$。

[回题面](#R05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="a-R06"></a>

### R06　介质损耗上限

**思路**　先让导体损耗趋于零。

1. $Q_d=1/\tan\delta=2000$。即使 $Q_c\to\infty$，上限也只有 2000，目标达不到。

2. 实际 $Q_0=(1/6000+1/2000)^{-1}=1500$，应小于两种单项品质因数。

[回题面](#R06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#loss6)

<a id="a-R07"></a>

### R07　表面电阻的比例

**思路**　几何尺寸不变，只改变 $R_s$。

1. $R_s\propto1/\sqrt{\sigma}$，导电率变成四倍，表面电阻减半，$Q_c$ 加倍至 6000。

2. 新 $Q_0=6000(3000)/(6000+3000)=2000$。旧值为 1500，介质损耗限制了提升幅度。

[回题面](#R07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#loss6)

<a id="a-R08"></a>

### R08　反推介质损耗角正切

**思路**　先去除外部耦合，再去除导体损耗。

1. $1/Q_0=1/1000-1/4000=0.00075$，故 $Q_0=1333.33$。

2. $\tan\delta=1/Q_0-1/Q_c=0.00025$。代回三条损耗的倒数之和正好是 $0.001$。

[回题面](#R08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#loss6)

<a id="a-R09"></a>

### R09　开路四分之一波长

**思路**　先写开路输入阻抗再看零点。

1. $Z_{\rm in}=-jZ_0\cot\beta l$。在 $\beta l=\pi/2$ 处阻抗为零，故为串联谐振。

2. 频率略升，余切由正变负，输入电抗由负变正，符合串联谐振的局部特性。

[回题面](#R09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#line6)

<a id="a-R10"></a>

### R10　短路三倍四分之一波长

**思路**　在 $3\pi/2$ 处比较正切与余切。

1. 短路时 $Z_{\rm in}=jZ_0\tan(3\pi/2)$ 趋于无穷大，属于并联谐振。

2. 开路时 $Z_{\rm in}=-jZ_0\cot(3\pi/2)=0$，变成串联谐振。判断看输入端。

[回题面](#R10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#line6)

<a id="a-R11"></a>

### R11　同一根线的两种谐振

**思路**　先分别写最短的半波与四分之一波长。

1. 短路线的正切为零对应串联，首个正频为 $v_p/(2l)=3$ GHz。

2. 正切出现极点时为并联，首个为 $v_p/(4l)=1.5$ GHz。最低谐振是并联。

[回题面](#R11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#line6)

<a id="a-R12"></a>

### R12　开路整波长的有限峰值

**思路**　先将 $\tanh(\alpha l+j2\pi)$ 展开到一阶。

1. 开路输入导纳约为 $(\alpha l+j2\pi\Delta\omega/\omega_0)/Z_0$。所以并联电阻 $R=Z_0/(\alpha l)=5$ kΩ。

2. 由虚部斜率得 $C=\pi/(\omega_0 Z_0)$，所以 $Q_0=\omega_0 CR=\pi/0.012=261.8$。损耗使开路峰值有限。

[回题面](#R12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#resonator)

<a id="a-R13"></a>

### R13　串联等效参数

**思路**　将输入阻抗一阶展开，与 $R+j2L\Delta\omega$ 对照。

1. $Z_{\rm in}\simeq Z_0(\alpha l+j\pi\Delta\omega/\omega_0)$，所以 $R=0.5\,\Omega$，$L=\pi Z_0/(2\omega_0)=6.25$ nH。

2. $C=1/(\omega_0^2L)=1.013$ pF。反算 $Q=\omega_0 L/R=157.1$，与 $\pi/(2\alpha l)$ 一致。

[回题面](#R13)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#line6)

<a id="a-R14"></a>

### R14　带宽和外部加载

**思路**　半功率带宽用两个端点相减。

1. 带宽 $0.006$ GHz，即 6 MHz，$Q_L\simeq6000/6=1000$。

2. $1/Q_e=1/1000-1/2500=0.0006$，所以 $Q_e=1666.7$。有载值比两个单项都小。

[回题面](#R14)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#quality)

<a id="a-R15"></a>

### R15　可行的公差

**思路**　对 $f\propto\sqrt{a^{-2}+d^{-2}}$ 做一阶相对微分。

1. $\Delta f/f\simeq-[a^2/(a^2+d^2)]\Delta d/d=-0.64(0.01)=-0.0064$。

2. 原频率 6.25 GHz，故 $\Delta f\simeq-40$ MHz。加长腔体会使纵向波数变小，符号也吻合。

[回题面](#R15)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="a-R16"></a>

### R16　双端口加载

**思路**　各通道按损耗功率相加。

1. $1/Q_L=(1+2+3)/12000$，故 $Q_L=2000$。孤立窄峰带宽约 $10$ GHz 除以 2000，即 5 MHz。

2. 移去第二个外耦合通道后 $1/Q_L'=(1+2)/12000$，得 $Q_L'=4000$，带宽 2.5 MHz。

[回题面](#R16)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#quality)

<a id="a-R17"></a>

### R17　空气腔的基模

**思路**　按题库给定的铜电导率和介质波阻抗计算。窄边在壁面损耗中重新出现。

1. 先验算 $f_c=c/(2a\sqrt{\varepsilon_r})=3.7500$ GHz。目标高于截止，$k=104.7198$ rad/m，$\beta=\sqrt{k^2-(\pi/a)^2}=69.2656$ rad/m。

2. 纵向容纳 1 个半波，$d=1\pi/\beta=45.3557$ mm。改用米代入损耗式。$R_s=\sqrt{\pi f\mu_0/\sigma}=18.4481$ mΩ，$\eta=377.000\,\Omega$。

3. 记 $D=\ell^2a^3(2b+d)+d^3(2b+a)=12927.02555\times10^{-9}\,\mathrm{m^4}$。$Q_c=(kad)^3b\eta/(2\pi^2R_sD)=10983.85$。

4. $Q_0=(1/Q_c+\tan\delta)^{-1}=10983.85$。介质无损，只有铜壁消耗能量。

5. 反代 $c\sqrt{a^{-2}+(1/d)^2}/(2\sqrt{\varepsilon_r})=5$ GHz，频率吻合。

[回题面](#R17)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="a-R18"></a>

### R18　同频率的二阶腔

**思路**　按题库给定的铜电导率和介质波阻抗计算。窄边在壁面损耗中重新出现。

1. 先验算 $f_c=c/(2a\sqrt{\varepsilon_r})=3.7500$ GHz。目标高于截止，$k=104.7198$ rad/m，$\beta=\sqrt{k^2-(\pi/a)^2}=69.2656$ rad/m。

2. 纵向容纳 2 个半波，$d=2\pi/\beta=90.7115$ mm。改用米代入损耗式。$R_s=\sqrt{\pi f\mu_0/\sigma}=18.4481$ mΩ，$\eta=377.000\,\Omega$。

3. 记 $D=\ell^2a^3(2b+d)+d^3(2b+a)=93176.20436\times10^{-9}\,\mathrm{m^4}$。$Q_c=(kad)^3b\eta/(2\pi^2R_sD)=12190.97$。

4. $Q_0=(1/Q_c+\tan\delta)^{-1}=12190.97$。介质无损，只有铜壁消耗能量。

5. 加入外耦合，$Q_L=(1/Q_0+1/9500)^{-1}=5339.28$，$\Delta f\simeq f_0/Q_L=0.9365$ MHz。

[回题面](#R18)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="a-R19"></a>

### R19　改变宽边尺寸

**思路**　按题库给定的铜电导率和介质波阻抗计算。窄边在壁面损耗中重新出现。

1. 先验算 $f_c=c/(2a\sqrt{\varepsilon_r})=2.0833$ GHz。目标高于截止，$k=157.0796$ rad/m，$\beta=\sqrt{k^2-(\pi/a)^2}=142.7947$ rad/m。

2. 纵向容纳 1 个半波，$d=1\pi/\beta=22.0008$ mm。改用米代入损耗式。$R_s=\sqrt{\pi f\mu_0/\sigma}=18.4481$ mΩ，$\eta=251.333\,\Omega$。

3. 记 $D=\ell^2a^3(2b+d)+d^3(2b+a)=7793.91010\times10^{-9}\,\mathrm{m^4}$。$Q_c=(kad)^3b\eta/(2\pi^2R_sD)=8084.27$。

4. $Q_0=(1/Q_c+\tan\delta)^{-1}=1909.50$。应同时低于 $Q_c$ 和 $Q_d=1/\tan\delta=2500$。

5. 反代 $c\sqrt{a^{-2}+(1/d)^2}/(2\sqrt{\varepsilon_r})=5$ GHz，频率吻合。

[回题面](#R19)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="a-R20"></a>

### R20　只改变窄边尺寸

**思路**　按题库给定的铜电导率和介质波阻抗计算。窄边在壁面损耗中重新出现。

1. 先验算 $f_c=c/(2a\sqrt{\varepsilon_r})=2.0833$ GHz。目标高于截止，$k=157.0796$ rad/m，$\beta=\sqrt{k^2-(\pi/a)^2}=142.7947$ rad/m。

2. 纵向容纳 1 个半波，$d=1\pi/\beta=22.0008$ mm。改用米代入损耗式。$R_s=\sqrt{\pi f\mu_0/\sigma}=18.4481$ mΩ，$\eta=251.333\,\Omega$。

3. 记 $D=\ell^2a^3(2b+d)+d^3(2b+a)=5854.05235\times10^{-9}\,\mathrm{m^4}$。$Q_c=(kad)^3b\eta/(2\pi^2R_sD)=6457.89$。

4. $Q_0=(1/Q_c+\tan\delta)^{-1}=1802.29$。应同时低于 $Q_c$ 和 $Q_d=1/\tan\delta=2500$。

5. 加入外耦合，$Q_L=(1/Q_0+1/7000)^{-1}=1433.27$，$\Delta f\simeq f_0/Q_L=3.4885$ MHz。

[回题面](#R20)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="a-R21"></a>

### R21　高介电常数与二阶腔

**思路**　按题库给定的铜电导率和介质波阻抗计算。窄边在壁面损耗中重新出现。

1. 先验算 $f_c=c/(2a\sqrt{\varepsilon_r})=2.3438$ GHz。目标高于截止，$k=167.5516$ rad/m，$\beta=\sqrt{k^2-(\pi/a)^2}=135.7765$ rad/m。

2. 纵向容纳 2 个半波，$d=2\pi/\beta=46.2759$ mm。改用米代入损耗式。$R_s=\sqrt{\pi f\mu_0/\sigma}=16.5005$ mΩ，$\eta=188.500\,\Omega$。

3. 记 $D=\ell^2a^3(2b+d)+d^3(2b+a)=16602.07052\times10^{-9}\,\mathrm{m^4}$。$Q_c=(kad)^3b\eta/(2\pi^2R_sD)=8519.32$。

4. $Q_0=(1/Q_c+\tan\delta)^{-1}=1090.06$。应同时低于 $Q_c$ 和 $Q_d=1/\tan\delta=1250$。

5. 反代 $c\sqrt{a^{-2}+(2/d)^2}/(2\sqrt{\varepsilon_r})=4$ GHz，频率吻合。

[回题面](#R21)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="a-R22"></a>

### R22　刚超过截止频率

**思路**　按题库给定的铜电导率和介质波阻抗计算。窄边在壁面损耗中重新出现。

1. 先验算 $f_c=c/(2a\sqrt{\varepsilon_r})=5.0000$ GHz。目标高于截止，$k=106.8142$ rad/m，$\beta=\sqrt{k^2-(\pi/a)^2}=21.0484$ rad/m。

2. 纵向容纳 1 个半波，$d=1\pi/\beta=149.2556$ mm。改用米代入损耗式。$R_s=\sqrt{\pi f\mu_0/\sigma}=18.6316$ mΩ，$\eta=377.000\,\Omega$。

3. 记 $D=\ell^2a^3(2b+d)+d^3(2b+a)=184227.92826\times10^{-9}\,\mathrm{m^4}$。$Q_c=(kad)^3b\eta/(2\pi^2R_sD)=7305.14$。

4. $Q_0=(1/Q_c+\tan\delta)^{-1}=7305.14$。介质无损，只有铜壁消耗能量。

5. 反代 $c\sqrt{a^{-2}+(1/d)^2}/(2\sqrt{\varepsilon_r})=5.1$ GHz，频率吻合。

[回题面](#R22)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="a-R23"></a>

### R23　第三个纵向半波

**思路**　按题库给定的铜电导率和介质波阻抗计算。窄边在壁面损耗中重新出现。

1. 先验算 $f_c=c/(2a\sqrt{\varepsilon_r})=3.9063$ GHz。目标高于截止，$k=268.0826$ rad/m，$\beta=\sqrt{k^2-(\pi/a)^2}=233.9520$ rad/m。

2. 纵向容纳 3 个半波，$d=3\pi/\beta=40.2851$ mm。改用米代入损耗式。$R_s=\sqrt{\pi f\mu_0/\sigma}=23.3352$ mΩ，$\eta=235.625\,\Omega$。

3. 记 $D=\ell^2a^3(2b+d)+d^3(2b+a)=10377.07204\times10^{-9}\,\mathrm{m^4}$。$Q_c=(kad)^3b\eta/(2\pi^2R_sD)=8583.78$。

4. $Q_0=(1/Q_c+\tan\delta)^{-1}=3159.57$。应同时低于 $Q_c$ 和 $Q_d=1/\tan\delta=5000$。

5. 加入外耦合，$Q_L=(1/Q_0+1/4500)^{-1}=1856.25$，$\Delta f\simeq f_0/Q_L=4.3098$ MHz。

[回题面](#R23)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="a-R24"></a>

### R24　空气腔接外部耦合器

**思路**　按题库给定的铜电导率和介质波阻抗计算。窄边在壁面损耗中重新出现。

1. 先验算 $f_c=c/(2a\sqrt{\varepsilon_r})=6.5617$ GHz。目标高于截止，$k=209.4395$ rad/m，$\beta=\sqrt{k^2-(\pi/a)^2}=158.0462$ rad/m。

2. 纵向容纳 1 个半波，$d=1\pi/\beta=19.8777$ mm。改用米代入损耗式。$R_s=\sqrt{\pi f\mu_0/\sigma}=26.0895$ mΩ，$\eta=377.000\,\Omega$。

3. 记 $D=\ell^2a^3(2b+d)+d^3(2b+a)=819.34947\times10^{-9}\,\mathrm{m^4}$。$Q_c=(kad)^3b\eta/(2\pi^2R_sD)=7824.79$。

4. $Q_0=(1/Q_c+\tan\delta)^{-1}=7824.79$。介质无损，只有铜壁消耗能量。

5. 加入外耦合，$Q_L=(1/Q_0+1/6000)^{-1}=3395.98$，$\Delta f\simeq f_0/Q_L=2.9447$ MHz。

[回题面](#R24)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#hw63)

<a id="a-T01"></a>

### T01　复负载的反射系数

**思路**　分子和分母用同一个参考阻抗。

1. $\Gamma_L=j50/(100+j50)=0.2+j0.4$。模为 $\sqrt{0.2}=0.4472$，相位 $\arctan(2)=63.43^\circ$。

2. 功率比为模平方 0.2，即 20%。不能用 44.72% 作答。

[回题面](#T01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="a-T02"></a>

### T02　反推复阻抗

**思路**　由反射系数定义反解负载。

1. $z_L=(1-j0.5)/(1+j0.5)=0.6-j0.8$。

2. $Z_L=45-j60\,\Omega$。采用 $e^{j\omega t}$，负虚部代表容性，实部为正与无源负载一致。

[回题面](#T02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="a-T03"></a>

### T03　半波与四分之一波

**思路**　奇数个四分之一波长取倒数，半波长重复。

1. 在第一处 $Z_{\rm in}=50^2/25=100\,\Omega$。走到半波长，阻抗重现为 $25\,\Omega$。

2. 第三处比第一处多半波长，因此又为 $100\,\Omega$。三个位置的反射系数模都等于 $1/3$。

[回题面](#T03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#zin)

<a id="a-T04"></a>

### T04　从开短路反求线参数

**思路**　把两次输入阻抗相乘消掉三角函数。

1. $Z_{\rm sc}Z_{\rm oc}=Z_0^2$，取正根得 $60\,\Omega$。

2. $\tan\theta=30/60=0.5$，最短正角为 $26.565^\circ$，对应 $0.07379\lambda_g$。开路式复算为 $-j120\,\Omega$。

[回题面](#T04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#zin)

<a id="a-T05"></a>

### T05　八分之一波长

**思路**　这里 $\tan\beta l=1$。

1. $z_{\rm in}=(2+j)/(1+2j)=0.8-j0.6$，所以 $Z_{\rm in}=40-j30\,\Omega$。

2. 负载 $\Gamma_L=1/3$，向源旋转 $90^\circ$ 后为 $-j/3$，对应负电抗。

[回题面](#T05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#linehw)

<a id="a-T06"></a>

### T06　驻波最小位置

**思路**　电压谷处的反射系数位于负实轴。

1. $|\Gamma|=(3-1)/(3+1)=0.5$。回到负载要把 $180^\circ$ 加上 $90^\circ$，所以 $\Gamma_L=-j0.5$。

2. $Z_L=50(0.6-j0.8)=30-j40\,\Omega$。反向检验，向源再转 $-90^\circ$ 就到负实轴。

[回题面](#T06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="a-T07"></a>

### T07　用电压极值求净功率

**思路**　两列波在波峰相加、波谷相减。

1. $|V^+|=(12+4)/2=8$ V，$|V^-|=(12-4)/2=4$ V。

2. 峰值相量计算得到 $P^+=8^2/(2\cdot50)=0.64$ W，$P^-=0.16$ W，净功率 $0.48$ W。也可用 $12(4)/(2\cdot50)$ 交叉核对。

[回题面](#T07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#power)

<a id="a-T08"></a>

### T08　有损线的往返

**思路**　反射功率回到源还要再衰减一次。

1. 单程功率因子 $A=10^{-3/10}=0.50119$。负载收到净功率 $A(1-0.25)=0.37589$ W。

2. 返回到源的功率 $A^2(0.25)=0.06280$ W。两者之和小于 1 W，差值消耗在线上。

[回题面](#T08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#power)

<a id="a-T09"></a>

### T09　从测量平面去嵌

**思路**　反射波相对入射波多走了一个往返。

1. 单程功率因子约 $0.5$，单程电压因子约 $\sqrt{0.5}$。往返电压因子是 $0.5$。

2. $|\Gamma_L|=0.25/0.5=0.5$，所以 $RL_L=6.02$ dB。直接采用输入反射会高估负载的匹配质量。

[回题面](#T09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="a-T10"></a>

### T10　阶跃初值

**思路**　返回波到源之前，源看到的是特性阻抗。

1. 发射波 $V^+=6(50)/(25+50)=4$ V。源端在 1 ns 仍为 4 V。

2. 2 ns 时负载反射系数为 $+1$，所以负载电压跳到 8 V。源端要到 4 ns 才知道远端开路。

[回题面](#T10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#step)

<a id="a-T11"></a>

### T11　第二次跳变

**思路**　第二次到达负载的波经历一次源反射。

1. 初发 $9(50)/150=3$ V，开路使负载在 $T^+$ 达 6 V。源反射系数 $(100-50)/150=1/3$。

2. 返回的 3 V 再发出 1 V，负载在 $3T^+$ 多跳 2 V，达到 8 V。最终开路无电流，电压为 9 V。

[回题面](#T11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#step)

<a id="a-T12"></a>

### T12　负载短路的电流

**思路**　负向波的电流参考方向带负号。

1. 短路给 $V^-=-3$ V，因此 $V_L=3-3=0$。

2. $I_L=(V^+-V^-)/Z_0=6/75=80$ mA。电流加倍但电压为零，所以理想短路不耗功率。

[回题面](#T12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#step)

<a id="a-T13"></a>

### T13　初始像短路的电容

**思路**　把到达波等效成两倍波幅串联 $Z_0$ 的阶跃源。

1. $V_L=V^++V^-$，$C\,dV_L/dt=(2V^+-V_L)/Z_0$。时间常数 $Z_0 C=5$ ns。

2. 初始为零，稳态为 4 V，因此 $V_L=4(1-e^{-1})=2.528$ V。初始反射为负，最终反射为正。

[回题面](#T13)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#step)

<a id="a-T14"></a>

### T14　由分布参数求传播

**思路**　先分别算参数之比和乘积。

1. $Z_0=\sqrt{L'/C'}=\sqrt{2500}=50\,\Omega$，$v_p=1/\sqrt{L'C'}=2\times10^8$ m/s。

2. $t=0.4/v_p=2$ ns。每米 5 ns，与 40 cm 的时延一致。

[回题面](#T14)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#waves)

<a id="a-T15"></a>

### T15　从相移反求线长

**思路**　相位绕整圈后测量值相同。

1. $\lambda_g=20$ cm。透射只走单程，所以 $l=(1/4+n)\lambda_g=5+20n$ cm。

2. 满足区间的只有 25 cm。代回总相移 $-450^\circ$，折回主值为 $-90^\circ$。

[回题面](#T15)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#zin)

<a id="a-T16"></a>

### T16　复源与最大功率

**思路**　先消电抗，再匹配实部。

1. 共轭匹配要求 $Z_{\rm in}=25-j10\,\Omega$，总串联阻抗为 $50\,\Omega$。

2. 电流有效值为 $10/50=0.2$ A，得到 $P_{\max}=0.2^2(25)=1$ W。题设为有效值，所以不再除以 2。

[回题面](#T16)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#power)

<a id="a-W01"></a>

### W01　矩形波导主模

**思路**　比较允许的最小非零横向波数。

1. $f_{c,mn}=(c/2)\sqrt{(m/a)^2+(n/b)^2}$。宽边为窄边的两倍，最低是 $\mathrm{TE}_{10}$，截止 3.75 GHz。

2. $\mathrm{TE}_{20}$ 与 $\mathrm{TE}_{01}$ 在 7.5 GHz 同时截止。严格单模区间是 $3.75<f<7.5$ GHz。

[回题面](#W01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="a-W02"></a>

### W02　模式是否合法

**思路**　区分纵向场的正弦与余弦边界条件。

1. TM 模纵向电场含两个正弦因子，任一指标为零都会使场消失，所以只保留 $\mathrm{TM}_{11}$。

2. TE 模允许一个指标为零，但不能两个都为零。保留 $\mathrm{TE}_{01}$。是否合法和能否在给定频率传播是两步。

[回题面](#W02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="a-W03"></a>

### W03　不漏掉简并模式

**思路**　用严格小于，逐对列指标。

1. $f_c^2=(2.5m)^2+(3.75n)^2$，频率用 GHz。可取 $(1,0),(0,1),(1,1)$，其中 $(1,1)$ 的截止约为 4.507 GHz。

2. 前三者均有 TE 模，另有 $\mathrm{TM}_{11}$，共 4 个。$\mathrm{TE}_{20}$ 正好截止，不能算入。

[回题面](#W03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#wavehw)

<a id="a-W04"></a>

### W04　介质填充的影响

**思路**　先改介质波速，再判断截止。

1. 新截止 $9/1.5=6$ GHz，低于工作频率。介质波长为 $c/(1.5f)=25$ mm。

2. $\lambda_g=25/\sqrt{1-(6/8)^2}=37.80$ mm。导波波长长于该介质中的平面波波长。

[回题面](#W04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="a-W05"></a>

### W05　相速度与群速度

**思路**　把 $\sqrt{1-(f_c/f)^2}$ 单独算出来。

1. 根号因子为 0.8，$\beta=(2\pi f/c)0.8=167.55$ rad/m。

2. $v_p=c/0.8=3.75\times10^8$ m/s，$v_g=0.8c=2.4\times10^8$ m/s。两者乘积为 $c^2$，相速度超过光速不代表信息超光速。

[回题面](#W05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="a-W06"></a>

### W06　TE 与 TM 波阻抗

**思路**　一个公式除以根号因子，另一个乘。

1. $\beta/k=0.8$，所以 $Z_{\rm TE}=\eta k/\beta=471.25\,\Omega$，$Z_{\rm TM}=\eta\beta/k=301.6\,\Omega$。

2. 相乘等于 $377^2$。靠近截止时 TE 波阻抗升高，TM 波阻抗降低。

[回题面](#W06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#mode)

<a id="a-W07"></a>

### W07　截止以下的衰减

**思路**　截止以下把传播波数换成衰减常数。

1. $\alpha=(2\pi/c)\sqrt{f_c^2-f^2}=125.664$ Np/m。20 dB 的幅度衰减给 $e^{-\alpha l}=0.1$。

2. $l=\ln(10)/\alpha=18.32$ mm。单一衰减场的比值不等于整段器件含界面反射的传输系数。

[回题面](#W07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#below)

<a id="a-W08"></a>

### W08　反推波导宽边

**思路**　由 $\lambda_0/\lambda_g$ 反推截止比。

1. 自由空间波长为 30 mm，$\beta/k=30/50=0.6$，故 $f_c/f=\sqrt{1-0.6^2}=0.8$。

2. $a=c/(2f_c)=18.75$ mm。若误用导波波长除以二，会得到 25 mm。

[回题面](#W08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#wavehw)

<a id="a-W09"></a>

### W09　工作频段约束

**思路**　在低端保证主模通过，在高端挡住第二个模式。

1. 主模条件 $c/(2a)<8$ GHz 给 $a>18.75$ mm。第二个截止为 $c/a$，要求 $c/a>12$ GHz，给 $a<25$ mm。

2. 交集为 $18.75<a<25$ mm。两端都不能取等号，因为题目要求全带严格单模。

[回题面](#W09)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#wavehw)

<a id="a-W10"></a>

### W10　平行板最低高阶模

**思路**　先单独列出无截止的 TEM 模。

1. 平行板有两个导体，存在 TEM 模。首对高阶 TE、TM 的截止为 $c/(2d)=15$ GHz。

2. 12 GHz 只有 TEM。18 GHz 还有 $\mathrm{TE}_1,\mathrm{TM}_1$，第二阶的 30 GHz 尚未达到。

[回题面](#W10)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#real)

<a id="a-W11"></a>

### W11　微带的有效介电常数

**思路**　先由实测相速度确定有效介电常数。

1. $v_p=f\lambda_g=1.5\times10^8$ m/s，所以 $\varepsilon_{\rm eff}\simeq(c/v_p)^2=4$。

2. $90^\circ$ 对应 $\lambda_g/4=6.25$ mm。不应再次除以介电常数的平方根。

[回题面](#W11)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#real)

<a id="a-W12"></a>

### W12　波导封端成腔

**思路**　从 $\beta$ 转向端板上的驻波条件。

1. $f_c=6$ GHz，$\lambda_g=30/\sqrt{1-0.6^2}=37.5$ mm。

2. 两端必须同时为切向电场节点，最短腔长 $d=\lambda_g/2=18.75$ mm。纵向第一阶给 $\mathrm{TE}_{101}$。

[回题面](#W12)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#cavity)

<a id="a-E01"></a>

### E01　频段与介质

**思路**　跨越静止介面时频率保持不变。

1. 按课件 8–12 GHz 属 X 段。空气中 $\lambda_0=c/f=30$ mm。

2. 介质中速度减半，故 $\lambda=15$ mm。频段仍然根据 10 GHz 判断。

[回题面](#E01)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#bands)

<a id="a-E02"></a>

### E02　时延与相位

**思路**　同一段线的时延不随这两个频率变化。

1. $t_d=l/v_p=0.5$ ns。相位滞后量 $360^\circ ft_d$，分别为 $18^\circ$ 和 $180^\circ$。

2. 若题目问传输相位，应带负号写作 $-18^\circ$ 和 $-180^\circ$。后一种情形两端反相。

[回题面](#E02)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/exam.html#first)

<a id="a-E03"></a>

### E03　低时钟快边沿

**思路**　题设的线性斜坡只量了总高度的 80%。

1. $T=40/0.8=50$ ps。于是 $1/(\pi T)=6.366$ GHz。

2. 这是该模型的频谱包络转折频率，以上仍有频谱。时钟周期描述重复间隔，边沿时间决定高频成分。

[回题面](#E03)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#edge)

<a id="a-E04"></a>

### E04　判断集总近似

**思路**　把工程准则中的波长换成 $v_p/f$。

1. $f\le v_p/(10l)=1.5$ GHz。临界时 $l/\lambda=0.1$，相位滞后 $36^\circ$。

2. 若设计只允许 $5^\circ$ 误差，上限要改为 $(5/360)v_p/l=208.33$ MHz。准则依精度而变。

[回题面](#E04)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#edge)

<a id="a-E05"></a>

### E05　默写四式

**思路**　先写两条旋度，再写两条散度。

1. $\nabla\times\mathbf E=-\partial_t\mathbf B$，$\nabla\times\mathbf H=\mathbf J+\partial_t\mathbf D$。另有 $\nabla\cdot\mathbf D=\rho$，$\nabla\cdot\mathbf B=0$。

2. 对安培定律取散度，得 $\nabla\cdot\mathbf J+\partial_t\rho=0$。关键项是位移电流密度 $\partial_t\mathbf D$。

[回题面](#E05)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#maxwell)

<a id="a-E06"></a>

### E06　电容中的电流

**思路**　将电通量转换成极板自由电荷。

1. 电通量等于 $Q=CV$，其时间导数为 $I_d=C\,dV/dt$。

2. 代入 $20\times10^{-12}(3\times10^9)=0.06$ A，即 60 mA。忽略漏电和边缘场时，导线电流也为 60 mA。

[回题面](#E06)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#maxwell)

<a id="a-E07"></a>

### E07　时谐与传播方向

**思路**　采用正时间指数，提走公共的 $e^{j\omega t}$。

1. $\tilde E_x=4e^{j(\pi/6-40z)}$ V/m。等相位条件 $\omega t-40z=\mathrm{const}$ 表示沿正 $z$ 传播。

2. $v_p=\omega/40=1.571\times10^8$ m/s。时间求导作用在公共指数上，因而相量要乘 $j\omega$。

[回题面](#E07)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#maxwell)

<a id="a-E08"></a>

### E08　由电场反推磁场

**思路**　用右手定则检查 $\mathbf E\times\mathbf H$。

1. $\mathbf H=(\hat z\times\mathbf E)/377$，所以沿正 $y$，幅度 $12/377=31.83$ mA/m。

2. 平均坡印廷矢量大小为 $12^2/(2\times377)=0.191$ W/m²。给的是峰值，要除以 2。

[回题面](#E08)　·　[回讲义](https://tavisj.top/finals-study/microwave-focus/read.html#maxwell)
