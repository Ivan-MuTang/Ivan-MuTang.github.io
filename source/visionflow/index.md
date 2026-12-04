---
title: "VisionFlow 使用手册"
layout: "visionflow"
description: "从安装、第一次检测到多工位部署，按实际工作步骤使用 JISI VISION。"
date: "2026-12-04 10:00:00"
updated: "2026-12-04 10:00:00"
comments: false
manual_group: "开始使用"
manual_keywords: "入门 帮助 说明书 安装 使用手册"
manual_home: true
permalink: "/visionflow/"
---

## 从这里开始

本手册适用于 **JISI VISION / VisionFlow v0.33.86**。面向设备操作员、调试工程师和现场维护人员，说明软件如何配置、运行和部署。

| 你现在要做什么 | 阅读章节 |
| --- | --- |
| 在一台新电脑安装软件 | [安装与部署](/visionflow/install/) |
| 用本地图片完成第一次检测 | [十分钟入门](/visionflow/quick-start/) |
| 开始生产、停止或恢复触发 | [RUN / STOP / RESET](/visionflow/operation/) |
| 配置多相机与不同曝光取图 | [相机与采集](/visionflow/cameras/) |
| 找到一个工具的用法 | [工具索引](/visionflow/tools/) |
| 排查 NG、INF 或无输出 | [常见问题](/visionflow/troubleshooting/) |

## 典型工作流程

**取图 → 图像处理 → 定位 / 抓点 → 几何计算 → 公差判定 → 结果汇总 → 计数 / 信号输出。**

先使用合格与已知不良样品验证流程，再接入生产触发。图像缩放只改变显示，像素参数按原图尺寸理解。

![流程编辑界面示例](/visionflow/assets/flow-editor.png)

*图为较早版本的流程编辑示例，用于说明工具箱、连线和结果预览的位置；顶部按钮名称以当前版本为准。*

## 怎么阅读

- 左侧按工作步骤查找章节；右侧目录定位当前页的参数。
- 点击顶部搜索，输入“BLOB”“比例尺”“跨取图”“RESET”等关键词。
- 手机使用“章节”展开导航；每页可打印或由浏览器另存为 PDF。
- 参数涉及像素、标定单位或 3D 单位时，先核对单位再比较数值。

## 版本与范围

当前手册整理日期：**2026-12-04**。截图、硬件接口和授权范围可能随版本或设备型号不同；本手册不把合成示例的读数当作设备精度承诺。软件更新见[版本记录](/visionflow/releases/)。
