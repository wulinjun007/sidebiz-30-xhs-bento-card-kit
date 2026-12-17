# -*- coding: utf-8 -*-
"""20 个仓库的评分与判断。stars / commit / 日期从 samples/raw-info.json 读取，不手写。
评分：业务适配 40 / 本地远程协同 30 / 运行追踪恢复 20 / 维护许可 10。"""
REPOS = [
 # name, fit, collab, run, maint, status, mechanism, note
 ("geekfoxcharlie/XHS-TextCard", 36, 27, 14, 8, "实测通过", "Markdown 智能分页 + 浏览器 Canvas 渲染 + 一键打包下载", "和本方向几乎同一件事；纯前端零后端。t3 实测导出 ZIP，内含 2 张 1242×1656 PNG（3:4）。页面有 1 条脚本报错，不影响导出"),
 ("bubkoo/html-to-image", 28, 26, 16, 10, "实测通过", "DOM 节点转 PNG，可指定宽高和像素比，输出尺寸可控", "t3 用同一张便当卡的 HTML 版本测试：93 ms 导出 1080×1440 PNG"),
 ("fxyadela/write-then-publish", 36, 24, 16, 3, "实测受限", "原稿 ZIP 备份，重新导入后继续编辑", "t3：页面能打开，但编辑框在新建稿件前是隐藏且只读的，脚本没走通导出。许可为个人非商业，只借机制不用代码"),
 ("pangxiaobin/MarkCardStudio", 34, 23, 15, 5, "源码或文档可见", "多种分页规则：按二级标题、按字数、自适应", "Tauri 桌面应用，本地优先；GPL-3.0，不复制代码"),
 ("gcui-art/markdown-to-image", 30, 24, 12, 7, "源码或文档可见", "主题变量 + 复制为图片", "React 组件；最近提交 2025-03，更新放缓"),
 ("vercel/satori", 22, 25, 15, 9, "源码或文档可见", "把 HTML/CSS 转成 SVG，适合服务端确定性出图", "需要单独提供字体文件；本方向纯前端暂不需要"),
 ("joeseesun/qiaomu-info-card-designer", 30, 20, 12, 8, "源码或文档可见", "文本 → HTML 信息卡 → 自动截图", "AI Agent 技能形态，依赖模型生成版式"),
 ("mermaid-js/mermaid", 22, 24, 12, 10, "源码或文档可见", "用文本语法描述流程图", "本方向的「#流程图」文本格式参考了这种思路，但只做线性流程"),
 ("excalidraw/excalidraw", 18, 24, 14, 10, "源码或文档可见", "手绘风白板，导出 PNG / SVG", "适合自由画图，不适合批量套模板"),
 ("fabricjs/fabric.js", 18, 24, 14, 10, "源码或文档可见", "Canvas 对象模型，图形可选中、拖动、编辑", "成套版若要在网页里拖拽微调，可以考虑"),
 ("dososo/blcaptain-style-skill", 32, 18, 12, 3, "源码或文档可见", "把字号差、留白、禁用颜色写成常量，AI 只在固定版式里填内容", "自定义双许可；只借「版式常量化」的思路"),
 ("Stuk/jszip", 16, 26, 14, 9, "源码或文档可见", "浏览器端读写 ZIP", "本站自写了 60 行的不压缩 ZIP（PNG 本身已压缩），没有引入依赖"),
 ("konvajs/konva", 16, 24, 14, 10, "源码或文档可见", "Canvas 场景图，适合交互编辑器", "同 fabric.js，暂不需要"),
 ("microsoft/playwright", 12, 22, 18, 10, "源码或文档可见", "浏览器自动化：批量截图和端到端测试", "本站 t1、t3、t5 测试都用它跑"),
 ("Rpeng666/Ant-Card", 30, 18, 10, 3, "源码或文档可见", "15 个模板 + MCP 接口", "README 里作者自述：AI 生图出现后这类模板产品的赛道被终结。这是本方向最重要的反面证据"),
 ("antvis/X6", 14, 22, 14, 10, "源码或文档可见", "图编辑引擎，节点连线", "复杂流程图才需要，本方向只做线性流程"),
 ("niklasvh/html2canvas", 22, 24, 10, 4, "源码或文档可见", "把页面画到 Canvas 上", "最近提交 2022-01，维护停滞"),
 ("markmap/markmap", 16, 22, 10, 10, "源码或文档可见", "Markdown 转思维导图", "思维导图页型可作为后续版式参考"),
 ("yisibl/resvg-js", 12, 22, 14, 9, "源码或文档可见", "SVG 转 PNG（Rust 内核）", "配合 satori 做服务端出图；仓库已转到 thx/resvg-js"),
 ("tsayen/dom-to-image", 18, 22, 8, 3, "源码或文档可见", "DOM 转图片", "最近提交 2017-06，已由 html-to-image 接续"),
]
EXCLUDED = [
 ("polotno-project/polotno-studio", "connector 返回无访问权限，公开 API 当时已限流，最新 commit 和许可证都没核验到，按规则不计入"),
 ("CzzzzzzJ/mdldm-maitian", "多平台自动发布中控，和「不替你发布」的底线冲突"),
 ("flyanx/xiaohongshu-card", "把公众号文章转成卡片组，容易变成搬运原文；star 2，维护样本少"),
 ("andycr0w/tool_xiaohongshu-card-generator、henrywen98/xiaohongshu-card-generator、manwithshit/xiaohongshu-card-generator", "star 0–3，维护和使用样本太少"),
 ("datawhalechina/self-dify、hanfangyuan4396/jina_sum", "搜索「小红书 卡片」时出现，但和卡片模板无关"),
]
PORT = [
 ("溢出检测 → 自动缩字号 → 仍放不下就在卡上标红、提示拆卡", "XHS-TextCard 的智能分页思路 + blcaptain 的版式常量化", "已实现（card-core.js 的 fit 与溢出提示）"),
 ("ZIP 附原稿，能导回继续改", "write-then-publish 的原稿 ZIP 备份", "已实现（00-原稿.txt + 导入原稿按钮），t1 实测通过"),
 ("固定输出尺寸、像素比为 1", "html-to-image 的 width / height / pixelRatio 参数", "已实现：直接画 1080×1440 画布，不依赖屏幕缩放"),
]
