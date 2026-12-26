# NewBing & Copilot · 双人衣橱

两位角色各有周末和音乐会两套造型。每套包括一张全身立绘、十二种半身表情，以及配好中文短句的聊天贴纸。原始输出和分切后的文件均为透明 PNG。

![四套造型与表情预览](preview/wardrobe.png)

## 选一套造型

| 角色 | 造型 | 立绘 | 表情母版 | 透明单图 | 中文贴纸 |
| --- | --- | --- | --- | --- | --- |
| NewBing | 蓝调信使 | [全身](NewBing/weekend/portrait.png) | [十二格](NewBing/weekend/sheet.png) | [无字](NewBing/weekend/expressions/) | [带字](NewBing/weekend/stickers/) |
| NewBing | 星轨指挥官 | [全身](NewBing/starlight/portrait.png) | [十二格](NewBing/starlight/sheet.png) | [无字](NewBing/starlight/expressions/) | [带字](NewBing/starlight/stickers/) |
| Copilot | 雏菊手帐 | [全身](Copilot/weekend/portrait.png) | [十二格](Copilot/weekend/sheet.png) | [无字](Copilot/weekend/expressions/) | [带字](Copilot/weekend/stickers/) |
| Copilot | 月光奏鸣曲 | [全身](Copilot/starlight/portrait.png) | [十二格](Copilot/starlight/sheet.png) | [无字](Copilot/starlight/expressions/) | [带字](Copilot/starlight/stickers/) |

下载并解压整个仓库后，双击 **index.html** 即可离线选装、检索台词、切换深色预览和保存单图。无须安装依赖。GitHub 在线浏览可以直接点上表的链接。

![聊天贴纸节选](preview/stickers.png)

## 用于视频剪辑

- portrait.png 为 1024 × 1536 透明全身像。NewBing 的识别点是冰蓝长发、紫瞳、蓝色发夹和耳麦。Copilot 保留环形呆毛、彩色发夹和渐变彩虹发尾。
- sheet.png 是 Codex 内置生图生成的 1448 × 1086 表情母版，每行 4 人，共 3 行。
- expressions/ 保存 384 × 384 无字表情，保留母版像素、加透明留边并统一下沿。节目里可按相同位置切换。头发和五官会有轻微重绘差异，适合反应镜头，不是逐帧口型素材。
- stickers/ 保存 512 × 512 带中文短句的贴纸，白描边适应深色背景。放大只为排版，不会增加原画细节。
- 顺序为常态、大笑、得意、生气、流泪、震惊、无语、思考、星星眼、眩晕、尴尬、犯困。[素材清单](manifest.json) 记录相对路径、切图范围、对齐偏移与台词。

## 制作和维护

1. 用用户提供的两张原图分别锁定角色身份，调用 Codex 内置生图绘制两套服装。用户原图不随仓库分发。
2. 每套服装用本套 portrait.png 作唯一参考再生成表情母版。实际输入的八份提示词保存在 [prompts](prompts/)。具体模型版本和随机种子没有返回。
3. 本地脚本分析透明通道，寻找每条分隔线附近的透明间隙，检查是否切到主体，再输出单图、贴纸、清单、预览和离线图集。
4. 要改贴纸文字，编辑 [design.json](design.json) 中对应服装的 captions，保留 12 个由竖线分开的短句，建议每句不超过 6 字。构建会覆盖派生素材，保留立绘和母版。仅修改文案无需重新生图。

在仓库根目录运行以下命令。本项目用 Node.js 24 和微软雅黑验证过，构建也可使用 Noto Sans CJK SC、苹方或思源黑体。不同字体的字形和宽度可能略有差异。

```sh
npm ci
npm run build
npm run verify
```

校验检查 4 张全身图、4 张母版、48 张表情与 48 张贴纸的数量、尺寸、透明度、边界与文件重复。自动检查不能代替逐套查看预览。

制作方式参考 [meow-ai-arena 的美术整理方法](https://github.com/chen-006/meow-ai-arena/tree/main/art)，未复用其中的角色图。此为用户设定的非官方角色素材集，品牌名称与标志归各自权利人。本仓库未设定开放再分发许可。
