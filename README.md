# Preventos Informatics — Website

A modern, brand-consistent website for **Preventos Informatics Oy** built with plain HTML, CSS, and JavaScript. No build tools, no frameworks — open any file in a browser or deploy to GitHub Pages in one click.

---

## Project structure

```
preventos-site/
│
├── index.html          ← Homepage (hero, services, references, blog preview, CTA)
├── blog.html           ← Blog listing page (all published posts, tag filter)
├── post.html           ← Individual post reader (EN/FI/SV language switcher)
│
├── css/
│   └── style.css       ← Shared brand styles & variables
│
├── js/
│   ├── posts.js        ← Shared post store (reads/writes localStorage)
│   └── layout.js       ← Shared nav & footer injector
│
└── admin/
    └── studio.html     ← Blog Studio (write, translate, generate LinkedIn posts)
```

---

## How it works

### Viewing the site
Open `index.html` in your browser — or deploy to GitHub Pages (see below).

All blog posts are stored in **browser localStorage** under the key `preventos_posts`. This means:
- Posts you write in the Studio appear automatically on `blog.html` and `index.html`
- Posts persist across page refreshes on the same machine/browser
- To share posts across devices, export them (see below)

### Writing a blog post
1. Open `admin/studio.html`
2. Click **+ New Post** in the sidebar
3. Fill in the title, excerpt, cover image URL, and tags
4. Write your English content in the editor
5. Click **AI ✦** on the FI or SV tabs to auto-translate with Claude
6. Click **✦ Generate with AI** in the LinkedIn panel to create a LinkedIn post
7. Click **Publish ✓** — the post immediately appears on the website

### Deploying to GitHub Pages
1. Push this folder to a GitHub repository
2. Go to **Settings → Pages**
3. Set source to **main branch / root**
4. Your site is live at `https://yourusername.github.io/preventos-site/`

> **Note:** Since GitHub Pages serves static files, localStorage posts only persist per-browser. For a real multi-device CMS, see "Next steps" below.

---

## Brand colours

| Variable | Hex | Usage |
|---|---|---|
| `--navy` | `#1a2e4a` | Primary dark, backgrounds |
| `--blue` | `#2c6fad` | Mid blue, globe arc |
| `--blue-light` | `#4a9fd4` | Accent, hover states |
| `--cyan` | `#7bc8e8` | Highlights, eyebrows |

All extracted from the Preventos Informatics logo.

---

## Fonts
- **Raleway** — display/headings (700, 800)
- **Open Sans** — body text (300, 400, 500)

Both loaded from Google Fonts.

---

## AI features (Blog Studio)
The Blog Studio calls the **Anthropic Claude API** for:
- **Translation** — EN → FI or EN → SV, preserving HTML formatting
- **LinkedIn post generation** — hook, insight, hashtags, CTA

These features work automatically inside Claude.ai. If running locally, you need to add your API key.

---

## Next steps to consider

| Feature | How |
|---|---|
| Persist posts across devices | Replace localStorage with a free [Supabase](https://supabase.com) or [Firebase](https://firebase.google.com) backend |
| Custom domain | Add a `CNAME` file to the repo with your domain name |
| Finnish/Swedish homepage | Duplicate `index.html` as `index.fi.html`, wrap with language toggle |
| Contact form | Add [Formspree](https://formspree.io) or [Netlify Forms](https://www.netlify.com/products/forms/) |
| Analytics | Add [Plausible](https://plausible.io) or Google Analytics script |
| Images hosted locally | Download hero/benefit images and save to an `images/` folder |

---

## Contact

Preventos Informatics Oy — [info@preventos.fi](mailto:info@preventos.fi) — [www.preventos.fi](https://www.preventos.fi)
