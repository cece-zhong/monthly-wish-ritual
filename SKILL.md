---
name: monthly-wish-ritual
description: Build, customize, and deploy an interactive physics-powered monthly wishlist web app using vanilla HTML, CSS, JavaScript, and Matter.js—zero build step. Use whenever the user wants to create a personal wishlist website, turn 12 wishes, gifts, or monthly rewards into a draggable falling physics pile, swap cutout illustrations and stories, configure a timezone-aware monthly unlock schedule, or publish their own wishlist to GitHub Pages.
---

# Monthly Wish Ritual — Interactive Wishlist Builder Skill

> Crafted by [Cece (@cece-zhong)](https://github.com/cece-zhong) — Ideas made useful.

Use this skill to help a user create, personalize, preview, and publish their own **Monthly Wish Ritual** (`little wish club`) static web app—a playful, zero-build wishlist where transparent hand-drawn gift cutouts tumble into a Matter.js rigid-body pile, unlock one wish per calendar month, and track requests from **Requested** to **Received** in the browser.

---

## When to Trigger

Activate this skill when the user asks to:
- Create a personal wishlist, gift list, or "12 monthly rewards" interactive web page
- Customize an existing `monthly-wish-ritual` project with their own items, stories, or transparent cutout illustrations
- Adjust the monthly unlock start date, timezone, physics gravity/bounce, or paper/handwriting color theme
- Deploy a zero-build interactive wishlist to GitHub Pages or another static host

---

## Project Architecture

```text
monthly-wish-ritual/
├── dist/                  # Core zero-build static web app (English)
│   ├── index.html         # Single-page layout + detail, confirm, and customize dialogs
│   ├── gifts.js           # 12 wishes (id, name, story, image, doodleImage, fallback art)
│   ├── logic.js           # Timezone-aware monthly unlock & 1-request-per-month rules
│   ├── physics.js         # Matter.js rigid-body falling pile + pointer drag constraints
│   ├── app.js             # UI rendering, localStorage records, in-browser wish customizer
│   ├── styles.css         # Warm paper aesthetic, Kalam / Permanent Marker typography, mobile layout
│   ├── images/v5/*.webp   # Transparent cutout illustrations
│   └── vendor/            # Bundled Matter.js + MIT license
└── docs/                  # GitHub Pages mirror (English default + top-right EN/中文 toggle)
```

---

## Workflow

### Step 1: Collect the User's Ritual & 12 Wishes
Ask the user (or extract from their prompt/notes) for:
1. **Page Title**: e.g., `Alex's Wishlist.` (updates `<title>` and hero `<h1>` in `index.html`).
2. **Wish Items** (default 12, one per month): for each item, collect `name`, `story` (1–3 warm personal sentences), and optional illustration or reference photo.
3. **Ritual Schedule**: start year/month (`START_YEAR`, `START_MONTH`) and IANA timezone (`zone`, e.g. `Asia/Shanghai`, `America/Los_Angeles`, `Europe/London`) in `logic.js`.

### Step 2: Prepare Transparent Cutout Illustrations
- Prefer lightweight transparent **WebP** cutouts (`~400–600px` on the longest side) saved under `dist/images/v5/` (and mirrored to `docs/images/v5/`).
- If the user does not have custom images yet:
  - Generate consistent hand-drawn transparent cutouts if image generation tools are available, **or**
  - Let them use the built-in **Customize** / **Edit Wish** modal right in the browser to upload PNG/WebP/JPG images or paste image URLs (automatically resized client-side and stored in `my-wishlist-custom-gifts-v1`), then click **Export `gifts.js` ↓**.

### Step 3: Edit Configuration Without Breaking Saved Records
1. **`gifts.js`**:
   - Update `name`, `story`, `image`, and `doodleImage`.
   - **Rule**: Keep each item's `id` unchanged on existing sites so browser `localStorage` request records continue to match.
2. **`logic.js`**:
   - Preserve `STORAGE_KEY = 'my-wishlist-requests-v1'` unless the user explicitly asks to reset all records.
   - Update `START_YEAR`, `START_MONTH`, and `zone` to match the user's preferred schedule.
3. **`physics.js` & `styles.css`** (optional):
   - Adjust `shapes` proportions in `physics.js` if new cutouts have noticeably different aspect ratios.
   - Customize CSS variables (`--paper`, `--white`, `--ink`, `--coral`) in `styles.css` for a different palette.
4. Keep `dist/` and `docs/` in sync whenever updating `gifts.js`, `logic.js`, `physics.js`, or images.

### Step 4: Verify Desktop & Mobile Locally
Run a zero-dependency local preview server:

```bash
python3 -m http.server 4173 --directory docs
```

Verify in a browser at `http://localhost:4173/`:
- **Desktop (`1440×900`)**: All 12 cutouts drop, stack, drag/toss smoothly, open story modals, and work with **Customize** / **Edit Wish**.
- **Mobile (`390×844`)**: Topbar wraps cleanly with no horizontal overflow, title stays centered, and 2-column catalog cards are readable.
- **Storage isolation**: Confirm editing a wish writes only to `my-wishlist-custom-gifts-v1` and never alters `my-wishlist-requests-v1`.

### Step 5: Publish
- **GitHub Pages**: Push to GitHub, open **Settings → Pages**, select `Branch: main` and folder `/docs`, and click **Save**.
- **Other Static Hosts** (Netlify, Cloudflare Pages, Vercel): Set the publish directory to `docs` (bilingual toggle) or `dist` (English-only) with no build command.
