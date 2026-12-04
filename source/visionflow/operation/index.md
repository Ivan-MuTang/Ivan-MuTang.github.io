---
title: "RUN / STOP / RESET"
layout: "visionflow"
description: "理解手动运行、停止全部任务与恢复触发的区别。"
date: "2026-12-04 10:00:00"
updated: "2026-12-04 10:00:00"
comments: false
manual_group: "开始使用"
manual_keywords: "RUN STOP RESET 恢复触发 全部停止 全部检测"
manual_home: false
permalink: "/visionflow/operation/"
---

## 顶部三个名称

| 按钮 | 作用 |
| --- | --- |
| **RUN** | 对全部启用工位执行既有运行动作；配置相机外触发的工位可能进入等待触发 |
| **STOP** | 停止全部运行和触发，等待当前任务及输出结束 |
| **RESET** | 恢复 STOP 前正在监听的工位，重新等待触发，不主动执行一次检测 |

STOP 和 RESET 是同一个位置的状态按钮。红色 STOP 停止完成后变为绿色 RESET；恢复监听后变回 STOP。操作期间会显示“正在停止…”或“正在恢复…”，不能重复点击。

![顶部 STOP 按钮](/visionflow/assets/toolbar-stop.png)

![同一位置切换为 RESET](/visionflow/assets/toolbar-reset.png)

## 恢复范围

RESET 只恢复停止前已开启触发的工位，原来没有开启的工位不会被自动加入。它不清零生产计数，也不是软件重启或硬件端口复位。

若部分工位恢复失败，状态信息会列出未恢复工位。只要已有工位运行或监听，按钮仍提供 STOP；应查看对应日志、相机及 IO 连接。

## 生产操作顺序

1. 确认当前工程、产品和相机连接。
2. 用正常 / 不良样品核对结果。
3. 让工位进入对应触发等待状态。
4. 需要暂停时点击 STOP，等待停止完成后再调整参数或离开设备。
5. 检查无误后点击 RESET 恢复原触发监听。
