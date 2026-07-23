# 数轴

## 把数放到一条线上

温度计启发我们：数不仅有大小，还可以对应一条直线上的位置。

```{prf:definition} 数轴
:label: number-line-definition
规定了**原点、正方向和单位长度**的直线叫作数轴。
```

<div class="number-line" role="img" aria-label="从负四到正四的数轴，零为原点，正方向向右">
  <div class="axis-arrow"></div>
  <div class="ticks">
    <span data-label="−4"></span><span data-label="−3"></span><span data-label="−2"></span><span data-label="−1"></span><span class="origin" data-label="0"></span><span data-label="1"></span><span data-label="2"></span><span data-label="3"></span><span data-label="4"></span>
  </div>
</div>

- 原点表示 $0$；
- 通常规定向右为正方向；
- 相邻刻度之间的距离表示 1 个单位长度。

## 数轴上的大小关系

在数轴上，右边的数总比左边的数大。因此：

$$-3 < -1 < 0 < 2.$$

```{prf:example}
:label: compare-negative
比较 $-2$ 和 $-5$ 的大小。
```

在数轴上，$-2$ 位于 $-5$ 的右边，所以 $-2>-5$。

```{admonition} 常见误区
:class: warning
不要只看数字部分的大小。$5>2$，但 $-5<-2$。对于负数，离原点越远，数反而越小。
```

## 动手探索

拖动下面的点，观察它所表示的数怎样变化。

<div class="explorer" data-number-explorer>
  <label for="number-slider">点 A 表示：<strong data-slider-value>0</strong></label>
  <input id="number-slider" type="range" min="-6" max="6" step="1" value="0" aria-label="拖动选择负六到正六之间的整数">
  <p data-slider-reading>点 A 在原点。</p>
</div>

```{admonition} 发现
:class: tip
点向右移动，表示的数变大；点向左移动，表示的数变小。
```
