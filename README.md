# 便当格｜方向 30：知识博主的 3:4 干货卡片系统

> 把一段干货，排成一套便当格。

- 产品首页：https://wulinjun007.github.io/sidebiz-30-xhs-bento-card-kit/
- 卡片工作台（生成器）：https://wulinjun007.github.io/sidebiz-30-xhs-bento-card-kit/app.html
- 可视化研究档案：https://wulinjun007.github.io/sidebiz-30-xhs-bento-card-kit/research.html
- 设计参考库（50 个 GitHub 项目 + 9 个全球参考）：https://wulinjun007.github.io/sidebiz-30-xhs-bento-card-kit/references.html

## 这是什么

给知识博主用的便当格干货卡片工具：输入几行字，自动排成 1080×1440（3:4）的流程图、对比表、清单、步骤卡，导出单张 PNG 或整套 ZIP（内含 `00-原稿.txt`，可导回继续改）。**纯浏览器本地完成，零外部请求、零第三方运行时依赖、不上传文字。**

站点同时把「副业方向 30」的调研做成可扫读的视觉档案：20 个直接相关 GitHub 仓库逐个核验，50 个 GitHub 设计系统 / 组件 / 动效 / 卡片出图参考，9 个全球产品参考，7 天验证计划与 20 项风险。示例文字全部自写（HMI / 交互设计方向）；价格与阈值为建议值，判断标「推断」；目前 **0 成交样本**。

## 页面结构

| 文件 | 作用 |
| --- | --- |
| `index.html` + `styles.css` + `site.js` | 产品首页：Hero 五张现场渲染卡（可点击放大）、四种模板切换、功能便当格、快速试排（本地导出 ZIP / PNG）、设计系统、项目雷达气泡图、7 天验证、CTA |
| `app.html` + `app.css` + `app.js` | 完整生成器工作台：4 种模板、实时预览、PNG / ZIP、逐张下载、导入原稿、署名/系列/页脚、`?preset=flow\|compare\|check\|steps\|deck` |
| `research.html` + `pages.css` + `pages.js` | 可视化研究档案：结论、方案、定价、7 天时间线、20 仓库卡片（可筛选）、机制移植、100 倍放大、20 风险（可筛选）、23 模型、6 轮迭代与测试记录 |
| `references.html` | 设计参考库：借什么/没借什么、动效处理细节、全球参考、50 个 GitHub 参考（可筛选、可搜索） |
| `tokens.css` | 全站基础令牌：颜色、字号、圆角、阴影、缓动、时长、导航、按钮、页脚、Lightbox 与减弱动态规则 |
| `lib/card-core.js` | 零依赖排版核心：解析、折行（含避头点与孤字处理）、自动缩字号、溢出标红、Canvas 绘制、无压缩 ZIP 打包 |
| `data/samples.js` | 自写的 HMI 示例文字（5 张整套 + 4 种单模板） |
| `data/research.js` | 由 `tools/build_data.py` 生成的数据包（项目、参考、报告内容、测试记录） |
| `data/design-refs.json` | 50 个设计参考的核验快照（stars / forks / 许可 / 最近推送 / 借了什么） |
| `data/global-refs.json` | 9 个全球产品与规范参考 |
| `_content.py` `_repos.py` `_rounds.py` | 原始调研文字与 6 轮迭代记录（数据源） |
| `report.md` | 完整 Markdown 报告（研究档案的原始底稿） |
| `samples/` | 仓库核验原始数据与排名 JSON |
| `trials/` | t1 生成器端到端、t3 Top 3 仓库实测、t5 页面/交互/无障碍测试脚本与结果 |
| `media/` | 旧版报告生成的 SVG 图（归档） |

## 卡片文本格式

```
#流程图 语音指令听错了，系统怎么兜底
用户说出指令
!置信度低：先复述确认
执行，同时留 5 秒撤销入口
---
#对比表 触控屏和实体按键
维度 | 触控屏 | 实体按键
盲操 | 要看屏 | 靠手感
```

- `#流程图`：一行一个节点，最多 7 个（建议值）；行首 `!` 标红关键节点，末节点自动标绿。
- `#对比表`：用 `|` 分列，2 或 3 列，第一行是表头，最多 8 行（建议值）。
- `#清单`：`[x]` 已完成、`[ ]` 待办，最多 9 条（建议值）。
- `#步骤`：`步骤名：说明`，最多 6 步（建议值）。
- 卡与卡之间用 `---` 隔开。内容放不下时先逐级缩字号；到下限仍放不下，卡面标红「内容超出 · 请拆成两张」。

## 设计方向与动效纪律

整体参考 `appleslides.com` 的暗色画廊 / 缩略图便当格结构、Apple 产品页的留白与层级，以及 GitHub 上 50 个设计系统 / 组件 / 动效项目的取舍：

- **一格一件事**：尺寸承担优先级；Hero 是一张 2×2 主卡 + 四张 1×1 副卡，不做等宽卡片墙。
- **中性外壳，内容出彩**：站点 chrome 只用黑白灰；暖色（燕麦 `#EFE6D6`、纸白 `#FBF7EE`、墨黑 `#1D1A16`、番茄 `#D9472B`、抹茶 `#6F8F45`）留给卡片本身。
- **真实渲染，不用 AI 插图**：页面上的所有卡片都是 `card-core.js` 现场绘制的 Canvas，不是截图，也不是 AI 生成图。旧版 AI 插图与嵌入脚本已移除。
- **动效只解释状态**：只动 `transform` / `opacity`；UI 动效 `<300ms`；入场 `ease-out`（`cubic-bezier(.23, 1, .32, 1)`）；不用 `scale(0)`；按压 `scale(.97)` 160ms；悬停位移只在 `(hover: hover) and (pointer: fine)`；滚动显现只播一次、位移 ≤24px；`prefers-reduced-motion: reduce` 时保留淡入、移除位移。
- **状态先于动效**：模板切换先维护 `role="tab"` / `aria-selected` / 方向键；Lightbox 用原生 `<dialog>`，支持 Esc、遮罩点击、焦点回流；分段控件滑块跟随真实状态移动。
- **令牌写进代码**：`tokens.css` 集中管理颜色、圆角、阴影、缓动与时长；无构建链、无 CDN、无外部字体。

完整取舍与来源见 `references.html`。

## 本地运行

纯静态站点，无需安装依赖：

```bash
python3 -m http.server 8730
# 打开 http://127.0.0.1:8730/
```

数据更新（修改 `_content.py` / `_rounds.py` / `samples/` / `data/*.json` 后）：

```bash
python3 tools/build_data.py   # 重新生成 data/research.js
```

## 测试

`trials/` 下的脚本使用 `playwright-core` 与 `axe-core`（先在该目录 `npm install`，或提供可解析的模块）：

```bash
# 1) 生成器端到端（19 项，Chromium；PNG/ZIP 落盘到 trials/out/）
BASE=http://127.0.0.1:8730/ node trials/t1_app.mjs
python3 trials/t1_verify.py

# 2) 页面 / 交互 / 无障碍（4 页 × 1280px 与 390px）
BASE=http://127.0.0.1:8730/ node trials/t5_page.mjs
```

当前本地结果（2026-12-17，上海时间）：

- `t1_result.json`：**19 / 19**；PNG 与 ZIP 内 5 张全部 `1080×1440`，ZIP 附 `00-原稿.txt`。
- `t5_result.json`：**69 / 69**：`index.html` / `app.html` / `research.html` / `references.html` 在 1280px 与 390px 下 axe（WCAG 2.1 AA）**0 违规**、无横向溢出、无脚本错误、对外请求 **0**；覆盖 Lightbox、模板 Tab 键盘切换、快速试排重排与 ZIP 导出、项目/风险/参考筛选与搜索、移动端菜单、`prefers-reduced-motion`。
- 线上结果（GitHub Pages，2026-12-17 复测）：`t1_live_result.json` **19 / 19**、`t5_live_result.json` **69 / 69**；Pillow 核对 `t1_live_verify_result.json` 通过。

## 边界与声明

- 代码 MIT；示例文字自写；参考仓库只借机制与思路，未复制 GPL / 非商业许可项目的代码。
- 非小红书官方；不抓取、不自动发布、不接任何平台接口。
- 所有价格、阈值、转化判断均为建议值或推断；没有成交样本，不写没有来源的销量。
- 浏览器只在 Chromium 测试过；卡片中文字体取决于设备已安装字体（Canvas 使用系统中文字体栈）。
- 数据核验快照时间：直接相关 20 个仓库为 2026-12-17 10:30–10:44（上海时间）；50 个设计参考与 9 个全球参考核验于 2026-12-17。
