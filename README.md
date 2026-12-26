# Loki — Interview Copilot website

The static marketing site for **Loki**, a local-first interview copilot for Windows. It is a plain HTML/CSS/JS site with no framework, no build step, no trackers, and no third-party requests at runtime.

- **Live site:** <https://moreqasse.github.io/Lo-Ki/>
- **App source:** <https://github.com/MOREQASSE/Loki/>
- **Installer:** <https://github.com/MOREQASSE/Loki/releases/latest/download/Loki-Setup.exe>
- **Creator:** [Mohammed Reqasse](https://moreqasse.github.io/MyCV/)

## What's inside

| Path | Purpose |
| --- | --- |
| `index.html` | Single-page site: hero, code-driven overlay demo, real screenshots, features, models, privacy, FAQ, CTA, footer |
| `css/styles.css` | Art Deco design system (obsidian / emerald / gold), responsive layouts, reduced-motion rules |
| `js/main.js` | Five-chapter demo timeline, gallery tabs, lightbox, mobile nav, scroll reveal |
| `assets/img/` | Local icons, creator photo, and the 1200×630 Open Graph image (`og.png`) |
| `assets/fonts/` | Self-hosted Sora and Manrope variable fonts |
| `assets/screenshots/` | Real captures of the Loki overlay and app |

The hero overlay is a code-built replica scaled to the viewport via a `--ov-scale` custom property. It shows a completed answer by default when JavaScript is unavailable, pauses offscreen and in hidden tabs, and falls back to a static final state under `prefers-reduced-motion: reduce`.

## Preview locally

Serve the folder over HTTP (opening `index.html` directly works too, but a local server matches Pages behavior):

```powershell
cd C:\Users\hp\Downloads\Projects\Lo-Ki
python -m http.server 4173 --bind 127.0.0.1
```

Then open <http://127.0.0.1:4173/>.

## Publish to GitHub Pages

The repository is already pointed at `https://github.com/MOREQASSE/Lo-Ki.git`. The site lives at the repository root and `.nojekyll` is included so Pages serves every asset as-is.

```powershell
cd C:\Users\hp\Downloads\Projects\Lo-Ki
git add -A
git commit -m "Update Loki marketing site"
git push origin main
```

Then, if Pages is not enabled yet:

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. The site publishes at <https://moreqasse.github.io/Lo-Ki/>.

No workflow or build step is required.

## URLs to keep in sync

The canonical link, Open Graph/Twitter image URLs, and JSON-LD `url` point at `https://moreqasse.github.io/Lo-Ki/` because social scrapers require absolute image URLs. If the repository is renamed, moved to an organization, or served from a custom domain, update these in `index.html`:

- `<link rel="canonical">`
- `og:url` and `og:image`
- `twitter:image`
- the JSON-LD `url` and `sameAs` entries

## Notes

- Download buttons point to the latest GitHub release asset, `Loki-Setup.exe`.
- All fonts, images, and icons are local; the page sets no cookies and loads no third-party scripts.
- The creator photo is stored locally at `assets/img/creator-mohammed-reqasse.webp` and links to the creator's portfolio.
