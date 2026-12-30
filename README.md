**English** | [简体中文](./README_CN.md) | **🌐 [Live Interactive Demo ↗](https://cece-zhong.github.io/monthly-wish-ritual/)**

# Monthly Wish Ritual (`little wish club`)

> Crafted by [Cece (@cece-zhong)](https://github.com/cece-zhong) — Ideas made useful.

An interactive, physics-powered wishlist web app built with plain HTML, CSS, JavaScript, and Matter.js—zero build step, zero backend required. Twelve original transparent hand-drawn illustrations drop into a playful pile you can drag, toss, and replay, paired with a timezone-aware monthly unlock ritual and an in-browser wish customizer.

![Monthly Wish Ritual Hero Pile](./assets/hero-pile.png)

---

## Why Monthly Wish Ritual?

- **Playful 2D Physics Pile**: Powered by a bundled copy of [Matter.js](https://brm.io/matter-js/), transparent cutouts tumble, bounce, overlap naturally, and stay keyboard- and screen-reader-accessible as native HTML buttons.
- **One Wish Per Month Ritual**: Unlocks one gift per calendar month (`Asia/Shanghai` calendar by default) and enforces at most one request per month, turning impulse shopping into gentle anticipation.
- **Request-to-Received Journal**: Tracks every monthly request in browser `localStorage` (`my-wishlist-requests-v1`) with monthly filtering and a separate **Mark Received** step once the gift actually arrives.
- **In-Browser Wish Customizer**: Click **Customize** in the header or **Edit Wish** inside any story card to swap illustrations (upload PNG/WebP/JPG or paste an image URL), rename titles, rewrite stories, and export a ready-to-deploy `gifts.js`—all without touching request records.
- **Zero Build Step & Bilingual Demo**: Pure ES modules + CSS custom properties. Open locally with a single Python command or deploy straight to GitHub Pages (`/docs`).

---

## Visual Walkthrough

| Gift Story & Unlock Status | In-Browser Wish Customizer |
| :---: | :---: |
| ![Gift Story Modal](./assets/gift-story-modal.png) | ![Customize Wish Modal](./assets/customize-wish.png) |

<details>
<summary>📱 Mobile Responsive Preview (390×844)</summary>

<p align="center">
  <img src="./assets/mobile-view.png" alt="Mobile Responsive View" width="320" />
</p>

</details>

---

## Customize Your Own 12 Wishes

You have two effortless ways to make this wishlist your own:

### Option A: Edit Visually Right in the Browser (No Code)
1. Open the **[Live Interactive Demo](https://cece-zhong.github.io/monthly-wish-ritual/)** (or run locally).
2. Click **Customize** in the top bar, or open any gift card and click **Edit Wish**.
3. Upload your own transparent cutout image (automatically compressed client-side), edit the title and story, and hit **Save Changes**.
4. Your edits are stored under `my-wishlist-custom-gifts-v1` (completely isolated from your request records). Click **Export `gifts.js` ↓** anytime to download your customized config and drop it into `dist/gifts.js` or `docs/gifts.js`.

### Option B: Edit `gifts.js` Directly
Open [`dist/gifts.js`](./dist/gifts.js) (and [`docs/gifts.js`](./docs/gifts.js) for GitHub Pages):
- Edit any gift's `name`, `story`, `image`, or `doodleImage`.
- **Keep each `id` unchanged** if you want existing browser request records to stay matched.
- Replace the transparent WebP illustrations in `dist/images/v5/` with your own cutouts.
- Tune drop speed, gravity, bounce, and lane layout in [`dist/physics.js`](./dist/physics.js); customize colors and handwriting fonts in [`dist/styles.css`](./dist/styles.css).

---

## Use as an AI Agent Skill

This repository includes a standard [`SKILL.md`](./SKILL.md) so you can also install it as an **AI Agent Skill** in **Antigravity, Claude Code, Codex, Cursor, or OpenClaw** and ask your agent to build and personalize your own 12-wish interactive site for you:

```bash
npx skills add cece-zhong/monthly-wish-ritual
```

Or simply point your agent to `https://github.com/cece-zhong/monthly-wish-ritual` and say:
> *"Use the `monthly-wish-ritual` skill to build my own 12-month interactive wishlist website."*

---

## Quick Start (Local)

No `npm install` or bundler needed:

```bash
git clone https://github.com/cece-zhong/monthly-wish-ritual.git
cd monthly-wish-ritual
python3 -m http.server 4173 --directory docs
```

Then open `http://localhost:4173/` in your browser.

---

## Deploy Your Own Copy on GitHub Pages

1. Fork this repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → Branch `main` → Folder `/docs` → **Save**.
4. Your live wishlist will be available at `https://<your-username>.github.io/monthly-wish-ritual/`.

---

## Storage & Monthly Rules

- **Request Records**: Saved in `localStorage` under `my-wishlist-requests-v1`.
- **Custom Wishes**: Saved in `localStorage` under `my-wishlist-custom-gifts-v1`.
- **Calendar Schedule**: Starts November 1, 2026 (Gift 1) through October 1, 2027 (Gift 12) using the `Asia/Shanghai` calendar (`dist/logic.js`). Adjust `START_YEAR`, `START_MONTH`, or `zone` in [`dist/logic.js`](./dist/logic.js) to set your own ritual timeline.
- **Note**: Because storage lives in the browser, it does not sync across devices.

---

## Project Structure

```text
monthly-wish-ritual/
├── SKILL.md           # Agent Skill definition (Antigravity / Claude Code / Codex / skills.sh)
├── docs/              # GitHub Pages live demo (English default + top-right EN/中文 toggle)
├── dist/              # Core zero-build static web app (HTML, CSS, ES modules, WebP cutouts)
├── assets/            # Curated README & Social Preview screenshots
├── README.md          # English documentation
├── README_CN.md       # Simplified Chinese documentation
└── LICENSE            # MIT License
```

---

## License

MIT © [Cece (@cece-zhong)](https://github.com/cece-zhong). Bundled Matter.js retains its MIT license (`dist/vendor/matter-LICENSE.txt`).
