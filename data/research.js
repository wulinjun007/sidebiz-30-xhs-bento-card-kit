/* 自动生成：python3 tools/build_data.py（来源：samples/、data/、trials/、_content.py、_rounds.py） */
window.BENTO_RESEARCH = {
 "meta": {
  "direction": "副业方向 30",
  "brand": "便当格",
  "title": "便当格干货卡",
  "updated": "2026-12-17",
  "tz": "Asia/Shanghai",
  "reposQueried": {
   "from": "2026-12-17T02:30:38.774Z",
   "to": "2026-12-17T02:44:36.871Z",
   "via": "cursor-github connector getRepository/listCommits/getFileContents（flock 串行，间隔≥1s）；NOASSERTION 许可另读 LICENSE 原文"
  },
  "designRefsQueried": "2026-12-17（GitHub REST API，stars / forks / license / pushed_at 为当时快照）"
 },
 "stats": {
  "projects": 20,
  "designRefs": 50,
  "globals": 9,
  "rounds": 6,
  "testedTop3": 2,
  "topScore": 85,
  "weights": {
   "fit": 40,
   "col": 30,
   "run": 20,
   "mt": 10
  }
 },
 "projects": [
  {
   "rank": 1,
   "full": "geekfoxcharlie/XHS-TextCard",
   "name": "XHS-TextCard",
   "owner": "geekfoxcharlie",
   "url": "https://github.com/geekfoxcharlie/XHS-TextCard",
   "stars": 113,
   "license": "MIT",
   "sha": "d7185e4",
   "date": "2026-08-11 17:24",
   "score": 85,
   "status": "实测通过",
   "mechanism": "Markdown 智能分页 + 浏览器 Canvas 渲染 + 一键打包下载",
   "note": "和本方向几乎同一件事；纯前端零后端。t3 实测导出 ZIP，内含 2 张 1242×1656 PNG（3:4）。页面有 1 条脚本报错，不影响导出",
   "breakdown": {
    "fit": 36,
    "col": 27,
    "run": 14,
    "mt": 8
   }
  },
  {
   "rank": 2,
   "full": "bubkoo/html-to-image",
   "name": "html-to-image",
   "owner": "bubkoo",
   "url": "https://github.com/bubkoo/html-to-image",
   "stars": 7281,
   "license": "MIT",
   "sha": "9f89ade",
   "date": "2026-12-16 11:44",
   "score": 80,
   "status": "实测通过",
   "mechanism": "DOM 节点转 PNG，可指定宽高和像素比，输出尺寸可控",
   "note": "t3 用同一张便当卡的 HTML 版本测试：93 ms 导出 1080×1440 PNG",
   "breakdown": {
    "fit": 28,
    "col": 26,
    "run": 16,
    "mt": 10
   }
  },
  {
   "rank": 3,
   "full": "fxyadela/write-then-publish",
   "name": "write-then-publish",
   "owner": "fxyadela",
   "url": "https://github.com/fxyadela/write-then-publish",
   "stars": 663,
   "license": "个人非商业许可（自定义）",
   "sha": "647e655",
   "date": "2026-12-16 18:57",
   "score": 79,
   "status": "实测受限",
   "mechanism": "原稿 ZIP 备份，重新导入后继续编辑",
   "note": "t3：页面能打开，但编辑框在新建稿件前是隐藏且只读的，脚本没走通导出。许可为个人非商业，只借机制不用代码",
   "breakdown": {
    "fit": 36,
    "col": 24,
    "run": 16,
    "mt": 3
   }
  },
  {
   "rank": 4,
   "full": "pangxiaobin/MarkCardStudio",
   "name": "MarkCardStudio",
   "owner": "pangxiaobin",
   "url": "https://github.com/pangxiaobin/MarkCardStudio",
   "stars": 324,
   "license": "GPL-3.0",
   "sha": "23522d5",
   "date": "2026-08-30 13:30",
   "score": 77,
   "status": "源码或文档可见",
   "mechanism": "多种分页规则：按二级标题、按字数、自适应",
   "note": "Tauri 桌面应用，本地优先；GPL-3.0，不复制代码",
   "breakdown": {
    "fit": 34,
    "col": 23,
    "run": 15,
    "mt": 5
   }
  },
  {
   "rank": 5,
   "full": "gcui-art/markdown-to-image",
   "name": "markdown-to-image",
   "owner": "gcui-art",
   "url": "https://github.com/gcui-art/markdown-to-image",
   "stars": 2000,
   "license": "Apache-2.0",
   "sha": "41e4f22",
   "date": "2025-03-05 10:49",
   "score": 73,
   "status": "源码或文档可见",
   "mechanism": "主题变量 + 复制为图片",
   "note": "React 组件；最近提交 2025-03，更新放缓",
   "breakdown": {
    "fit": 30,
    "col": 24,
    "run": 12,
    "mt": 7
   }
  },
  {
   "rank": 6,
   "full": "vercel/satori",
   "name": "satori",
   "owner": "vercel",
   "url": "https://github.com/vercel/satori",
   "stars": 14299,
   "license": "MPL-2.0",
   "sha": "a04f312",
   "date": "2026-12-16 22:14",
   "score": 71,
   "status": "源码或文档可见",
   "mechanism": "把 HTML/CSS 转成 SVG，适合服务端确定性出图",
   "note": "需要单独提供字体文件；本方向纯前端暂不需要",
   "breakdown": {
    "fit": 22,
    "col": 25,
    "run": 15,
    "mt": 9
   }
  },
  {
   "rank": 7,
   "full": "joeseesun/qiaomu-info-card-designer",
   "name": "qiaomu-info-card-designer",
   "owner": "joeseesun",
   "url": "https://github.com/joeseesun/qiaomu-info-card-designer",
   "stars": 279,
   "license": "MIT",
   "sha": "0392968",
   "date": "2026-10-13 14:29",
   "score": 70,
   "status": "源码或文档可见",
   "mechanism": "文本 → HTML 信息卡 → 自动截图",
   "note": "AI Agent 技能形态，依赖模型生成版式",
   "breakdown": {
    "fit": 30,
    "col": 20,
    "run": 12,
    "mt": 8
   }
  },
  {
   "rank": 8,
   "full": "mermaid-js/mermaid",
   "name": "mermaid",
   "owner": "mermaid-js",
   "url": "https://github.com/mermaid-js/mermaid",
   "stars": 91543,
   "license": "MIT",
   "sha": "4379a86",
   "date": "2026-12-17 06:11",
   "score": 68,
   "status": "源码或文档可见",
   "mechanism": "用文本语法描述流程图",
   "note": "本方向的「#流程图」文本格式参考了这种思路，但只做线性流程",
   "breakdown": {
    "fit": 22,
    "col": 24,
    "run": 12,
    "mt": 10
   }
  },
  {
   "rank": 9,
   "full": "excalidraw/excalidraw",
   "name": "excalidraw",
   "owner": "excalidraw",
   "url": "https://github.com/excalidraw/excalidraw",
   "stars": 137556,
   "license": "MIT",
   "sha": "0d01218",
   "date": "2026-12-15 19:00",
   "score": 66,
   "status": "源码或文档可见",
   "mechanism": "手绘风白板，导出 PNG / SVG",
   "note": "适合自由画图，不适合批量套模板",
   "breakdown": {
    "fit": 18,
    "col": 24,
    "run": 14,
    "mt": 10
   }
  },
  {
   "rank": 10,
   "full": "fabricjs/fabric.js",
   "name": "fabric.js",
   "owner": "fabricjs",
   "url": "https://github.com/fabricjs/fabric.js",
   "stars": 31586,
   "license": "MIT",
   "sha": "4506b9b",
   "date": "2026-12-17 03:35",
   "score": 66,
   "status": "源码或文档可见",
   "mechanism": "Canvas 对象模型，图形可选中、拖动、编辑",
   "note": "成套版若要在网页里拖拽微调，可以考虑",
   "breakdown": {
    "fit": 18,
    "col": 24,
    "run": 14,
    "mt": 10
   }
  },
  {
   "rank": 11,
   "full": "dososo/blcaptain-style-skill",
   "name": "blcaptain-style-skill",
   "owner": "dososo",
   "url": "https://github.com/dososo/blcaptain-style-skill",
   "stars": 194,
   "license": "自定义双许可",
   "sha": "5022ba3",
   "date": "2026-07-08 18:05",
   "score": 65,
   "status": "源码或文档可见",
   "mechanism": "把字号差、留白、禁用颜色写成常量，AI 只在固定版式里填内容",
   "note": "自定义双许可；只借「版式常量化」的思路",
   "breakdown": {
    "fit": 32,
    "col": 18,
    "run": 12,
    "mt": 3
   }
  },
  {
   "rank": 12,
   "full": "Stuk/jszip",
   "name": "jszip",
   "owner": "Stuk",
   "url": "https://github.com/Stuk/jszip",
   "stars": 10408,
   "license": "MIT 或 GPL-3.0",
   "sha": "609d95f",
   "date": "2026-09-10 01:13",
   "score": 65,
   "status": "源码或文档可见",
   "mechanism": "浏览器端读写 ZIP",
   "note": "本站自写了 60 行的不压缩 ZIP（PNG 本身已压缩），没有引入依赖",
   "breakdown": {
    "fit": 16,
    "col": 26,
    "run": 14,
    "mt": 9
   }
  },
  {
   "rank": 13,
   "full": "konvajs/konva",
   "name": "konva",
   "owner": "konvajs",
   "url": "https://github.com/konvajs/konva",
   "stars": 15301,
   "license": "MIT",
   "sha": "b836e3c",
   "date": "2026-12-10 00:57",
   "score": 64,
   "status": "源码或文档可见",
   "mechanism": "Canvas 场景图，适合交互编辑器",
   "note": "同 fabric.js，暂不需要",
   "breakdown": {
    "fit": 16,
    "col": 24,
    "run": 14,
    "mt": 10
   }
  },
  {
   "rank": 14,
   "full": "microsoft/playwright",
   "name": "playwright",
   "owner": "microsoft",
   "url": "https://github.com/microsoft/playwright",
   "stars": 102689,
   "license": "Apache-2.0",
   "sha": "d4b2d94",
   "date": "2026-12-17 09:43",
   "score": 62,
   "status": "源码或文档可见",
   "mechanism": "浏览器自动化：批量截图和端到端测试",
   "note": "本站 t1、t3、t5 测试都用它跑",
   "breakdown": {
    "fit": 12,
    "col": 22,
    "run": 18,
    "mt": 10
   }
  },
  {
   "rank": 15,
   "full": "Rpeng666/Ant-Card",
   "name": "Ant-Card",
   "owner": "Rpeng666",
   "url": "https://github.com/Rpeng666/Ant-Card",
   "stars": 79,
   "license": "自定义用户协议",
   "sha": "9c4dc8d",
   "date": "2025-12-16 14:02",
   "score": 61,
   "status": "源码或文档可见",
   "mechanism": "15 个模板 + MCP 接口",
   "note": "README 里作者自述：AI 生图出现后这类模板产品的赛道被终结。这是本方向最重要的反面证据",
   "breakdown": {
    "fit": 30,
    "col": 18,
    "run": 10,
    "mt": 3
   }
  },
  {
   "rank": 16,
   "full": "antvis/X6",
   "name": "X6",
   "owner": "antvis",
   "url": "https://github.com/antvis/X6",
   "stars": 6790,
   "license": "MIT",
   "sha": "bc5d2de",
   "date": "2026-12-10 10:39",
   "score": 60,
   "status": "源码或文档可见",
   "mechanism": "图编辑引擎，节点连线",
   "note": "复杂流程图才需要，本方向只做线性流程",
   "breakdown": {
    "fit": 14,
    "col": 22,
    "run": 14,
    "mt": 10
   }
  },
  {
   "rank": 17,
   "full": "niklasvh/html2canvas",
   "name": "html2canvas",
   "owner": "niklasvh",
   "url": "https://github.com/niklasvh/html2canvas",
   "stars": 31917,
   "license": "MIT",
   "sha": "6020386",
   "date": "2022-01-23 00:27",
   "score": 60,
   "status": "源码或文档可见",
   "mechanism": "把页面画到 Canvas 上",
   "note": "最近提交 2022-01，维护停滞",
   "breakdown": {
    "fit": 22,
    "col": 24,
    "run": 10,
    "mt": 4
   }
  },
  {
   "rank": 18,
   "full": "markmap/markmap",
   "name": "markmap",
   "owner": "markmap",
   "url": "https://github.com/markmap/markmap",
   "stars": 13378,
   "license": "MIT",
   "sha": "f5c2f16",
   "date": "2026-12-01 18:57",
   "score": 58,
   "status": "源码或文档可见",
   "mechanism": "Markdown 转思维导图",
   "note": "思维导图页型可作为后续版式参考",
   "breakdown": {
    "fit": 16,
    "col": 22,
    "run": 10,
    "mt": 10
   }
  },
  {
   "rank": 19,
   "full": "thx/resvg-js",
   "name": "resvg-js",
   "owner": "thx",
   "url": "https://github.com/thx/resvg-js",
   "stars": 2022,
   "license": "MPL-2.0",
   "sha": "9de8ddd",
   "date": "2026-03-26 23:07",
   "score": 57,
   "status": "源码或文档可见",
   "mechanism": "SVG 转 PNG（Rust 内核）",
   "note": "配合 satori 做服务端出图；仓库已转到 thx/resvg-js",
   "breakdown": {
    "fit": 12,
    "col": 22,
    "run": 14,
    "mt": 9
   }
  },
  {
   "rank": 20,
   "full": "tsayen/dom-to-image",
   "name": "dom-to-image",
   "owner": "tsayen",
   "url": "https://github.com/tsayen/dom-to-image",
   "stars": 10756,
   "license": "MIT",
   "sha": "fae625b",
   "date": "2017-06-10 21:24",
   "score": 51,
   "status": "源码或文档可见",
   "mechanism": "DOM 转图片",
   "note": "最近提交 2017-06，已由 html-to-image 接续",
   "breakdown": {
    "fit": 18,
    "col": 22,
    "run": 8,
    "mt": 3
   }
  }
 ],
 "top3": [
  {
   "full": "geekfoxcharlie/XHS-TextCard",
   "url": "https://github.com/geekfoxcharlie/XHS-TextCard",
   "status": "实测通过",
   "detail": "导出 xhs-cards-1797475289224.zip，内含 2 张 1242×1656 PNG（3:4）；页面脚本报错 1 条，不影响导出",
   "command": "git clone --depth 1 https://github.com/geekfoxcharlie/XHS-TextCard.git && cd XHS-TextCard && python3 -m http.server 8731  # 打开 http://127.0.0.1:8731/editor.html"
  },
  {
   "full": "bubkoo/html-to-image",
   "url": "https://github.com/bubkoo/html-to-image",
   "status": "实测通过",
   "detail": "93 ms 导出 1080×1440 PNG（163461 字节）",
   "command": "npm i html-to-image  # htmlToImage.toPng(node, { width: 1080, height: 1440, pixelRatio: 1 })"
  },
  {
   "full": "fxyadela/write-then-publish",
   "url": "https://github.com/fxyadela/write-then-publish",
   "status": "实测受限",
   "detail": "页面能打开；编辑框在新建稿件前隐藏且只读，脚本没走通导出",
   "command": "git clone --depth 1 https://github.com/fxyadela/write-then-publish.git && cd write-then-publish && python3 server.py  # 先新建稿件，再粘贴正文"
  }
 ],
 "port": [
  {
   "title": "溢出检测 → 自动缩字号 → 标红退回",
   "from": "XHS-TextCard 的智能分页 + blcaptain 的版式常量化",
   "to": "已实现：card-core.js 的 fit 与卡面提示",
   "evidence": "t1 边界输入：超长标题、12 条清单、4 列对比均给出提示"
  },
  {
   "title": "ZIP 附原稿，能导回继续改",
   "from": "write-then-publish 的原稿备份机制",
   "to": "已实现：00-原稿.txt + 导入原稿按钮",
   "evidence": "t1：导入修改后的原稿恢复 5 张并保留改动"
  },
  {
   "title": "固定输出尺寸，不依赖屏幕缩放",
   "from": "html-to-image 的 width / height / pixelRatio 参数",
   "to": "已实现：直接绘制 1080×1440 画布",
   "evidence": "t1：PNG 与 ZIP 内 5 张全部 1080×1440"
  }
 ],
 "excluded": [
  {
   "name": "polotno-project/polotno-studio",
   "reason": "connector 返回无访问权限；公开 API 当时已限流（rate limit exceeded），未核验，不计入"
  },
  {
   "name": "polotno-project/polotno-studio",
   "reason": "当时公开 API 限流，commit 与许可未核验，按规则不计入"
  },
  {
   "name": "CzzzzzzJ/mdldm-maitian",
   "reason": "多平台自动发布中控，和「不替你发布」的底线冲突"
  },
  {
   "name": "flyanx/xiaohongshu-card",
   "reason": "把公众号文章转成卡片组，容易变成搬运原文；star 少，维护样本不足"
  },
  {
   "name": "andycr0w/tool_xiaohongshu-card-generator 等 3 个仓库",
   "reason": "star 0–3，维护和使用样本太少"
  }
 ],
 "refs": [
  {
   "cat": "设计系统",
   "full": "shadcn-ui/ui",
   "url": "https://github.com/shadcn-ui/ui",
   "stars": 130869,
   "forks": 11099,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-16",
   "desc": "Composable, accessible components with thoughtful defaults. Build your own component library with code you can customize, extend, and make your own.",
   "archived": false,
   "use": "克制的中性默认值与可复制的源码；本站按钮、分段控件和卡片状态按同样方式自建，不引入运行时依赖。",
   "id": "shadcn-ui--ui",
   "rank": 1
  },
  {
   "cat": "设计系统",
   "full": "ant-design/ant-design",
   "url": "https://github.com/ant-design/ant-design",
   "stars": 100626,
   "forks": 54597,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "An enterprise-class UI design language and React UI library",
   "archived": false,
   "use": "复杂后台的信息层级；用来检查密度上限，避免把落地页做成后台表格。",
   "id": "ant-design--ant-design",
   "rank": 2
  },
  {
   "cat": "设计系统",
   "full": "mui/material-ui",
   "url": "https://github.com/mui/material-ui",
   "stars": 99500,
   "forks": 32433,
   "license": "MIT",
   "lang": "JavaScript",
   "pushed": "2026-12-17",
   "desc": "Material UI: Comprehensive React component library that implements Google's Material Design. Free forever.",
   "archived": false,
   "use": "成熟完整的组件 API 与主题令牌；用来对照「默认、悬停、聚焦、禁用」状态是否齐全。",
   "id": "mui--material-ui",
   "rank": 3
  },
  {
   "cat": "设计系统",
   "full": "tailwindlabs/tailwindcss",
   "url": "https://github.com/tailwindlabs/tailwindcss",
   "stars": 99214,
   "forks": 5817,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-09",
   "desc": "A utility-first CSS framework for rapid UI development.",
   "archived": false,
   "use": "实用类与设计令牌；本站用原生 CSS 变量复现同一套约束，零构建、零外部依赖。",
   "id": "tailwindlabs--tailwindcss",
   "rank": 4
  },
  {
   "cat": "设计系统",
   "full": "chakra-ui/chakra-ui",
   "url": "https://github.com/chakra-ui/chakra-ui",
   "stars": 40806,
   "forks": 3656,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Chakra UI is a component system for building SaaS products with speed ⚡️",
   "archived": false,
   "use": "主题 token 与变体写法；把颜色、圆角、阴影集中管理。",
   "id": "chakra-ui--chakra-ui",
   "rank": 5
  },
  {
   "cat": "设计系统",
   "full": "mantinedev/mantine",
   "url": "https://github.com/mantinedev/mantine",
   "stars": 32123,
   "forks": 2481,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-15",
   "desc": "A fully featured React components library",
   "archived": false,
   "use": "组件状态与暗色主题细节；参考其系统化的暗色表面层级。",
   "id": "mantinedev--mantine",
   "rank": 6
  },
  {
   "cat": "设计系统",
   "full": "heroui-inc/heroui",
   "url": "https://github.com/heroui-inc/heroui",
   "stars": 31449,
   "forks": 2257,
   "license": "Apache-2.0",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "🚀 Beautiful, fast and modern React UI library. (Previously NextUI)",
   "archived": false,
   "use": "现代动效与组件打磨；只取克制的悬停 / 按压反馈，不取炫技动画。",
   "id": "heroui-inc--heroui",
   "rank": 7
  },
  {
   "cat": "设计系统",
   "full": "microsoft/fluentui",
   "url": "https://github.com/microsoft/fluentui",
   "stars": 20474,
   "forks": 2984,
   "license": "NOASSERTION",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Fluent UI web represents a collection of utilities, React components, and web components for building web applications.",
   "archived": false,
   "use": "无障碍与键盘交互规范；弹层与菜单焦点管理参考。",
   "id": "microsoft--fluentui",
   "rank": 8
  },
  {
   "cat": "设计系统",
   "full": "adobe/react-spectrum",
   "url": "https://github.com/adobe/react-spectrum",
   "stars": 16144,
   "forks": 1696,
   "license": "Apache-2.0",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "A collection of libraries and tools that help you build adaptive, accessible, and robust user experiences.",
   "archived": false,
   "use": "自适应布局与可访问性优先；移动端断点重排而非整体缩小。",
   "id": "adobe--react-spectrum",
   "rank": 9
  },
  {
   "cat": "设计系统",
   "full": "primer/css",
   "url": "https://github.com/primer/css",
   "stars": 13065,
   "forks": 1289,
   "license": "MIT",
   "lang": "SCSS",
   "pushed": "2026-12-17",
   "desc": "Primer is GitHub's design system. This is the CSS implementation",
   "archived": false,
   "use": "GitHub 自己的设计系统；表单密度、边框对比和焦点态的处理参考。",
   "id": "primer--css",
   "rank": 10
  },
  {
   "cat": "设计系统",
   "full": "DouyinFE/semi-design",
   "url": "https://github.com/DouyinFE/semi-design",
   "stars": 10849,
   "forks": 889,
   "license": "NOASSERTION",
   "lang": "TypeScript",
   "pushed": "2026-11-24",
   "desc": "🚀A modern, comprehensive, flexible design system and React UI library, AI-friendly built-in.🎨Provide 3000+ Design Tokens, easy to build your design system. Make Semi Design to Any Design.🧑🏻‍💻 Design to Code in one click",
   "archived": false,
   "use": "中文界面字号、行高与组件密度；中文排版可读性参考。",
   "id": "DouyinFE--semi-design",
   "rank": 11
  },
  {
   "cat": "设计系统",
   "full": "carbon-design-system/carbon",
   "url": "https://github.com/carbon-design-system/carbon",
   "stars": 9704,
   "forks": 2337,
   "license": "Apache-2.0",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "A design system built by IBM",
   "archived": false,
   "use": "间距与网格的令牌化；便当格统一 8px 节奏与 16 / 24px 圆角。",
   "id": "carbon-design-system--carbon",
   "rank": 12
  },
  {
   "cat": "设计系统",
   "full": "arco-design/arco-design",
   "url": "https://github.com/arco-design/arco-design",
   "stars": 5787,
   "forks": 724,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-16",
   "desc": "A comprehensive React UI components library based on Arco Design",
   "archived": false,
   "use": "清晰的状态色与反馈文案；导出成功 / 失败提示的写法参考。",
   "id": "arco-design--arco-design",
   "rank": 13
  },
  {
   "cat": "设计系统",
   "full": "argyleink/open-props",
   "url": "https://github.com/argyleink/open-props",
   "stars": 5626,
   "forks": 223,
   "license": "MIT",
   "lang": "HTML",
   "pushed": "2026-10-11",
   "desc": "CSS custom properties to help accelerate adaptive and consistent design.",
   "archived": false,
   "use": "用 CSS 变量表达比例、阴影、缓动；本站 --space / --radius / --ease 令牌的思路来源。",
   "id": "argyleink--open-props",
   "rank": 14
  },
  {
   "cat": "组件与无障碍",
   "full": "twbs/bootstrap",
   "url": "https://github.com/twbs/bootstrap",
   "stars": 175211,
   "forks": 78690,
   "license": "MIT",
   "lang": "JavaScript",
   "pushed": "2026-12-17",
   "desc": "The most popular HTML, CSS, and JavaScript framework for developing responsive, mobile first projects on the web.",
   "archived": false,
   "use": "成熟栅格与间距体系；对照响应式断点，本站改为内容驱动断点。",
   "id": "twbs--bootstrap",
   "rank": 1
  },
  {
   "cat": "组件与无障碍",
   "full": "ionic-team/ionic-framework",
   "url": "https://github.com/ionic-team/ionic-framework",
   "stars": 52818,
   "forks": 13294,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-16",
   "desc": "A powerful cross-platform UI toolkit for building native-quality iOS, Android, and Progressive Web Apps with HTML, CSS, and JavaScript.",
   "archived": false,
   "use": "移动端触控目标与手势；按钮最小 44px 触控高度参考。",
   "id": "ionic-team--ionic-framework",
   "rank": 2
  },
  {
   "cat": "组件与无障碍",
   "full": "saadeghi/daisyui",
   "url": "https://github.com/saadeghi/daisyui",
   "stars": 43212,
   "forks": 1752,
   "license": "MIT",
   "lang": "JavaScript",
   "pushed": "2026-12-10",
   "desc": "🌼 🌼 🌼 🌼 🌼  The most popular, free and open-source Tailwind CSS component library",
   "archived": false,
   "use": "语义化 class 与主题切换；只参考命名清晰度，没有使用其样式。",
   "id": "saadeghi--daisyui",
   "rank": 3
  },
  {
   "cat": "组件与无障碍",
   "full": "vuetifyjs/vuetify",
   "url": "https://github.com/vuetifyjs/vuetify",
   "stars": 41058,
   "forks": 7114,
   "license": "NOASSERTION",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "🐉 Vue Component Framework",
   "archived": false,
   "use": "完整组件状态矩阵；用来检查禁用、加载、错误等状态是否遗漏。",
   "id": "vuetifyjs--vuetify",
   "rank": 4
  },
  {
   "cat": "组件与无障碍",
   "full": "tailwindlabs/headlessui",
   "url": "https://github.com/tailwindlabs/headlessui",
   "stars": 28864,
   "forks": 1225,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-04-13",
   "desc": "Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.",
   "archived": false,
   "use": "Transition 状态机与关闭动画；Esc、点遮罩关闭的完整路径参考。",
   "id": "tailwindlabs--headlessui",
   "rank": 5
  },
  {
   "cat": "组件与无障碍",
   "full": "element-plus/element-plus",
   "url": "https://github.com/element-plus/element-plus",
   "stars": 27903,
   "forks": 19736,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-15",
   "desc": "🎉 A Vue.js 3 UI Library made by Element team",
   "archived": false,
   "use": "中文生态的表单与提示规范；导入原稿、错误提示的文案语气参考。",
   "id": "element-plus--element-plus",
   "rank": 6
  },
  {
   "cat": "组件与无障碍",
   "full": "radix-ui/primitives",
   "url": "https://github.com/radix-ui/primitives",
   "stars": 19828,
   "forks": 1381,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Radix Primitives is an open-source UI component library for building high-quality, accessible design systems and web apps. Maintained by @workos.",
   "archived": false,
   "use": "data-state 驱动 enter / exit 动效与完整键盘、读屏语义；Lightbox、Tabs 状态按此实现。",
   "id": "radix-ui--primitives",
   "rank": 7
  },
  {
   "cat": "组件与无障碍",
   "full": "picocss/pico",
   "url": "https://github.com/picocss/pico",
   "stars": 16788,
   "forks": 517,
   "license": "MIT",
   "lang": "CSS",
   "pushed": "2026-10-04",
   "desc": "Minimal CSS Framework for semantic HTML",
   "archived": true,
   "use": "少即是多的默认排版；正文最大行宽与表单原生语义参考。",
   "id": "picocss--pico",
   "rank": 8
  },
  {
   "cat": "组件与无障碍",
   "full": "mui/base-ui",
   "url": "https://github.com/mui/base-ui",
   "stars": 11666,
   "forks": 675,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Unstyled UI components for building accessible web apps and design systems. From the creators of Radix, Floating UI, and Material UI.",
   "archived": false,
   "use": "无样式可访问原语；弹层从触发器展开，transform-origin 对齐触发点。",
   "id": "mui--base-ui",
   "rank": 9
  },
  {
   "cat": "组件与无障碍",
   "full": "ariakit/ariakit",
   "url": "https://github.com/ariakit/ariakit",
   "stars": 8687,
   "forks": 432,
   "license": "NOASSERTION",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Toolkit with accessible components, styles, and examples for your next web app",
   "archived": false,
   "use": "可组合的无障碍组件；焦点回流与 ARIA 角色校验参考。",
   "id": "ariakit--ariakit",
   "rank": 10
  },
  {
   "cat": "组件与无障碍",
   "full": "uswds/uswds",
   "url": "https://github.com/uswds/uswds",
   "stars": 7262,
   "forks": 1129,
   "license": "NOASSERTION",
   "lang": "JavaScript",
   "pushed": "2026-12-15",
   "desc": "The U.S. Web Design System helps the federal government build fast, accessible, mobile-friendly websites.",
   "archived": false,
   "use": "公共服务级的对比度与可读性；WCAG AA 颜色对比核验参考。",
   "id": "uswds--uswds",
   "rank": 11
  },
  {
   "cat": "组件与无障碍",
   "full": "chakra-ui/ark",
   "url": "https://github.com/chakra-ui/ark",
   "stars": 5517,
   "forks": 232,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Unstyled, accessible UI components for your design System. Works in React, Vue, Solid, and Svelte.",
   "archived": false,
   "use": "跨框架无样式组件；状态属性命名与可访问性测试思路。",
   "id": "chakra-ui--ark",
   "rank": 12
  },
  {
   "cat": "动效与交互",
   "full": "animate-css/animate.css",
   "url": "https://github.com/animate-css/animate.css",
   "stars": 83139,
   "forks": 15901,
   "license": "NOASSERTION",
   "lang": "CSS",
   "pushed": "2024-07-29",
   "desc": "🍿 A cross-browser library of CSS animations. As easy to use as an easy thing.",
   "archived": false,
   "use": "入场动画清单；作为反例提醒：避免整页飞入与夸张弹跳。",
   "id": "animate-css--animate.css",
   "rank": 1
  },
  {
   "cat": "动效与交互",
   "full": "juliangarnier/anime",
   "url": "https://github.com/juliangarnier/anime",
   "stars": 76016,
   "forks": 5190,
   "license": "MIT",
   "lang": "JavaScript",
   "pushed": "2026-12-16",
   "desc": "JavaScript animation engine",
   "archived": false,
   "use": "轻量动画引擎与 stagger；本站改用 CSS transition + IntersectionObserver。",
   "id": "juliangarnier--anime",
   "rank": 2
  },
  {
   "cat": "动效与交互",
   "full": "emilkowalski/skills",
   "url": "https://github.com/emilkowalski/skills",
   "stars": 66264,
   "forks": 4023,
   "license": "MIT",
   "lang": "Markdown",
   "pushed": "2026-12-17",
   "desc": "Skills for Designers and Engineers.",
   "archived": false,
   "use": "直接采用其动效纪律：只动 transform / opacity、UI 动效 <300ms、入场 ease-out、不用 scale(0)、尊重 reduced-motion、hover 仅限精确指针。",
   "id": "emilkowalski--skills",
   "rank": 3
  },
  {
   "cat": "动效与交互",
   "full": "DavidHDev/react-bits",
   "url": "https://github.com/DavidHDev/react-bits",
   "stars": 54433,
   "forks": 2785,
   "license": "NOASSERTION",
   "lang": "JavaScript",
   "pushed": "2026-12-17",
   "desc": "The largest open-source library of animated, interactive, and customizable React & Next.js components for building standout web products and experiences. Built for humans and AI agents.",
   "archived": false,
   "use": "组件动效创意库；提醒动效必须服务层级，而不是装饰。",
   "id": "DavidHDev--react-bits",
   "rank": 4
  },
  {
   "cat": "动效与交互",
   "full": "motiondivision/motion",
   "url": "https://github.com/motiondivision/motion",
   "stars": 36837,
   "forks": 1758,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-15",
   "desc": "A modern animation library for React and JavaScript",
   "archived": false,
   "use": "弹簧与布局动画；本站只用于卡片悬停、弹层进入，不用于高频操作。",
   "id": "motiondivision--motion",
   "rank": 5
  },
  {
   "cat": "动效与交互",
   "full": "airbnb/lottie-web",
   "url": "https://github.com/airbnb/lottie-web",
   "stars": 33108,
   "forks": 3047,
   "license": "MIT",
   "lang": "JavaScript",
   "pushed": "2025-09-01",
   "desc": "Render After Effects animations natively on Web, Android and iOS, and React Native. http://airbnb.io/lottie/",
   "archived": false,
   "use": "复杂矢量动效；本站不引入 Lottie，避免装饰性动画拖慢首屏。",
   "id": "airbnb--lottie-web",
   "rank": 6
  },
  {
   "cat": "动效与交互",
   "full": "greensock/GSAP",
   "url": "https://github.com/greensock/GSAP",
   "stars": 32439,
   "forks": 2611,
   "license": "NOASSERTION",
   "lang": "JavaScript",
   "pushed": "2026-11-04",
   "desc": "GSAP (GreenSock Animation Platform): high-performance JavaScript animation for anything JavaScript can touch. 100% free, including every plugin.",
   "archived": false,
   "use": "时间线与缓动控制；用于理解 stagger，站点不加载该库。",
   "id": "greensock--GSAP",
   "rank": 7
  },
  {
   "cat": "动效与交互",
   "full": "michalsnik/aos",
   "url": "https://github.com/michalsnik/aos",
   "stars": 28043,
   "forks": 2621,
   "license": "MIT",
   "lang": "JavaScript",
   "pushed": "2024-03-26",
   "desc": "Animate on scroll library",
   "archived": false,
   "use": "滚动显现；本站用 IntersectionObserver 实现，只做一次、位移 24px 以内。",
   "id": "michalsnik--aos",
   "rank": 8
  },
  {
   "cat": "动效与交互",
   "full": "magicuidesign/magicui",
   "url": "https://github.com/magicuidesign/magicui",
   "stars": 24278,
   "forks": 1371,
   "license": "MIT",
   "lang": "MDX",
   "pushed": "2026-12-15",
   "desc": "UI Library for Design Engineers. Animated components and effects you can copy and paste into your apps. Free. Open Source.",
   "archived": false,
   "use": "Bento Grid 与卡片视觉的现代做法；只借网格层级，不复制发光边框等模板化效果。",
   "id": "magicuidesign--magicui",
   "rank": 9
  },
  {
   "cat": "动效与交互",
   "full": "formkit/auto-animate",
   "url": "https://github.com/formkit/auto-animate",
   "stars": 14017,
   "forks": 278,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-11-24",
   "desc": "A zero-config, drop-in animation utility that adds smooth transitions to your web app. You can use it with React, Vue, or any other JavaScript application.",
   "archived": false,
   "use": "列表增删的自动过渡；卡片重排时只用 opacity / transform 的短过渡。",
   "id": "formkit--auto-animate",
   "rank": 10
  },
  {
   "cat": "动效与交互",
   "full": "ibelick/motion-primitives",
   "url": "https://github.com/ibelick/motion-primitives",
   "stars": 7222,
   "forks": 333,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-09-28",
   "desc": "UI kit to make beautiful, animated interfaces, faster. Customizable. Open Source.",
   "archived": false,
   "use": "克制的微交互原语；按钮按压、文字切换的时长参考。",
   "id": "ibelick--motion-primitives",
   "rank": 11
  },
  {
   "cat": "动效与交互",
   "full": "rive-app/rive-wasm",
   "url": "https://github.com/rive-app/rive-wasm",
   "stars": 1071,
   "forks": 104,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Web runtime (JS/WASM) for Rive, the agent-native 2D and 3D engine for games, apps, and interactive UI.",
   "archived": false,
   "use": "交互式状态动画；用于评估动效成本，当前不纳入。",
   "id": "rive-app--rive-wasm",
   "rank": 12
  },
  {
   "cat": "卡片与出图",
   "full": "VoltAgent/awesome-design-md",
   "url": "https://github.com/VoltAgent/awesome-design-md",
   "stars": 141859,
   "forks": 15337,
   "license": "MIT",
   "lang": "—",
   "pushed": "2026-12-11",
   "desc": "A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let coding agents generate a matching UI.",
   "archived": false,
   "use": "把品牌设计系统写成 DESIGN.md；本站据此把令牌、组件状态、动效纪律写成可检查文档。",
   "id": "VoltAgent--awesome-design-md",
   "rank": 1
  },
  {
   "cat": "卡片与出图",
   "full": "excalidraw/excalidraw",
   "url": "https://github.com/excalidraw/excalidraw",
   "stars": 137582,
   "forks": 16650,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Virtual whiteboard for sketching hand-drawn like diagrams",
   "archived": false,
   "use": "手绘白板与自由编辑；说明自由画布不适合批量套版，第一版不做拖拽编辑器。",
   "id": "excalidraw--excalidraw",
   "rank": 2
  },
  {
   "cat": "卡片与出图",
   "full": "Leonxlnx/taste-skill",
   "url": "https://github.com/Leonxlnx/taste-skill",
   "stars": 130237,
   "forks": 8830,
   "license": "MIT",
   "lang": "JavaScript",
   "pushed": "2026-12-17",
   "desc": "Agent skills that give coding agents taste: art direction, reference images and a browser check instead of generic AI pages",
   "archived": false,
   "use": "用参考图与浏览器检查训练审美；本站用真实截图、axe 与移动端检查替代主观「好看」。",
   "id": "Leonxlnx--taste-skill",
   "rank": 3
  },
  {
   "cat": "卡片与出图",
   "full": "mermaid-js/mermaid",
   "url": "https://github.com/mermaid-js/mermaid",
   "stars": 91553,
   "forks": 9629,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Generation of diagrams like flowcharts or sequence diagrams from text in a similar manner as markdown",
   "archived": false,
   "use": "用文本语法描述图表；本站 #流程图 文本格式的灵感来源，但只做线性流程。",
   "id": "mermaid-js--mermaid",
   "rank": 4
  },
  {
   "cat": "卡片与出图",
   "full": "alchaincyf/huashu-design",
   "url": "https://github.com/alchaincyf/huashu-design",
   "stars": 32455,
   "forks": 3371,
   "license": "MIT",
   "lang": "HTML",
   "pushed": "2026-12-10",
   "desc": "Huashu Design 3.4 · 在 agent 里打一句话，拿回能交付的设计：网页 / App 原型 / App Store 宣传图 / 小红书图文 / 可编辑 PPTX / 动画 / 信息图 · 六个候选挑三个方向 · 92 种带样张的风格库 · 该是图的地方放真图 · HTML-native design skill for Claude Code, Codex, Cursor & any agent",
   "archived": false,
   "use": "中文设计智能工作流；提醒先明确交付物与可读性，再谈风格。",
   "id": "alchaincyf--huashu-design",
   "rank": 5
  },
  {
   "cat": "卡片与出图",
   "full": "vercel/satori",
   "url": "https://github.com/vercel/satori",
   "stars": 14301,
   "forks": 425,
   "license": "MPL-2.0",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "Enlightened library to convert HTML and CSS to SVG",
   "archived": false,
   "use": "HTML/CSS → SVG → PNG 的确定性出图；本站坚持 Canvas 直接绘制 1080×1440，避免 DOM 截图分辨率漂移。",
   "id": "vercel--satori",
   "rank": 6
  },
  {
   "cat": "卡片与出图",
   "full": "op7418/guizang-social-card-skill",
   "url": "https://github.com/op7418/guizang-social-card-skill",
   "stars": 8547,
   "forks": 633,
   "license": "AGPL-3.0",
   "lang": "HTML",
   "pushed": "2026-10-30",
   "desc": "🪧 Claude Code / Codex skill — generate Xiaohongshu carousels & WeChat 21:9+1:1 cover pairs. Editorial × Swiss visual systems, 28 layouts, 10 themes, single-file HTML → PNG. 小红书图文 + 公众号封面对",
   "archived": false,
   "use": "小红书图文与封面版式；参考 3:4 阅读节奏与标题层级，不复制任何模板外观。",
   "id": "op7418--guizang-social-card-skill",
   "rank": 7
  },
  {
   "cat": "卡片与出图",
   "full": "bubkoo/html-to-image",
   "url": "https://github.com/bubkoo/html-to-image",
   "stars": 7281,
   "forks": 676,
   "license": "MIT",
   "lang": "TypeScript",
   "pushed": "2026-12-17",
   "desc": "✂️ Generates an image from a DOM node using HTML5 canvas and SVG.",
   "archived": false,
   "use": "DOM 节点导出指定尺寸 PNG；曾用于同类卡片实测，本站未采用，避免屏幕缩放影响。",
   "id": "bubkoo--html-to-image",
   "rank": 8
  },
  {
   "cat": "卡片与出图",
   "full": "gcui-art/markdown-to-image",
   "url": "https://github.com/gcui-art/markdown-to-image",
   "stars": 2001,
   "forks": 193,
   "license": "Apache-2.0",
   "lang": "TypeScript",
   "pushed": "2025-03-05",
   "desc": "This React component is used to render Markdown into a beautiful poster image, with support for copying as an image. Md to Poster/Image/Quote/Card/Instagram/Twitter/Facebook...",
   "archived": false,
   "use": "主题变量 + 复制为图片；说明模板要可换肤，本站当前先固定一套便当格配色。",
   "id": "gcui-art--markdown-to-image",
   "rank": 9
  },
  {
   "cat": "卡片与出图",
   "full": "pangxiaobin/MarkCardStudio",
   "url": "https://github.com/pangxiaobin/MarkCardStudio",
   "stars": 324,
   "forks": 13,
   "license": "GPL-3.0",
   "lang": "Vue",
   "pushed": "2026-08-30",
   "desc": "MarkCard Studio 是一款本地优先的 Markdown 社交媒体卡片排版与导出工具。将 Markdown 一键生成精致卡片与 PDF，支持智能分页、小红书/抖音/微博等平台尺寸、16 款内置主题、KaTeX 公式与 Mermaid 图表。Turn Markdown into polished social cards! (Vue 3 + Tauri 2)",
   "archived": false,
   "use": "多规则分页与本地优先；对照其按标题 / 字数分页，本站改为按模板条目上限与自动缩字号。",
   "id": "pangxiaobin--MarkCardStudio",
   "rank": 10
  },
  {
   "cat": "卡片与出图",
   "full": "joeseesun/qiaomu-info-card-designer",
   "url": "https://github.com/joeseesun/qiaomu-info-card-designer",
   "stars": 279,
   "forks": 22,
   "license": "MIT",
   "lang": "Python",
   "pushed": "2026-10-13",
   "desc": "将任意文本/信息转化为杂志质感 HTML 信息卡片，并自动截图保存为图片。 适合分享到 X (Twitter)、微信、小红书等平台。 触发词：\"生成信息卡\"、\"做张信息卡\"、\"把这段内容做成卡片\"、\"信息卡片\"、\"make info card\"、\"generate card\"。 卡片特点：大字号、强",
   "archived": false,
   "use": "文本 → 信息卡 → 自动截图；AI 生成版式不稳定，本站把版式规则写死在代码里。",
   "id": "joeseesun--qiaomu-info-card-designer",
   "rank": 11
  },
  {
   "cat": "卡片与出图",
   "full": "geekfoxcharlie/XHS-TextCard",
   "url": "https://github.com/geekfoxcharlie/XHS-TextCard",
   "stars": 113,
   "forks": 22,
   "license": "MIT",
   "lang": "JavaScript",
   "pushed": "2026-08-11",
   "desc": "小红书智能文字卡片工具",
   "archived": false,
   "use": "最直接的同题项目；借鉴 Markdown 分页与整套导出，本站独立实现 Canvas 排版与溢出检测。",
   "id": "geekfoxcharlie--XHS-TextCard",
   "rank": 12
  }
 ],
 "globals": [
  {
   "name": "Apple Slides",
   "url": "https://appleslides.com/",
   "tag": "视觉画廊 · 核心参考",
   "accent": "gallery",
   "use": "暗色背景、左侧年代导航、顶部图标分段、缩略图便当格。本站的 Hero 画廊与模板选择器直接参考了这种「让作品自己说话」的结构，不使用任何 Apple 标识或素材。"
  },
  {
   "name": "Apple Human Interface Guidelines",
   "url": "https://developer.apple.com/design/human-interface-guidelines/",
   "tag": "设计原则",
   "accent": "ink",
   "use": "清晰、克制、层次：内容优先，控件退后；用字号、留白和对比建立层级，动效只帮助理解状态变化。"
  },
  {
   "name": "Linear",
   "url": "https://linear.app/",
   "tag": "暗色界面 · 排版",
   "accent": "dark",
   "use": "精密暗色表面、克制的分割线与紧凑元信息。本站导航的玻璃质感、Hero 网格底纹与等宽数据标注参考了这种密度。"
  },
  {
   "name": "Vercel",
   "url": "https://vercel.com/",
   "tag": "黑白对比",
   "accent": "mono",
   "use": "黑 / 白高对比、清晰的产品边界、等宽字体承担技术元信息。本站把彩色收敛到卡片本身和少量珊瑚红强调。"
  },
  {
   "name": "Framer",
   "url": "https://www.framer.com/",
   "tag": "动效叙事",
   "accent": "motion",
   "use": "动效服务叙事；本站只取「进入一次、轻微位移、可中断」的用法，不做持续漂浮、发光边框或整页飞入。"
  },
  {
   "name": "Raycast",
   "url": "https://www.raycast.com/",
   "tag": "玻璃表面",
   "accent": "glow",
   "use": "暗色半透明表面与聚焦态；用于导航滚动后的毛玻璃状态和 Lightbox 背景遮罩。"
  },
  {
   "name": "Stripe",
   "url": "https://stripe.com/",
   "tag": "信息密集 · 可扫读",
   "accent": "stripe",
   "use": "复杂信息也能扫读：一个区块只讲一个结论，用大数字和短标签承接细节。研究档案页据此把长表格改成数据卡片和图。"
  },
  {
   "name": "Bento.me",
   "url": "https://bento.me/",
   "tag": "便当格布局",
   "accent": "bento",
   "use": "一格一件事、尺寸即优先级。本站的功能区与研究概览按 12 列便当格排布，主次由占位而不是装饰决定。"
  },
  {
   "name": "Figma",
   "url": "https://www.figma.com/",
   "tag": "工作台结构",
   "accent": "figma",
   "use": "左输入、右画布、选中态明确。生成器与首页快速试排都采用这一工作台心智，减少学习成本。"
  }
 ],
 "report": {
  "verdict": "值得做一次 7 天验证，但不卖生成器本身。生成器免费公开，用来展示和获客；付费卖成套 Figma 版、规范、垂直示例和授权（推断）。",
  "rewrite": "做一套「便当格」风格的知识卡片视觉系统，先给 HMI / 交互设计方向的干货博主用：输入文字，自动排成 1080×1440 的流程图、对比表、清单、步骤卡，可批量导出整套 PNG。网页生成器免费公开，用来展示和获客；付费卖的是成套 Figma 源文件、配色字体规范、季度新版式和商用授权。7 天内只做 1 套样板和上架草稿，由你本人决定是否发布。",
  "conclusion": "结论：值得做一次 7 天验证，但卖点放在成套视觉系统和 HMI 垂直示例上，网页生成器作为免费展示和获客工具，不单独卖。",
  "actions": [
   "今天：你在本站生成器里试 3 组自己的干货文字，看哪种模板最顺手",
   "第 2 天起：按 ④ 做 Figma 成套版，我可以帮你写规范页和上架草稿",
   "发布与否由你决定；发布后只记录收藏和咨询，第 7 天对照成功线 / 止损线做决定",
   "无论结果如何，生成器都放进作品集，讲规则排版和异常处理"
  ],
  "expert": [
   {
    "q": "谁会在什么时刻掏钱？",
    "a": "知识博主在「这周要更 3–5 篇，但每篇做图要 1 小时」的时候；或者刚起号、想让主页看起来像一个整体的时候。触发点是时间和统一感，不是好看本身（推断）。"
   },
   {
    "q": "为什么不用 Canva 或免费开源工具？",
    "a": "免费替代很多：本次核验的 XHS-TextCard（MIT，纯前端）就能把 Markdown 排成 3:4 卡片组并打包下载。能收钱的只剩两样：一套已经配好、能直接换字的成套视觉系统，以及垂直领域的示例内容（推断）。"
   },
   {
    "q": "一套模板做到什么程度才能卖？",
    "a": "至少覆盖一篇干货笔记要用的全部页型：封面、流程、对比、清单、步骤、数据、总结；换字后不跑版；有配色和字体说明；字体图标都能商用。本站生成器已覆盖其中 4 种，封面、数据、总结留到成套版。"
   },
   {
    "q": "7 天里看哪个数决定继续？",
    "a": "只看两个：展示笔记的收藏数，和主动来问「怎么买 / 有没有某某版式」的人数。点赞和浏览不算。具体阈值见 ④，都是建议值。"
   }
  ],
  "related": [
   {
    "name": "04 Figma + AI 工作流手册",
    "relation": "教方法",
    "how": "本方向卖成品模板；手册里的批量替换方法可以写进本方向的使用说明"
   },
   {
    "name": "11 交互数据汇报页模板",
    "relation": "16:9 网页汇报",
    "how": "本方向是 3:4 静态图片卡；数据卡片页型以后可以借 11 的图表配色"
   },
   {
    "name": "13 AI / B 端交互模式库",
    "relation": "内容来源",
    "how": "模式卡可以改写成对比卡、清单卡，作为示例内容"
   },
   {
    "name": "17 3D 场景图标包",
    "relation": "插图素材",
    "how": "卡片配图可选用 17 的自制资产；两边的授权条款要统一后再卖"
   },
   {
    "name": "19 Figma 交付整理插件",
    "relation": "工具链",
    "how": "成套版的 Figma 源文件交付前，可用 19 做图层命名和状态检查"
   },
   {
    "name": "21 面试刷题板",
    "relation": "内容来源",
    "how": "刷题板的 HMI 题目可以改写成清单卡、步骤卡"
   },
   {
    "name": "24、25（并行中）",
    "relation": "16:9 文档模板",
    "how": "只看了目录名（复盘汇报 deck、提案母版），推断为 16:9 文档，与 3:4 卡片不重叠"
   }
  ],
  "audience": [
   {
    "who": "职场干货博主",
    "freq": "每周 3–5 篇（推断）",
    "pain": "一篇笔记要 6–9 张图，流程、对比最费时间；风格每篇都不一样",
    "trigger": "起号前两周、准备批量出系列内容时",
    "pay": "中"
   },
   {
    "who": "学习 / 考试博主",
    "freq": "考试季日更（推断）",
    "pain": "清单、步骤、知识点对比多；手机上字太小看不清",
    "trigger": "考试季前、做系列课程笔记时",
    "pay": "中，价格敏感"
   },
   {
    "who": "设计 / AI 工具博主",
    "freq": "每周 2–4 篇（推断）",
    "pain": "对审美要求高，嫌通用模板土；需要放截图和步骤",
    "trigger": "开新系列、想要可识别的账号视觉时",
    "pay": "中到高"
   },
   {
    "who": "HMI / 交互求职者（你本人）",
    "freq": "按需",
    "pain": "作品集、面经整理要做成图；需要专业感",
    "trigger": "投简历前、做作品集补充材料时",
    "pay": "自用，兼作样板"
   }
  ],
  "mvpIn": [
   "网页生成器（本站已上线）：流程图、对比表、清单、步骤 4 种模板，1080×1440，PNG 单张或整套 ZIP，ZIP 附原稿可导回",
   "成套视觉系统（付费版，待做）：封面、流程、对比、清单、步骤、数据、总结 7 种页型的 Figma 源文件，文字图层可批量替换",
   "配色与字体规范 1 页：燕麦底、番茄红、抹茶绿、墨黑描边的色值，字号阶梯，最多几条内容（建议值）",
   "导出说明：Figma 导出 3:4 设置、网页生成器的文本格式",
   "示例内容：HMI / 交互设计干货 5 张，全部自写"
  ],
  "mvpOut": [
   "不做 AI 自动写文案：用户自己写内容，避免卖出去的东西替人编干货",
   "不做账号系统、云端存储、付款功能：网页工具纯本地，不收集任何数据",
   "不做自动发布、不接任何平台接口、不抓取小红书",
   "不仿照、不搬运别人的模板或爆款笔记版式",
   "第一版不做 Canva 版：先验证 Figma 用户买不买（推断 Figma 用户更接近你的人脉）"
  ],
  "pricing": [
   {
    "tier": "基础包",
    "price": "9.9 元（建议值）",
    "includes": "4 种版式 × 1 套配色的 Figma 源文件 + 使用说明",
    "license": "个人账号自用"
   },
   {
    "tier": "成套系统",
    "price": "39 元（建议值）",
    "includes": "7 种页型 × 3 套配色 + 字体规范 + 批量替换说明",
    "license": "个人账号自用；商用另购"
   },
   {
    "tier": "季度上新包",
    "price": "19.9 元 / 季（建议值）",
    "includes": "每季 8 个新版式，老用户优先",
    "license": "同成套系统"
   },
   {
    "tier": "商用授权加购",
    "price": "+30 元（建议值）",
    "includes": "允许用于客户项目、企业账号",
    "license": "不允许转售、二次打包成模板出售"
   }
  ],
  "afterSales": [
   "虚拟商品，发货 = 发 Figma 链接或文件；发出后不退款，链接打不开的 24 小时内补发（建议值）",
   "售后只管：文件打不开、版式跑版、字体缺失说明；不包改设计、不代做内容",
   "字体只用可商用的开源字体（例如思源黑体，授权以发售前核对的原文为准），不打包任何商业字体",
   "证据缺口：邻近品类（手抄报线稿）中位价 4.9 元，说明图文素材整体偏低价；知识博主是否愿意为成套系统付更多，目前没有成交样本"
  ],
  "plan": [
   {
    "day": "第 1 天",
    "do": "定 1 套配色和 4 种版式，用本站生成器出 5 张 HMI 示例卡",
    "out": "5 张卡导出无溢出警告"
   },
   {
    "day": "第 2 天",
    "do": "在 Figma 里还原成套版的前 4 种页型，文字图层可替换",
    "out": "换 3 组文字不跑版"
   },
   {
    "day": "第 3 天",
    "do": "做展示图：1 张总览 + 4 张单页 + 1 张使用前后对比",
    "out": "6 张展示图"
   },
   {
    "day": "第 4 天",
    "do": "写上架草稿：标题 3 条、描述、授权说明、售后边界",
    "out": "草稿交你本人确认，我不发"
   },
   {
    "day": "第 5 天",
    "do": "你本人决定是否发 1 篇展示笔记（用卡片本身讲一个 HMI 干货）",
    "out": "是否发布由你决定"
   },
   {
    "day": "第 6–7 天",
    "do": "只记录收藏数和主动咨询数，不刷量、不频繁操作账号",
    "out": "填进记录表"
   }
  ],
  "lines": [
   {
    "name": "成功线（建议值）",
    "rule": "7 天内展示笔记收藏 ≥ 50，或主动咨询 ≥ 5 人，其中至少 2 人问到价格"
   },
   {
    "name": "观察区（建议值）",
    "rule": "收藏 20–49，咨询 1–4：再换一个干货主题发第 2 篇，再看 7 天"
   },
   {
    "name": "止损线（建议值）",
    "rule": "收藏 < 20 且 0 咨询：停止做付费版，把生成器保留为作品集里的工具案例"
   }
  ],
  "titles": [
   "HMI 干货卡模板｜流程图 · 对比表 · 清单，换字就能发",
   "交互设计博主的便当格卡片系统：7 种页型，3:4 直接导出",
   "做干货笔记不再一张张排版｜知识卡片模板（Figma 源文件）"
  ],
  "showcase": [
   "第 1 张：总览，7 种页型拼成便当格",
   "第 2–5 张：流程、对比、清单、步骤各 1 张真实示例（HMI 内容）",
   "第 6 张：同一段文字换模板前后的对比",
   "第 7 张：授权范围和售后边界，写清不包改设计"
  ],
  "listingRisks": [
   "版式必须原创：参考 XHS-TextCard 等开源项目的机制，不抄任何人的模板外观",
   "字体、图标的商用授权逐个核对原文后再卖",
   "不搬运他人笔记内容或模板做示例",
   "不频繁打开、刷新、批量操作小红书，避免账号风控；所有发布由你本人操作",
   "价格、销量只写自己真实数据，不写「已售 N 件」之类没有来源的话"
  ],
  "salary": [
   {
    "band": "30–80w",
    "ai": "AI 是加速执行的工具：版式和规则自己定，AI 帮你写示例文案、出配色变体、写导出脚本",
    "loop": "每批卡片过一遍自动检查：尺寸 1080×1440、无溢出警告、无错别字",
    "check": "让另一个模型扮演挑剔的博主，专门找「看不清、像模板、信息太多」的卡",
    "goal": "做一套模板的小时数下降；导出零溢出"
   },
   {
    "band": "100–300w",
    "ai": "AI 是产品系统的一部分：把「好看」拆成可测试的约束（字号阶梯、留白、每卡条目上限），写进代码",
    "loop": "收藏 → 咨询 → 购买 → 退款原因，四段漏斗每周复盘",
    "check": "用最差的输入压测：超长标题、12 条清单、全英文长串；看系统是否老实报错而不是硬塞",
    "goal": "单套模板的复购率和季度上新续费"
   },
   {
    "band": "500w–千万",
    "ai": "AI 是渠道和格式的问题：模板变成一种开放文本格式，别人能写插件、AI 能直接输出",
    "loop": "按渠道和人群分批看留存，而不是看单篇爆不爆",
    "check": "假设 AI 生图把模板价格打到 0（Ant-Card 作者在 README 里就是这么判断的），还剩什么能卖",
    "goal": "品牌辨识度 × 格式被采用的范围"
   },
   {
    "band": "上亿",
    "ai": "AI 是生态里的一个参与者：把「知识卡片结构」做成像 Mermaid 语法那样的通用格式，各家模型和工具都输出它",
    "loop": "看第三方采用数、格式被引用次数",
    "check": "大平台直接内置同样功能时，你的格式和社区是否还在",
    "goal": "格式标准的占有率和由此带来的服务收入"
   }
  ],
  "principles": [
   {
    "q": "买家真正买的是什么？",
    "a": "省下的排版时间，加上账号看起来是一个整体。不是某一张图好看。"
   },
   {
    "q": "最小能卖的单位是什么？",
    "a": "一篇干货笔记要用的一整套页型，少一种就得自己补，补的那张就不统一了。"
   },
   {
    "q": "为什么别人不用免费的？",
    "a": "开源和免费工具已经能出卡片（XHS-TextCard 实测能导出整套 PNG）。付费理由只能是成套视觉、垂直示例和省心的授权说明（推断）。"
   },
   {
    "q": "成本结构是什么？",
    "a": "主要是你自己的时间：做一套约 2–3 天（推断）。网页工具静态托管，没有服务器费用，也不碰用户数据。"
   },
   {
    "q": "能不能越做越值钱？",
    "a": "能积累的是版式规则、示例内容和用户反馈，不是单张模板。规则写进生成器后，每次上新成本递减（推断）。"
   },
   {
    "q": "和 HMI 主线是什么关系？",
    "a": "示例内容全用 HMI 干货，卡片本身就是你懂座舱交互的证据；生成器能放进作品集讲「规则驱动排版、溢出检测」。"
   },
   {
    "q": "什么证据会推翻它？",
    "a": "7 天展示笔记收藏 < 20 且 0 咨询；或者成交后退款理由集中在「免费工具也能做」。"
   }
  ],
  "scale": [
   {
    "trigger": "用户多 100 倍",
    "problem": "网页是静态文件，托管成本几乎不变；真正的压力在售后答疑和授权纠纷。需要把常见问题写成自助说明。",
    "level": "低",
    "levelN": 1
   },
   {
    "trigger": "一次导出多 100 倍（500 张）",
    "problem": "现在每张 1080×1440 画布都留在内存里，5 张 ZIP 约 1 MB；500 张时内存和打包时间会成问题，需要分批生成、边画边写 ZIP（只分析，本轮不改代码）",
    "level": "中",
    "levelN": 2
   },
   {
    "trigger": "模板多 100 倍",
    "problem": "每种模板都是一个绘制函数；到几十种时要把颜色、字号、间距抽成设计令牌，否则改一处要改几十处",
    "level": "中",
    "levelN": 2
   },
   {
    "trigger": "内容领域多 100 倍",
    "problem": "示例内容只有 HMI；扩到其他领域需要别人供稿，示例质量和授权都要审核",
    "level": "中",
    "levelN": 2
   },
   {
    "trigger": "收入多 100 倍",
    "problem": "单一平台的小额虚拟商品撑不起；需要第二渠道（闲鱼、个人站、企业定制），也会碰到发票和商用授权管理",
    "level": "高",
    "levelN": 3
   },
   {
    "trigger": "仿冒多 100 倍",
    "problem": "便当格风格很容易被仿；可防的不是外观，而是持续上新和可导回的原稿格式",
    "level": "高",
    "levelN": 3
   },
   {
    "trigger": "AI 生图能力再提升",
    "problem": "模板的单价会继续被压（Ant-Card 作者已经因此停止投入）；生成器的价值转向「准确、可改、可批量、不出错字」",
    "level": "高",
    "levelN": 3
   }
  ],
  "risks": [
   {
    "no": 1,
    "name": "免费开源替代品已经能做",
    "level": "高",
    "levelN": 3,
    "basis": "XHS-TextCard 实测可导出整套卡片",
    "defense": "只卖成套系统和垂直内容；生成器免费",
    "hmi": "生成器做成作品集案例，不靠它赚钱也有用"
   },
   {
    "no": 2,
    "name": "AI 生图压低模板价值",
    "level": "高",
    "levelN": 3,
    "basis": "Ant-Card README 作者自述",
    "defense": "强调可改、可批量、文字准确",
    "hmi": "「AI 输出要可验证」正是座舱语音和 AI 助手的设计要点"
   },
   {
    "no": 3,
    "name": "没有成交样本",
    "level": "高",
    "levelN": 3,
    "basis": "只有邻近品类的榜单数据",
    "defense": "7 天只做最小验证，按止损线退出",
    "hmi": "失败也只花 7 天，不挤占求职准备"
   },
   {
    "no": 4,
    "name": "占用 HMI 求职时间",
    "level": "高",
    "levelN": 3,
    "basis": "你的主线是转 HMI",
    "defense": "每天上限 1.5 小时（建议值）",
    "hmi": "直接对照：超时就停，主线优先"
   },
   {
    "no": 5,
    "name": "字体商用授权",
    "level": "高",
    "levelN": 3,
    "basis": "商业字体不能打包",
    "defense": "只用开源可商用字体，发售前核对授权原文",
    "hmi": "作品集同样要注意字体授权"
   },
   {
    "no": 6,
    "name": "图标和插图授权",
    "level": "中",
    "levelN": 2,
    "basis": "17 的资产授权条款还是草稿",
    "defense": "先用纯几何图形；17 授权确认后再用",
    "hmi": "同上"
   },
   {
    "no": 7,
    "name": "模板被仿",
    "level": "中",
    "levelN": 2,
    "basis": "风格容易复制",
    "defense": "持续上新、原稿格式可导回",
    "hmi": "无"
   },
   {
    "no": 8,
    "name": "平台风控",
    "level": "中",
    "levelN": 2,
    "basis": "频繁操作会触发风控（任务书提示）",
    "defense": "不抓取、不刷量，所有发布你本人操作",
    "hmi": "保护个人账号，求职时也可能用到"
   },
   {
    "no": 9,
    "name": "示例内容出错",
    "level": "中",
    "levelN": 2,
    "basis": "干货卡写错会伤专业形象",
    "defense": "HMI 示例里不写没核对过的具体数值",
    "hmi": "错误内容会直接影响面试官对你的判断"
   },
   {
    "no": 10,
    "name": "中文字体在不同电脑显示不同",
    "level": "中",
    "levelN": 2,
    "basis": "Canvas 用系统字体",
    "defense": "说明里写清推荐字体；成套版用 Figma 内置字体",
    "hmi": "无"
   },
   {
    "no": 11,
    "name": "超长内容硬塞",
    "level": "中",
    "levelN": 2,
    "basis": "t1 边界测试",
    "defense": "已做溢出检测：缩字号、卡上标红、提示拆卡",
    "hmi": "可以写进作品集：异常态设计"
   },
   {
    "no": 12,
    "name": "移动端看不清",
    "level": "中",
    "levelN": 2,
    "basis": "3:4 卡片在手机上显示较小",
    "defense": "字号下限 24px（建议值）、每卡条目上限",
    "hmi": "和车机远距离可读性是同一类问题"
   },
   {
    "no": 13,
    "name": "售后纠纷",
    "level": "中",
    "levelN": 2,
    "basis": "虚拟商品退款",
    "defense": "上架前写清授权和售后边界",
    "hmi": "无"
   },
   {
    "no": 14,
    "name": "价格过低不值得做",
    "level": "中",
    "levelN": 2,
    "basis": "邻近品类中位 4.9 元",
    "defense": "成套 + 季度上新，提高客单价",
    "hmi": "无"
   },
   {
    "no": 15,
    "name": "和 24、25 方向重复",
    "level": "低",
    "levelN": 1,
    "basis": "并行方向",
    "defense": "本方向只做 3:4 图片卡",
    "hmi": "无"
   },
   {
    "no": 16,
    "name": "浏览器兼容",
    "level": "低",
    "levelN": 1,
    "basis": "只在 Chromium 测过",
    "defense": "说明里写明测试环境",
    "hmi": "无"
   },
   {
    "no": 17,
    "name": "个人信息泄露",
    "level": "低",
    "levelN": 1,
    "basis": "示例和署名",
    "defense": "示例不放手机号、微信；署名可改",
    "hmi": "求职材料同样需要脱敏"
   },
   {
    "no": 18,
    "name": "被当成「AI 模板号」",
    "level": "低",
    "levelN": 1,
    "basis": "风格识别",
    "defense": "版式原创、文字自写",
    "hmi": "无"
   },
   {
    "no": 19,
    "name": "开源许可冲突",
    "level": "低",
    "levelN": 1,
    "basis": "参考项目有 GPL、非商业许可",
    "defense": "只借机制，不复制 GPL 或非商业许可的代码",
    "hmi": "无"
   },
   {
    "no": 20,
    "name": "长期维护成本",
    "level": "低",
    "levelN": 1,
    "basis": "季度上新承诺",
    "defense": "上新节奏按实际销量决定",
    "hmi": "无"
   }
  ],
  "models": [
   {
    "name": "第一性原理",
    "use": "买家买的是时间和统一感，见 04"
   },
   {
    "name": "机会成本",
    "use": "每天 1.5 小时上限，主线优先"
   },
   {
    "name": "最小可行产品",
    "use": "4 种模板先上线，封面等留到成套版"
   },
   {
    "name": "止损线",
    "use": "④ 里提前写好退出条件"
   },
   {
    "name": "护城河",
    "use": "外观没有护城河，原稿格式和持续上新有一点"
   },
   {
    "name": "杠杆",
    "use": "一套规则复用到无数张卡"
   },
   {
    "name": "飞轮",
    "use": "示例内容带来关注，关注带来反馈，反馈变成新版式"
   },
   {
    "name": "反脆弱",
    "use": "失败也留下作品集工具"
   },
   {
    "name": "长尾",
    "use": "HMI 是细分领域，竞争少"
   },
   {
    "name": "锚定",
    "use": "成套 39 元衬托基础包 9.9 元（建议值）"
   },
   {
    "name": "帕累托",
    "use": "4 种页型覆盖大部分干货笔记（推断）"
   },
   {
    "name": "约束理论",
    "use": "瓶颈是排版时间，不是写内容"
   },
   {
    "name": "逆向思维",
    "use": "先列会失败的原因：免费替代、AI 生图"
   },
   {
    "name": "二阶效应",
    "use": "便宜模板泛滥后，统一风格反而更稀缺（推断）"
   },
   {
    "name": "可证伪",
    "use": "收藏和咨询两个数决定去留"
   },
   {
    "name": "能力圈",
    "use": "交互、Figma、规则化排版都在你的能力圈内"
   },
   {
    "name": "复利",
    "use": "规则和示例越积越多，上新成本递减"
   },
   {
    "name": "用户旅程",
    "use": "看到笔记 → 收藏 → 咨询 → 购买 → 换字 → 发布"
   },
   {
    "name": "Jobs to be Done",
    "use": "博主雇这套模板来完成「今天按时发出一篇看起来专业的笔记」"
   },
   {
    "name": "奥卡姆剃刀",
    "use": "生成器零依赖、纯本地，能不加的都不加"
   }
  ],
  "extraModels": [
   {
    "name": "防御性设计",
    "use": "溢出时宁可标红提示，也不偷偷缩到看不清"
   },
   {
    "name": "可逆性",
    "use": "ZIP 附原稿，任何导出都能导回再改"
   },
   {
    "name": "证据分级",
    "use": "实测通过、源码可见、待核验分开写"
   }
  ],
  "rounds": [
   {
    "round": "R1",
    "at": "2026-12-17 10:38",
    "problem": "卡片右上角页码格是空的",
    "found": "看 t1 导出的 5 张卡拼图：绿色页码格里没有字。原因是画完绿色底以后填充色还是绿色，白字被画成了绿字",
    "fix": "画页码前重新设白色字体和居中",
    "verify": "重跑 t1 拼图，5 张卡都显示「01 / 05」到「05 / 05」"
   },
   {
    "round": "R2",
    "at": "2026-12-17 10:38",
    "problem": "内容超量时，清单直接压住了底部署名",
    "found": "边界测试的 12 条清单卡：第 8 条以后画到了署名格上面。只在页面上给警告，卡片本身看不出问题，导出去就是坏图",
    "fix": "正文区加裁剪；放不下时在卡片底部画渐隐和红色「内容超出 · 请拆成两张」",
    "verify": "edge-overflow.png 里署名格完整，红色提示可见；t1 断言超量警告仍在"
   },
   {
    "round": "R3",
    "at": "2026-12-17 10:38",
    "problem": "对比表里单独一个「合」字掉到第二行",
    "found": "「要看屏，不适合」折行后第二行只剩一个字，一眼就像机器排版",
    "fix": "折行函数加孤字处理：末行只剩 1 个字时，从上一行挪一个字下来",
    "verify": "重跑后变成「要看屏，不 / 适合」"
   },
   {
    "round": "R4",
    "at": "2026-12-17 10:40",
    "problem": "流程图和步骤卡字太小，卡片中间留大片空白",
    "found": "流程卡节点框只占宽度的 80%，左边 70px 留给编号，文字被迫折行，字号一路缩到 36px 左右；在手机上看偏小",
    "fix": "节点框改为几乎满宽，编号宽度随字号变化；四种模板的字号上限分别提高到 64 / 48 / 56 / 62",
    "verify": "流程卡 5 个节点字号明显变大，仍无溢出警告（t1：整套示例警告数 0）"
   },
   {
    "round": "R6",
    "at": "2026-12-17 23:10",
    "problem": "首页像内部调研长文：生成器埋在 iframe 里，AI 插图抢戏，文字墙难扫读",
    "found": "重看首屏与手机截图：Hero 是文字加 AI 插图，示例卡在页面深处；研究内容是连续宽表，390px 下多处横向溢出；动效没有统一纪律",
    "fix": "重构为产品页：Hero 直接展示 5 张真实渲染卡，加入模板切换、快速试排、设计系统、项目雷达与 7 天验证；长文拆到 research.html，宽表改成气泡图、时间线与卡片；移除 AI 插图与旧嵌入脚本；新增 references.html 记录 50 个 GitHub 参考",
    "verify": "t1 19/19；t5 69/69：4 页在 1280px 与 390px 下 axe 0 违规、无横向溢出、无脚本错误、对外请求 0、生成器导出与交互通过"
   },
   {
    "round": "R5",
    "at": "2026-12-17 11:16",
    "problem": "嵌入页里看不到「批量导出 ZIP」按钮",
    "found": "看 t5 截图：首页嵌入的生成器高 880px，左栏的导出按钮排在文本框、语法说明、署名之后，要在小框里再滚一次才看得到；最关键的动作藏得最深。同一张截图里还发现插图说明把「AI 生成」写了两遍（角标和文字各一次）",
    "fix": "导出按钮和格式提示挪到文本框正下方，文本框改为 12 行，嵌入框加高到 1060px；插图说明只保留一个「AI 生成」角标",
    "verify": "重跑 t5：axe 0 违规、390px 不溢出；新截图里导出按钮在嵌入框首屏可见"
   }
  ],
  "trials": [
   {
    "label": "t1 生成器端到端（本地 Chromium）",
    "value": "19/19",
    "file": "trials/t1_result.json",
    "at": "2026/12/17 23:31:34（上海时间）"
   },
   {
    "label": "t1 导出文件 Pillow 核对（本地）",
    "value": "通过：7 个 PNG + ZIP 内 5 张，全部 1080×1440",
    "file": "trials/t1_verify_result.json",
    "at": ""
   },
   {
    "label": "t1 生成器端到端（线上 GitHub Pages）",
    "value": "19/19",
    "file": "trials/t1_live_result.json",
    "at": "2026/12/17 23:33:06（上海时间）"
   },
   {
    "label": "t1 导出文件 Pillow 核对（线上）",
    "value": "通过：ZIP 内 5 张全部 1080×1440",
    "file": "trials/t1_live_verify_result.json",
    "at": ""
   },
   {
    "label": "t3 Top 3 仓库本机实测",
    "value": "XHS-TextCard 实测通过 / html-to-image 实测通过 / write-then-publish 实测受限",
    "file": "trials/t3_result.json",
    "at": "2026/12/17 10:41:25（上海时间）"
   },
   {
    "label": "t5 页面检查（本地）",
    "value": "69/69",
    "file": "trials/t5_result.json",
    "at": "2026/12/17 23:31:39（上海时间）"
   },
   {
    "label": "t5 页面检查（线上 GitHub Pages）",
    "value": "69/69",
    "file": "trials/t5_live_result.json",
    "at": "2026/12/17 23:33:15（上海时间）"
   }
  ]
 }
};
