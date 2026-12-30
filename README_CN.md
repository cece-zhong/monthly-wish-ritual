[English](./README.md) | **简体中文** | **🌐 [在线可交互 Demo ↗](https://cece-zhong.github.io/monthly-wish-ritual/)**

# Monthly Wish Ritual（月度心愿仪式 · little wish club）

> Crafted by [Cece (@cece-zhong)](https://github.com/cece-zhong) — Ideas made useful.

一个基于原生 HTML、CSS、JavaScript 与 Matter.js 打造的**物理掉落交互式心愿单网页应用**——零构建步骤、无需后端。12 件原创手绘透明插画从顶部自然坠落堆叠，支持鼠标/触屏拖拽、抛掷和一键重放；配合按月解锁的温柔仪式感与内置可视化心愿编辑器，打开浏览器就能拥有属于自己的年度心愿手账。

![桌面端物理掉落首屏](./assets/hero-pile.png)

---

## 核心亮点

- **2D 物理掉落心愿堆**：内置轻量 [Matter.js](https://brm.io/matter-js/) 刚体引擎，12 件透明手绘插画真实碰撞、叠放、回弹，同时保留原生 HTML 按钮与键盘/无障碍访问能力。
- **每月一愿的节奏感**：按月依次解锁 12 件心愿（默认采用 `Asia/Shanghai` 日历），每个自然月最多申领 1 件，把冲动消费变成细水长流的期待。
- **申领到收货的完整手账**：使用浏览器本地存储（`my-wishlist-requests-v1`）记录每次申领，支持按月份筛选；提交申领后初始为 **Requested（已申领）**，收到实物后再手动标记 **Received（已收到）**。
- **网页内可视化自定义心愿**：点击顶部 **Customize（自定义心愿）** 或任意礼物弹窗里的 **Edit Wish（编辑心愿）**，即可直接替换图片（本地上传透明 PNG/WebP/JPG 或粘贴图片链接）、修改心愿标题与故事描述，并支持一键导出 `gifts.js` 供二次部署，且与申领记录完全隔离互不影响。
- **零构建开箱即用 + 中英双语 Demo**：纯原生 ES Modules + CSS 变量，一条 Python 命令即可本地运行，内置 `/docs` 目录一键托管 GitHub Pages（默认英文首屏，右上角一键切换 `中文 / EN`）。

---

## 界面实景预览

| 心愿故事弹窗 & 解锁状态 | 网页内可视化自定义编辑器 |
| :---: | :---: |
| ![心愿故事弹窗](./assets/gift-story-modal.png) | ![自定义心愿编辑器](./assets/customize-wish.png) |

<details>
<summary>📱 手机端自适应预览（390×844）</summary>

<p align="center">
  <img src="./assets/mobile-view.png" alt="手机端预览" width="320" />
</p>

</details>

---

## 如何定制你自己的 12 件心愿

提供两种零门槛方式：

### 方式一：直接在网页里可视化修改（零代码）
1. 打开 **[在线可交互 Demo](https://cece-zhong.github.io/monthly-wish-ritual/)**（或本地启动）。
2. 点击顶部导航栏的 **Customize（自定义心愿）**，或点开任意心愿卡片后点击 **Edit Wish（编辑心愿）**。
3. 上传你自己的透明抠图/图片（前端自动压缩尺寸，轻松存入本地浏览器），修改标题与心愿故事，点击 **Save Changes（保存修改）** 即可实时同步到首页掉落堆与列表。
4. 改动独立保存在 `my-wishlist-custom-gifts-v1`，不会影响你的申领记录；随时可单件或一键恢复默认，也可点击 **Export `gifts.js` ↓** 导出配置文件直接覆盖 `dist/gifts.js` 或 `docs/gifts.js`。

### 方式二：直接修改代码配置
打开 [`dist/gifts.js`](./dist/gifts.js)（GitHub Pages 对应 [`docs/gifts.js`](./docs/gifts.js)）：
- 修改任意心愿的 `name`（名称）、`story`（故事描述）、`image` / `doodleImage`（图片路径）。
- **保持每件礼物的 `id` 不变**，即可确保历史申领记录继续正确匹配。
- 物理重力、掉落间隔与弹跳手感可在 [`dist/physics.js`](./dist/physics.js) 调整；暖纸配色与手写字体在 [`dist/styles.css`](./dist/styles.css) 修改。

---

## 作为 AI Agent Skill 安装使用

本仓库根目录已内置标准 [`SKILL.md`](./SKILL.md)，支持在 **Antigravity、Claude Code、Codex、Cursor、OpenClaw** 等 AI 工具中直接作为 Skill 安装复用，一句话让 AI 帮你生成属于你自己的 12 件手绘心愿单网页：

```bash
npx skills add cece-zhong/monthly-wish-ritual
```

也可以直接把仓库地址 `https://github.com/cece-zhong/monthly-wish-ritual` 发给你的 AI 助手并说：
> 「用 `monthly-wish-ritual` 这个 skill，帮我生成一个属于我自己的 12 个月交互式心愿单网页。」

---

## 本地运行

无需 `npm install` 或任何打包工具：

```bash
git clone https://github.com/cece-zhong/monthly-wish-ritual.git
cd monthly-wish-ritual
python3 -m http.server 4173 --directory docs
```

然后在浏览器打开 `http://localhost:4173/` 即可体验。

---

## 一键部署到自己的 GitHub Pages

1. Fork 本仓库到你的 GitHub 账号。
2. 进入仓库 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch** → 分支选 `main` → 文件夹选 `/docs` → 点击 **Save**。
4. 等待约 1 分钟即可通过 `https://<你的用户名>.github.io/monthly-wish-ritual/` 访问。

---

## 存储键与月度规则说明

- **申领记录存储键**：`localStorage` 中的 `my-wishlist-requests-v1`
- **自定义心愿存储键**：`localStorage` 中的 `my-wishlist-custom-gifts-v1`
- **解锁时间表**：默认从 2026 年 11 月 1 日（第 1 件）起按月顺延至 2027 年 10 月 1 日（第 12 件），时区为 `Asia/Shanghai`。可在 [`dist/logic.js`](./dist/logic.js) 修改 `START_YEAR`、`START_MONTH` 与 `zone`。
- **说明**：纯前端浏览器存储不跨设备同步；如需多端同步，可自行接入轻量后端或数据库。

---

## 目录结构

```text
monthly-wish-ritual/
├── SKILL.md           # AI Agent Skill 定义文件（支持 Antigravity / Claude Code / Codex / skills.sh）
├── docs/              # GitHub Pages 在线 Demo（默认英文首屏 + 右上角 中/EN 切换）
├── dist/              # 核心零构建静态网页源码（HTML / CSS / ES Modules / WebP 插画）
├── assets/            # README 与 Social Preview 精选高清实景截图
├── README.md          # 英文主文档
├── README_CN.md       # 简体中文文档
└── LICENSE            # MIT 开源协议
```

---

## 开源协议

MIT © [Cece (@cece-zhong)](https://github.com/cece-zhong)。内置 Matter.js 保留其原 MIT 协议（`dist/vendor/matter-LICENSE.txt`）。
