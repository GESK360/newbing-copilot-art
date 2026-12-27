# NewBing × Copilot 角色图集

下载仓库并解压，双击 `index.html` 即可离线浏览。首页默认显示**原版**。点选分集或用左右方向键切换，点击立绘或任一表情可单独保存。深色底仅用于检查透明边缘。

[NewBing 原图](episodes/00-original/NewBing/portrait.png) · [Copilot 原图](episodes/00-original/Copilot/portrait.jpeg) · [NewBing 原版表情](episodes/00-original/NewBing/expressions/) · [Copilot 原版表情](episodes/00-original/Copilot/expressions/)

![前两行为 NewBing，后两行为 Copilot](preview/original.png)

两张原版立绘保留上传时的尺寸、格式、白底和工牌。原版表情按各自的制服、发色和发饰重新绘制。全库共 18 张立绘、216 张无字透明表情、36 张头像。

## 分集造型

| 集数 | 主题 | NewBing | Copilot |
| --- | --- | --- | --- |
| 00 | 原版 | [原版制服](episodes/00-original/NewBing/) | [原版制服](episodes/00-original/Copilot/) |
| 10 | 纸上谈兵 | [沙盘主帅](episodes/10-battle/NewBing/) | [战术参谋](episodes/10-battle/Copilot/) |
| 11 | 回旋镖大作战 | [疾风投手](episodes/11-boomerang/NewBing/) | [虹弧飞手](episodes/11-boomerang/Copilot/) |
| 12 | 回旋镖团队赛 | [蓝队队长](episodes/12-team/NewBing/) | [红队队长](episodes/12-team/Copilot/) |
| 13 | 训练 AI 踢足球 | [蓝锋前锋](episodes/13-soccer/NewBing/) | [虹彩门将](episodes/13-soccer/Copilot/) |
| 14A | 电梯埋雷 · 老员工 | [蓝格老员工](episodes/14-plaid/NewBing/) | [红格老员工](episodes/14-plaid/Copilot/) |
| 14B | 电梯埋雷 · 新人 | [新人排查员](episodes/14-suit/NewBing/) | [新人审核员](episodes/14-suit/Copilot/) |
| 15 | 武林大会 | [青锋剑客](episodes/15-wulin/NewBing/) | [流云拳师](episodes/15-wulin/Copilot/) |
| SP | 名将杀 · 特别篇 | [白羽军师](episodes/SP-generals/NewBing/) | [凤翎女将](episodes/SP-generals/Copilot/) |

![分集造型从左至右排列，每组左侧为 NewBing，右侧为 Copilot](preview/wardrobe.png)

[全部表情预览](preview/expressions.png) · [电梯篇格子衫表情](preview/elevator.png)

## 文件规格

每个角色的素材位于 `episodes/<分集>/<角色>/`。

- `portrait.png` 或 `portrait.jpeg` 为全身立绘。NewBing 原图 1152×2048，Copilot 原图 1664×2494。分集立绘为 800×1360 透明 PNG，另有 1672×941 的横屏叠加图 `overlay.png`。
- `expressions/` 内每组 12 张透明 PNG，按同组统一比例从生成母版切出并放大至 768×768，胸口贴底。顺序为常态、开心、得意、生气、伤心、震惊、无语、思考、流口水、头顶铁盆、尴尬地笑、犯困。图片不加文字。
- `头像_方.png` 和 `头像_圆.png` 从常态表情取景，均为 512×512。
- `sheet.png` 是四列三行的 1536×1152 总览。`atlas.png` 为 Codex 内置生图生成的母版，`prompt.txt` 为对应的提示词。

## 重建与验证

用 Node.js 24 在仓库根目录运行以下命令。重建使用现有母版，不会调用生图接口。配置见 [design.json](design.json)，素材路径及切图坐标见 [manifest.json](manifest.json)。

```sh
npm ci
npm run build
npm run verify
```

验证脚本检查两份原图的 SHA-256、PNG 尺寸和透明通道、表情数量及顺序，并测试默认页、切换和下载链接。

## 创作说明

剧集范围与切图方法参考 [meow-ai-arena](https://github.com/chen-006/meow-ai-arena) 的[角色美术说明](https://github.com/chen-006/meow-ai-arena/tree/main/art)，从第 10 集换用新形象开始。电梯篇按老员工格子衫、新人正装分别制作。两位角色以本项目提供的原图为准，分集造型为主题改编，未使用节目组的角色立绘。角色名称及标志仅用于识别。

参考项目署名信息  
角色形象设计参考：小叶子XIYZ（B 站）  
美术和制作：喵了个猫了个咪了个猫
