# Lisa10000 · 夜行·向德国

为 Lisa 准备的互动夜行列车网站。

## 项目状态

- [x] 第一阶段：网页结构、交互、响应式与素材接口
- [x] 第二阶段：正式图片生成并放入 `assets/images/`
- [ ] 第三阶段：视频草稿已生成，待检查、导出并放入 `assets/videos/`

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
│       └── .gitkeep
└── docs/
    ├── storyboard.md
    ├── asset-manifest.md
    └── phase2-complete.md
```

## 技术原则

- 原生 HTML、CSS、JavaScript，不依赖外部框架。
- 正式图片已接入；视频尚未上传时，网站继续使用图片与 CSS 夜景作为后备画面。
- 正式素材按照 `docs/asset-manifest.md` 中的固定文件名上传后，无需修改网页结构。
- 适配桌面端、手机端、横屏和 `prefers-reduced-motion`。
- 环境声由浏览器 Web Audio API 实时生成，不依赖音频文件。

## 本地预览

直接打开 `index.html` 可以查看基础版本。

如需正常测试视频，建议在仓库目录运行本地静态服务器：

```bash
python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。
