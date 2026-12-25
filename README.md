# ARCH Lab — Website & Brand Kit
**Addiction, Risk, Culture, and Health Behaviors & Disparities Lab**
Directed by **Antover P. Tuliao, Ph.D., L.P.** · Texas Tech University

This is a zero-maintenance **Path A** static website built with plain HTML, CSS, JavaScript, and structured JSON data files. It requires **no database, no server patching, and no build step**—you can host it for **\$0/month** on GitHub Pages, Cloudflare Pages, or Netlify.

---

## 2-Minute Update Guide (No Coding Required)

| What you want to update | File to edit |
| :--- | :--- |
| **Swap your CV** | Replace `assets/docs/Antover_Tuliao_CV_2026.docx` (or add a PDF and update `"cvFile"` in `data/site.json`) |
| **Add a new publication** | Add an item at the top of `"items"` in `data/publications.json` |
| **Update students / alumni / partners** | Edit `data/people.json` |
| **Upload a Measure or Syntax file** | Drop your PDF / `.R` / `.inp` / `.sps` file into `assets/resources/` and set `"fileUrl": "assets/resources/your-file.pdf"` in `data/research.json` |
| **Update Fall 2028 admissions status** | Edit `"admissions"` in `data/site.json` and `"cycleBanner"` in `data/lab-manual.json` |
| **Update courses or workshops** | Edit `data/teaching.json` |
| **Update lab news / highlights** | Edit `"highlights"` in `data/site.json` |

---

## ARCH Lab Vector Logo Kit (`assets/brand/`)
All four files are infinite-resolution vector SVGs ready for web, PowerPoint/Keynote, posters, and print:
- `arch-lab-icon.svg` — Pure Data-Curve Arch emblem (favicon & social avatar)
- `arch-lab-logo-stacked.svg` — Stacked full logo for light backgrounds
- `arch-lab-logo-stacked-white.svg` — Stacked full logo for dark slides/headers
- `arch-lab-logo-horizontal.svg` — Horizontal lockup for letterhead & web headers

---

## Publishing Live (Phase 3: Execute)
1. **Buy a custom domain** (~\$10–\$15/year) via **Cloudflare Registrar**, **Porkbun**, or **Namecheap** (e.g., `antovertuliao.com` or `archlab-ttu.org`).
2. **Host for \$0/month**:
   - **Option 1 — GitHub Pages:** Upload this folder to a GitHub repository → *Settings → Pages → Deploy from branch (`main` / root)* → enter your custom domain.
   - **Option 2 — Cloudflare Pages / Netlify:** Drag-and-drop this folder (or connect your GitHub repo) → attach your custom domain for automatic free HTTPS.
3. **Optional in-page email delivery:** The Connect form currently opens a pre-filled email draft to `Antover.Tuliao@ttu.edu`. If you want direct one-click form submissions without opening an email app, create a free **Formspree** endpoint and swap the form `submit` handler in `js/app.js`.
