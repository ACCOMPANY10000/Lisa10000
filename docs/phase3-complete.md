# 第三阶段完成记录

完成日期：2026-07-11

## 已上传视频

- `assets/videos/train-departure.mp4`
- `assets/videos/german-night-forest.mp4`
- `assets/videos/german-town-lights.mp4`
- `assets/videos/final-arrival.mp4`

## 技术检查

- 四段视频均为 MP4 容器。
- 视频编码为 H.264。
- 像素格式为 `yuv420p`。
- 帧率统一为 30 fps。
- 分辨率统一为 1280×720。
- 四段视频均无音轨。
- 文件名与 `js/night-journey.js` 中的引用路径一致。
- `assets/videos/.gitkeep` 已删除。

## 实际时长

| 文件名 | 时长 |
|---|---:|
| `train-departure.mp4` | 8 秒 |
| `german-night-forest.mp4` | 9 秒 |
| `german-town-lights.mp4` | 9 秒 |
| `final-arrival.mp4` | 6 秒 |

## 后备机制

网页在视频无法播放或加载超时时，会继续显示对应的 WebP 图片与 CSS 夜景，因此不会出现纯黑画面。
