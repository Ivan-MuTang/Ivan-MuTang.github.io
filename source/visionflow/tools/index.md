---
title: "工具索引"
layout: "visionflow"
description: "按检测任务选择抓点、拟合、缺陷、统计和通讯工具。"
date: "2026-12-04 10:00:00"
updated: "2026-12-04 10:00:00"
comments: false
manual_group: "工具参考"
manual_keywords: "工具箱 目录 BLOB 卡尺 方向极值 拟合 缺陷"
manual_home: false
permalink: "/visionflow/tools/"
---

## 按任务选工具

| 检测任务 | 建议查看 |
| --- | --- |
| 有无、区域数量、宽高与圆度 | [BLOB 分析](/visionflow/tools/blob/) |
| 边缘、双边缘宽度、分中 | [卡尺与分中](/visionflow/tools/caliper/) |
| 最上、最下、最左、最右点 | [方向极值点](/visionflow/tools/extreme/) |
| 拟合长边并供下游引用 | [直线拟合与基准](/visionflow/tools/line-fit/) |
| 细长目标的凹缺与内部黑点 | [矩形目标缺陷](/visionflow/tools/rectangle-defects/) |
| 表面斑点、圆边缘、字符差异 | [缺陷工具选择](/visionflow/tools/defects/) |
| 色彩提取、颜色占比、色差 | [颜色工具](/visionflow/tools/color/) |
| 多个尺寸、上下排间距、共面度 | [阵列与统计](/visionflow/array-statistics/) |
| 高度、平面度、真实 XYZ 测量 | [3D 计算](/visionflow/3d/) |
| AI 目标、文字或条码 | [AI、OCR 与条码](/visionflow/tools/ai-ocr/) |

## 工具参数的共通部分

完整参数页通常按基本设置、数据来源与位置修正、检测计算、判定、结果显示和数据位置分组。先确认输入图像与上游来源，再设置 ROI、阈值或边缘参数。

对于参数名称相近的工具，应区分“过滤条件”和“NG 允许上限”。过滤会把区域排除，判定上限会把保留的测量结果判为不合格。
