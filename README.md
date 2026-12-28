# 绘集 · 角色立绘与表情制作库

[在线素材库](https://gesk360.github.io/newbing-copilot-art/) · [喵了个猫分集](https://gesk360.github.io/newbing-copilot-art/#theme=@episodes) · [四季系列](https://gesk360.github.io/newbing-copilot-art/#theme=@seasons) · [自定义造型](https://gesk360.github.io/newbing-copilot-art/#outfit=&theme=@custom) · [电梯篇格子衫](https://gesk360.github.io/newbing-copilot-art/#outfit=格子衫) · [通用制作手册](docs/production.md) · [全部表情](preview/expressions.png)

把角色设定、服装、提示词、生成母版和成品放在同一个项目里。每套服装独立制作，可选择一张十二格或两张六格母版。程序切出 12 张无字透明表情，另出方形、圆形头像和预览图。

![原版、分集和自定义立绘](preview/portraits.png)

## 浏览素材

GitHub Pages 公开访问，无需登录。仓库中的原图、提示词和提交历史也公开。下载项目解压后双击 `index.html`，无需安装依赖即可离线浏览。默认打开原版制服，重置可回到首页。上方按角色、服装、主题、表情筛选，选择「全部服装」可比较多个造型。点击顶部「四季系列」按春、夏、秋、冬查看全部四季造型，也可以直接点选单季。选择角色或表情可进一步筛选。新造型的主题设为「春季」「夏季」「秋季」或「冬季」时会自动归入四季系列，其他自定义造型归入主题菜单的「自定义合集」。

点击顶部「喵了个猫 · 全部」查看所有分集造型，点选期号查看单期。窄屏可用「选择分集」菜单。[第 14 期电梯埋雷](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-14) 同时展示老员工和新人，也可以单独选择 14A 或 14B。

点击图片放大，左右键切换，Esc 关闭。线上使用 WebP 预览。PNG 素材可直接保存原图，下载失败时可从 GitHub 原图链接获取。本地直接保存原文件。页面的色块、标题和标签不写入表情图。

### 按角色浏览

以下角色按名字分目录。每个目录下的 `00-original` 为当前造型，其他子目录按集数编号。每套含全身立绘、横屏立绘、两种头像、12 张透明表情和总览，图片均为 PNG。

| 全部造型 | 当前造型 | 喵了个猫 | 制作文件 |
| --- | --- | --- | --- |
| [DeepSeek](https://gesk360.github.io/newbing-copilot-art/#role=DeepSeek&outfit=) | [鲸尾女仆裙](characters/DeepSeek/00-original/) | [分集造型](https://gesk360.github.io/newbing-copilot-art/#role=DeepSeek&theme=@episodes) | [角色目录](characters/DeepSeek/) |
| [Gemini](https://gesk360.github.io/newbing-copilot-art/#role=Gemini&outfit=) | [星辉幻彩裙](characters/Gemini/00-original/) | [分集造型](https://gesk360.github.io/newbing-copilot-art/#role=Gemini&theme=@episodes) | [角色目录](characters/Gemini/) |
| [GLM](https://gesk360.github.io/newbing-copilot-art/#role=GLM&outfit=) | [黑白藏书裙](characters/GLM/00-original/) | [分集造型](https://gesk360.github.io/newbing-copilot-art/#role=GLM&theme=@episodes) | [角色目录](characters/GLM/) |
| [Kimi](https://gesk360.github.io/newbing-copilot-art/#role=Kimi&outfit=) | [月光音符长裙](characters/Kimi/00-original/) | [分集造型](https://gesk360.github.io/newbing-copilot-art/#role=Kimi&theme=@episodes) | [角色目录](characters/Kimi/) |
| [Qwen](https://gesk360.github.io/newbing-copilot-art/#role=Qwen&outfit=) | [青瓷折扇礼服](characters/Qwen/00-original/) | [分集造型](https://gesk360.github.io/newbing-copilot-art/#role=Qwen&theme=@episodes) | [角色目录](characters/Qwen/) |

### NewBing 和 Copilot

| 系列 | NewBing | Copilot |
| --- | --- | --- |
| 原版 | [原版制服](episodes/00-original/NewBing/) | [原版制服](episodes/00-original/Copilot/) |
| [春季](https://gesk360.github.io/newbing-copilot-art/#outfit=&theme=春季) | [青柠春雨](characters/NewBing/spring/) | [樱花花房](characters/Copilot/spring/) |
| [夏季](https://gesk360.github.io/newbing-copilot-art/#outfit=&theme=夏季) | [海风水手装](characters/NewBing/summer/) | [向日葵假日](characters/Copilot/summer/) |
| [秋季](https://gesk360.github.io/newbing-copilot-art/#outfit=&theme=秋季) | [枫糖侦探](characters/NewBing/autumn/) | [银杏书语](characters/Copilot/autumn/) |
| [冬季](https://gesk360.github.io/newbing-copilot-art/#outfit=&theme=冬季) | [霜蓝呢大衣](characters/NewBing/winter/) | [极光羽绒服](characters/Copilot/winter/) |
| 周末日常 | [蓝调信使](characters/NewBing/weekend/) | [雏菊手帐](characters/Copilot/weekend/) |
| 星夜音乐会 | [星轨指挥官](characters/NewBing/starlight/) | [月光奏鸣曲](characters/Copilot/starlight/) |
| [10 纸上谈兵](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-10) | [沙盘主帅](episodes/10-battle/NewBing/) | [战术参谋](episodes/10-battle/Copilot/) |
| [11 回旋镖大作战](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-11) | [疾风投手](episodes/11-boomerang/NewBing/) | [虹弧飞手](episodes/11-boomerang/Copilot/) |
| [12 回旋镖团队赛](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-12) | [蓝队队长](episodes/12-team/NewBing/) | [红队队长](episodes/12-team/Copilot/) |
| [13 训练 AI 踢足球](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-13) | [蓝锋前锋](episodes/13-soccer/NewBing/) | [虹彩门将](episodes/13-soccer/Copilot/) |
| [14A 电梯埋雷 · 老员工](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-14A) | [蓝格老员工](episodes/14-plaid/NewBing/) | [红格老员工](episodes/14-plaid/Copilot/) |
| [14B 电梯埋雷 · 新人](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-14B) | [新人排查员](episodes/14-suit/NewBing/) | [新人审核员](episodes/14-suit/Copilot/) |
| [15 武林大会](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-15) | [青锋剑客](episodes/15-wulin/NewBing/) | [流云拳师](episodes/15-wulin/Copilot/) |
| [SP 名将杀 · 特别篇](https://gesk360.github.io/newbing-copilot-art/#theme=@ep-SP) | [白羽军师](episodes/SP-generals/NewBing/) | [凤翎女将](episodes/SP-generals/Copilot/) |

## 交给 Codex 制作

在本项目中附上角色原图并写明服装即可。可以直接说「给她穿上米白色风衣，搭配绿色围巾，收录到绘集」。[项目操作说明](AGENTS.md) 约定由 Codex 根据参考图制作透明全身立绘和 12 张无字表情，检查并提交成品。需要保密或只想试画时，请明确要求仅本地制作。

Codex 会话负责生图与收录。GitHub Actions 接收 `main` 分支更新，负责发布已有素材。公开仓库里不需要配置生图密钥。查看 [线上版本信息](https://gesk360.github.io/newbing-copilot-art/version.json) 可以核对当前部署的提交。

## 制作任意角色

使用 Node.js 24。现有角色是示例，添加新角色无需编辑网页或改动已有角色。先在仓库根目录创建一套配方和提示词。

```powershell
npm ci
npm run new -- sora rain "小空" "柠檬雨衣" "雨天" "黑色短发、棕瞳、银色发夹" "黄色雨衣、白色雨靴"
```

在 `characters/sora/rain/` 中检查 `recipe.json`。修改后用 `npm run prompts -- sora rain` 更新提示词。将 `portrait.txt` 和自己的角色图交给 Codex 内置生图，把选定的立绘保存为 `master.png`。执行 `npm run prepareRefs -- sora rain`，参考生成的全身和上半身图，用 `atlas.txt` 制作透明母版 `atlas.png`，然后运行以下命令。

```powershell
npm run make -- sora rain
npm run verify
```

可以自定义画风、设定、各件服装和 12 个表情名称。两张六格模式的命名、原图保留、验收方法与重新发布步骤见 [制作手册](docs/production.md)。生图在 Codex 中完成，命令行工具只处理本地素材。

## 目录和维护

| 路径 | 用途 |
| --- | --- |
| [characters/](characters/) | 新增角色的标准目录，按角色编号、服装编号分层。含配方、提示词、母版、头像、表情、总览与 output.json |
| [episodes/](episodes/) | 已制作的原版和分集素材，旧路径和两张白底原图保持不变 |
| [design.json](design.json) | 旧分集映射、默认表情、首页服装、GitHub 地址 |
| [manifest.json](manifest.json) | 程序汇总的角色与文件索引，各条记录包含标题、表情顺序和切图位置 |
| [tools/](tools/) | 配方、切图、校验、预览和静态网站导出工具 |
| [preview/](preview/) | [原版](preview/original.png)、[电梯篇](preview/elevator.png)、[分集造型](preview/wardrobe.png)、[全部立绘](preview/portraits.png) |

`npm run gallery` 刷新现有索引与离线页面，`npm run build` 从全部母版重建，`npm test` 测试自定义角色与两种排版，`npm run web` 导出可部署的静态目录。每次推送到 `main` 后，[GitHub Actions](https://github.com/GESK360/newbing-copilot-art/actions/workflows/pages.yml) 自动校验素材并发布到 GitHub Pages。

制作思路参考 [chen-006/meow-ai-arena](https://github.com/chen-006/meow-ai-arena) 的角色美术、正式形象 v2、换装与特别篇。原项目的角色形象设计参考为小叶子XIYZ（B 站），美术和制作为喵了个猫了个咪了个猫。本库使用用户提供的原图练习分集换装与独立创作。
