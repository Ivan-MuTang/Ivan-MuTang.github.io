---
title: "第三方上报 JSON"
layout: "visionflow"
description: "使用简易接口上报整机数量和可选工位明细。"
date: "2026-12-04 10:00:00"
updated: "2026-12-04 10:00:00"
comments: false
manual_group: "通讯与生产"
manual_keywords: "JSON API 第三方 LabVIEW UTF8 sequence conflict 简易上报"
manual_home: false
permalink: "/visionflow/api/"
---

## 最小简易上报

向服务器 **POST `/api/v1/production/report/simple`**，请求头：

```http
Content-Type: application/json; charset=utf-8
Authorization: Bearer YOUR_REPORT_KEY
```

```json
{
  "deviceId": "DEVICE-001",
  "deviceName": "一号检测设备",
  "projectId": "PRODUCT-A",
  "projectName": "产品A",
  "counts": { "total": 1000, "ok": 980, "ng": 20 },
  "stations": [
    { "stationId": "S1", "stationName": "正面工位", "enabled": true,
      "counts": { "total": 1000, "ok": 980, "ng": 20 } }
  ]
}
```

以上编号和密钥均为示例。数量为非负整数，满足 **total = ok + ng**。工位合计不要求等于整机数量，未提供工位列表时按整机数据兼容处理。

## 编号和更新

`deviceId` 是设备唯一身份，同一设备持续使用同一值；不同设备不能用同一个 ID。设备名称可重复，但不用于去重。`projectId` 区分产品，名称用于显示。

简易接口以最后接收的快照为准，不要求客户端维护 sequence。每次发送当前累计快照，不能把服务器理解成每次增加相同数量。

## 完整接口

`/api/v1/production/report` 用于带协议版本、周期和 sequence 的完整上报，保留同消息去重与顺序校验。相同周期和序号对应不同内容时，可能返回 conflict；重试应使用原消息，新的统计使用新序号。

## 中文与格式

发送 UTF-8 字节及正确 Content-Type。不要把已经是 UTF-8 的字符串再次按本地代码页转换；请求正文使用真正 JSON，不带网页复制产生的反斜杠或 HTML 空格实体。
