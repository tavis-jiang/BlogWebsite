# 第一章　频段、相移与场方程

**只做三项自查。** 能答出就去第二章。

1. **频段。** 微波约 300 MHz–300 GHz，自由空间波长 1 m–1 mm。L、S、C、X 段的分界依次是 1、2、4、8、12 GHz。
2. **电长度。** $\lambda=v_p/f$，时延 $t_d=l/v_p$，相位滞后量 $360^\circ ft_d$。高速数字线还要比较时延与边沿时间。
3. **场方程。** 在纸上写出麦克斯韦四式，重点检查两个旋度式的符号。

<details id="extend-1" class="mw-extra"><summary>默写后核对四式</summary>

取无磁荷、无磁流的时域形式。法拉第定律右边有负号，安培定律要加位移电流。

$$
\nabla\times\mathbf E=-\partial_t\mathbf B,\qquad \nabla\times\mathbf H=\mathbf J+\partial_t\mathbf D.
$$

$$
\nabla\cdot\mathbf D=\rho,\qquad\nabla\cdot\mathbf B=0.
$$

采用 $e^{j\omega t}$，时间求导换成乘 $j\omega$。

</details>

> 课堂定位　第 2 节 22:47、27:31 及第 13 节 44:47　·　第一章课件 p.1–2、9–11

## 一道自查题

英文自编变式

### E02　时延与相位

A 10 cm trace has $v_p=2\times10^8$ m/s. Find its delay and the unwrapped phase lag at 100 MHz and 1 GHz.

<details><summary>提示与解析</summary>

同一段线的时延不随这两个频率变化。

1. $t_d=l/v_p=0.5$ ns。相位滞后量 $360^\circ ft_d$，分别为 $18^\circ$ 和 $180^\circ$。

2. 若题目问传输相位，应带负号写作 $-18^\circ$ 和 $-180^\circ$。后一种情形两端反相。

</details>

## 继续练习

[打开本章 8 题](https://tavisj.top/finals-study/microwave-focus/problems.html#group-E)　[完整第一章 · 选读](https://tavisj.top/finals-study/microwave-first-full.html)　[50 ps 边沿](https://tavisj.top/finals-study/microwave-focus/read.html#edge)
