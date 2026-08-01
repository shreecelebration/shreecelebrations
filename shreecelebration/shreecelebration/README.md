# Anara Celebrations — Event Management Website

A premium, original event-planning website (design/UX inspired only in *structure*, not
content, branding, or assets, by the brief you gave me). Built with plain HTML5, Tailwind CSS
(via CDN — no build step), vanilla JavaScript, AOS for scroll animations, and Font Awesome icons.

## 1. Open it in VS Code

1. Unzip / copy the `anara-celebrations` folder anywhere on your computer.
2. Open VS Code → `File > Open Folder…` → select `anara-celebrations`.
3. You'll see this structure:
   ```
   anara-celebrations/
   ├── index.html                     ← homepage (all main sections)
   ├── css/style.css                  ← all custom styles (colors, animations)
   ├── js/main.js                     ← all interactivity (nav, gallery, lightbox, etc.)
   └── services/
       ├── birthday-parties.html
       ├── wedding-planning.html
       ├── anniversary-celebrations.html
       ├── baby-shower.html
       ├── corporate-events.html
       └── surprise-decorations.html
   ```

## 2. Preview it live

The easiest way (no npm/node required):

1. Install the **Live Server** extension in VS Code (Extensions panel → search "Live Server" by Ritwick Dey).
2. Right-click `index.html` → **"Open with Live Server"**.
3. Your browser opens the site with auto-reload on every save.

> You can also just double-click `index.html` to open it directly in a browser, but Live
> Server is recommended so relative links and future `fetch()`-based features behave correctly.

## 3. What's on each page

| File | Purpose |
|---|---|
| `index.html` | Hero, About, Services grid, Gallery (filterable), Packages (3 tiers), Testimonials, Contact form + map, Footer |
| `services/*.html` | One dedicated landing page per service: hero, overview, "how it works" process, mini gallery, CTA |

## 4. Things you'll want to customize first

- **Text & pricing** — search each file for the content and edit directly; everything is plain HTML, no template engine.
- **Images** — every image currently uses `https://picsum.photos/seed/...` as a *placeholder*. Replace the `src` with your own photos (recommended: put real images in an `assets/images/` folder and point `src="../assets/images/yourfile.jpg"`).
- **Phone / Email / Address / WhatsApp number** — search for `+91 98765 43210` and `hello@anaracelebrations.com` across all files and replace with your real details. The WhatsApp button uses `https://wa.me/91XXXXXXXXXX` — update the number in every page's `#whatsapp-btn` link.
- **Google Map** — in the Contact section of `index.html`, replace the `q=MG%20Road...` part of the iframe `src` with your own address, or paste an embed code from Google Maps → Share → Embed a map.
- **Colors** — all colors are defined in two places that must stay in sync:
  - `tailwind.config` script block at the top of every HTML file (`plum`, `wine`, `gold`, `ivory`, etc.)
  - CSS variables at the top of `css/style.css` (`:root { --plum: ...; }`)
- **Fonts** — loaded from Google Fonts in the `<head>` of every page (`Fraunces` for headings, `Manrope` for body text).

## 5. Adding a 7th service page later

1. Copy any file from `/services/` (e.g. `birthday-parties.html`) and rename it.
2. Update: `<title>`, meta description, breadcrumb text, icon class, `<h1>`, hero description, overview text/list, process steps, gallery images, and CTA text.
3. Add a link to the new page in the **Services dropdown** and **mobile menu** of every other page's navbar, plus the **footer "Our Services" list**, plus the homepage **Services grid** in `index.html`.

## 6. Form submission

The contact form (`#contact-form` in `index.html`) currently just shows a "Thank you" message on
submit — it does not send data anywhere yet. To make it functional, connect it to a form backend
of your choice (e.g. Formspree, EmailJS, or your own server endpoint) by updating the `<form>` tag's
`action`/`method` and adjusting the submit handler in `js/main.js`.

## 7. Deploying

Since there's no build step, you can deploy this as-is to any static host:
- **Netlify / Vercel**: drag-and-drop the folder, or connect a Git repo.
- **GitHub Pages**: push the folder to a repo and enable Pages on the `main` branch.
- Any shared hosting: upload the folder via FTP — it works exactly as a static site.

## Tech used
- HTML5, Tailwind CSS (Play CDN — no npm install needed)
- Vanilla JavaScript (`js/main.js`)
- AOS (Animate on Scroll) via CDN for scroll-triggered reveals
- Font Awesome 6 via CDN for icons
- Google Fonts: Fraunces (display) + Manrope (body)
