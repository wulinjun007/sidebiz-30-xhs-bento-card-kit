# 方向 30｜便当格干货卡：知识博主的信息图 / 流程图卡片模板库

在线页面：https://wulinjun007.github.io/sidebiz-30-xhs-bento-card-kit/
生成器：https://wulinjun007.github.io/sidebiz-30-xhs-bento-card-kit/app.html

- app.html / app.js / app.css：卡片生成器。流程图、对比表、清单、步骤 4 种模板，输入文字自动排版为 1080×1440（3:4），导出单张 PNG、逐张下载或整套 ZIP（附 00-原稿.txt，可导回继续改）。纯本地，不联网，不收集数据。
- lib/card-core.js：零依赖排版核心（解析、折行、自动缩字号、溢出标红、Canvas 绘制、不压缩 ZIP）。
- index.html：十件事全文（方案 ①–⑤、四档思维、20 个仓库核验、七问、放大分析、风险、思维模型、五轮迭代、验证）。
- report.md：完整报告；iterations/ROUND_LOG.md：五轮去 AI 味记录。
- samples/：仓库核验原始数据与排名；trials/：t1 生成器端到端、t3 Top 3 实测、t5 页面检查（axe、390px）脚本与结果。
- _gen_site.py + _content.py + _repos.py + _rounds.py：页面、SVG、报告的生成脚本。

Pages 只从 gh-pages 分支根目录发布。示例文字全部自写（HMI / 交互设计干货），插图为 AI 生成。价格、阈值为建议值，判断标推断。时间为上海时间。

## 文本格式

```
#流程图 语音指令听错了，系统怎么兜底
用户说出指令
!置信度低：先复述确认
执行，同时留撤销入口
---
#对比表 触控屏和实体按键
维度 | 触控屏 | 实体按键
盲操 | 要看屏 | 靠手感
```

清单用 `[x]` / `[ ]`，步骤用 `步骤名：说明`。
