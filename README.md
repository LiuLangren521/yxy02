---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: "00000000000000000000000000000000"
    PropagateID: "00000000000000000000000000000000"
    ReservedCode1: 30440220318a925b3bd8b1c0191e42de960c551e9573d268da6e05032eb77f485b395149022061fdde2ede83545b8df5d3704c2b4a39462a56e1bff15f542f0460fec6b75279
    ReservedCode2: 3045022062937a168100efbb6d26764a8ee0344b1a0832a9d89f0c28b52d5bb33fa9dfd10221009a413664f5b31af21e56d115fbe71dac87769b845c3380e4d97f619114de0343
---

# USDA 大豆出口数据仪表板

## 项目简介

这是一个基于 Web 技术的交互式数据可视化仪表板，用于展示 USDA 大豆出口周报数据。

## 技术栈

- **HTML5** - 页面结构
- **CSS3** - 样式设计（Tailwind CSS）
- **JavaScript** - 交互逻辑
- **Chart.js** - 数据可视化图表库

## 文件结构

```
my-dashboard/
├── index.html          # 主 HTML 文件
├── css/
│   └── style.css      # 自定义样式文件
├── js/
│   └── main.js        # 主脚本文件
└── assets/
    └── README.md      # 本说明文件
```

## 功能特性

### 1. 统计概览
- 总出口量
- 活跃国家数量
- 总承诺量
- 数据记录数

### 2. 交互式筛选
- **年度筛选**：下拉菜单选择 2020-2025 各年
- **国家筛选**：多选标签式筛选，支持 20 个主要国家
- 实时更新：筛选条件变化自动更新所有图表

### 3. 可视化图表
- **月度趋势图**：面积图展示出口量和承诺量趋势
- **国家排名图**：水平柱状图展示 Top 10 出口国
- **市场占比图**：环形图展示 Top 8 国家份额

### 4. 数据详情表
- 显示排名、国家、出口量、承诺量、占比
- 按出口量降序排列

## 使用方法

### 本地运行

1. **方式一：直接打开**
   - 双击 `index.html` 直接在浏览器中打开

2. **方式二：本地服务器**
   - 使用任意本地服务器工具（如 Live Server、http-server 等）
   - 启动后访问 `http://localhost:端口号`

### 无需安装依赖

本项目使用 CDN 加载外部库：
- Tailwind CSS：`https://cdn.tailwindcss.com`
- Chart.js：`https://cdn.jsdelivr.net/npm/chart.js`

## 数据说明

- **数据来源**：USDA 大豆出口周报
- **时间范围**：2020年9月 至 2025年6月
- **数据内容**：包含 79 个进口国的周度出口数据
- **统计口径**：周出口量（weekly_exports）

## 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 许可证

Intern Test - Data Intern 2026

## 联系方式

如有问题，请查看项目说明文档。
