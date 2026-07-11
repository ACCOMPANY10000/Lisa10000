# Lisa10000 · 夜行·向德国

为 Lisa 准备的互动夜行列车网站。

## 项目状态

- [x] 第一阶段：网页结构、交互、响应式与素材接口
- [x] 第二阶段：正式图片生成并放入 `assets/images/`
- [x] 第三阶段：正式视频生成并放入 `assets/videos/`

## 目录

```text
Lisa10000/
├── index.html
├── CNAME
├── .nojekyll
├── css/
│   └── night-journey.css
├── js/
│   └── night-journey.js
├── assets/
│   ├── images/
│   │   ├── night-train-cover.webp
│   │   ├── train-window-frame.webp
│   │   ├── ticket-texture.webp
│   │   ├── station-sign-germany.webp
│   │   └── final-station.webp
│   └── videos/
│       ├── train-departure.mp4
│       ├── german-night-forest.mp4
│       ├── german-town-lights.mp4
│       └── final-arrival.mp4
└── docs/
    ├── storyboard.md
    ├── asset-manifest.md
    ├── phase2-complete.md
    └── phase3-complete.md
```

## 技术原则

- 原生 HTML、CSS、JavaScript，不依赖外部框架。
- 正式图片和视频均已接入；视频加载失败时自动回退到对应图片与 CSS 夜景。
- 视频采用 H.264、`yuv420p`、30 fps、无音轨，适配主流桌面端与手机浏览器。
- 适配桌面端、手机端、横屏和 `prefers-reduced-motion`。
- 环境声由浏览器 Web Audio API 实时生成，不依赖外部音频文件。

## 本地预览

直接打开 `index.html` 可以查看基础版本。

如需完整测试视频，建议在仓库目录运行本地静态服务器：

```bash
python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。
