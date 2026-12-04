---
title: 从工件出发，选择检测方法
layout: company
permalink: /applications/
aside: false
top_img: false
eyebrow: APPLICATIONS / INDUSTRIAL VISION
description: 先明确关注的缺陷和测量要求，再结合成像条件验证算法。
---

<h2 id="connector">连接器与 PIN 针</h2>

针对重复排列的针脚，可将定位、抓点、尺寸测量与外观缺陷检测组合使用：

- **尺寸与间距**：抓取测量点，计算针脚间距、位置及共面度，再按标准值与公差判断。
- **边缘凹缺**：寻找目标直身段的长边，避开端部圆角，检测凹陷与局部宽度异常。
- **内部斑点**：在内缩的检测区域中进行灰度提取，按斑点面积和数量筛选。

![连接器针脚的测量界面示例](/visionflow/assets/product-measurements.png)

参考：[卡尺与抓点](/visionflow/tools/caliper/) · [矩形目标缺陷检测](/visionflow/tools/rectangle-defects/) · [比例尺与补偿](/visionflow/calibration/)

<h2 id="assembly">零件与装配检测</h2>

根据目标的颜色、轮廓和排列方式，可以组合 BLOB 数量判定、模板定位、颜色测量和几何测量，核对零件有无、数量、位置与颜色。

目标位置变化时，先评估是否需要定位修正；有反光、阴影或遮挡时，优先改善光源与拍摄条件，再调整阈值。

参考：[BLOB 分析](/visionflow/tools/blob/) · [颜色测量](/visionflow/tools/color/) · [ROI 使用](/visionflow/roi/)

<h2 id="identification">字符与标识识别</h2>

通过 AI / OCR 工具读取字符或核对标识，再将识别结果与流程中的判定及信号输出衔接。部署前应使用实际字体、表面材质和光照条件下的图片验证模型效果。

参考：[AI / OCR](/visionflow/tools/ai-ocr/) · [通讯与输出](/visionflow/io/)

## 应用评估需要哪些信息？

提供正常样件与不良样件的原始图片，标出关注区域，并说明尺寸范围、允许误差、检测节拍、相机与设备接口。不同应用的成像与算法参数需要分别验证。

[联系技术支持 →](/contact/)
