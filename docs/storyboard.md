# 《夜行·向德国》分镜规划

## 总体体验

- 类型：互动式网页短片
- 目标时长：约 40 秒
- 视觉比例：桌面 16:9 优先，手机端自动裁切
- 主色：黑、深灰、暖金、少量信号红
- 情绪：安静、克制、温暖、像德国森林傍晚与夜间列车
- 核心叙事：相遇 → 决定 → 德国 → 抵达

## 00：开场

**页面状态：** `intro`

**画面：** 黑暗列车车厢或夜间站台，远处暖灯，画面基本静止。

**文字：**

- 夜行·向德国
- Lisa，列车即将出发。
- 一张车票，两个方向相同的人。

**互动：** 点击“登车”后进入旅程。

**对应图片：** `assets/images/night-train-cover.webp`

---

## 01：相遇

**建议时长：** 11 秒

**画面：** 列车缓慢离开站台，窗外近景开始移动，灯光拉成长线。

**中文：** 我没有提前计划遇见你，但从那以后，方向开始改变。

**德语：** Ich hatte nicht geplant, dir zu begegnen. Seitdem änderte sich die Richtung.

**站牌文字：** Begegnung

**对应视频：** `assets/videos/train-departure.mp4`

**后备图片：** `assets/images/night-train-cover.webp`

---

## 02：决定

**建议时长：** 11 秒

**画面：** 德国夜间森林从车窗外平稳掠过，偶尔出现远处住宅灯光。

**中文：** 世界很大，未来也不确定，但我已经决定和谁一起走。

**德语：** Die Welt ist groß und die Zukunft ungewiss. Doch ich weiß, mit wem ich weitergehen möchte.

**站牌文字：** Gemeinsam

**对应视频：** `assets/videos/german-night-forest.mp4`

**后备图片：** `assets/images/train-window-frame.webp`

---

## 03：德国

**建议时长：** 11 秒

**画面：** 德国小镇夜景、教堂尖顶、暖色街灯、湿润轨道与红色信号灯。

**中文：** 这里不是终点，是我们共同生活开始的地方。

**德语：** Deutschland ist nicht das Ende. Hier beginnt unser gemeinsames Leben.

**站牌文字：** Deutschland

**对应视频：** `assets/videos/german-town-lights.mp4`

**后备图片：** `assets/images/station-sign-germany.webp`

---

## 04：抵达前

**建议时长：** 6.5 秒

**画面：** 列车减速进入温暖站台，灯光逐渐变亮，画面保持真实而克制。

**中文：** 欢迎来到我们的下一站。

**德语：** Willkommen an unserer nächsten Station.

**站牌文字：** Ankunft

**对应视频：** `assets/videos/final-arrival.mp4`

**后备图片：** `assets/images/final-station.webp`

---

## 05：最终页面

**页面状态：** `arrival`

**文字：**

- 下一站，不是终点。
- 是我们共同生活开始的地方。
- Es ist der Ort, an dem unser gemeinsames Leben beginnt.
- Lisa ♡ Wilhelm

**互动：** “再次出发”返回开场。

## 连续性要求

1. 所有镜头保持同一列车车窗视角，镜头高度和窗框方向一致。
2. 所有视频均为夜间，不出现白天画面。
3. 不出现清晰人物正脸，避免生成角色不一致。
4. 列车运动方向统一为窗外景物从右向左移动。
5. 禁止大量德国国旗、旅游地标拼贴或夸张烟花。
6. 站台和小镇应具有德国或中欧真实感，但不需要明确指定城市。
7. 视频首尾运动速度平稳，便于循环或淡入淡出。
