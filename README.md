# RIZKY ADDE RACHMAD | Portfolio Comic

Retro comic book themed single-page portfolio website built with vanilla HTML5, CSS3, and JavaScript ES6+. Ready to deploy on GitHub Pages.

## Features

🎨 **Comic Book Design**: Retro paper aesthetic with thick ink borders, hard shadows, yellow narration boxes, and onomatopoeia effects.

⚡ **Scroll Animations**: Intersection Observer-driven reveals, scroll progress indicator, smooth transitions.

🎯 **Interactive Elements**:
- Tech stack with live filter buttons and hover effects
- Project grid with modal-ready links
- Experience timeline
- Education cards + certificate lightbox gallery
- Contact form with validation and feedback

📱 **Responsive**: Mobile-first design, optimized for 390px to 1440px viewports.

🚀 **Performance**: No build step, no dependencies — pure vanilla tech stack optimized for GitHub Pages.

## File Structure

```
/
├── index.html              # Single-page HTML
├── css/
│   └── style.css          # All styling (comic theme + animations)
├── js/
│   └── main.js            # Vanilla JS (data, rendering, interactivity)
├── assets/
│   └── images/
│       ├── avatar.svg     # Profile avatar (SVG placeholder)
│       ├── logos/         # School & campus logos (placeholder slots)
│       ├── projects/      # Project mockup images (placeholder slots)
│       └── certificates/  # Certificate images (placeholder slots)
└── README.md
```

## Usage

**Local Development:**
```bash
python -m http.server 8080
# Visit http://localhost:8080
```

**Deploy to GitHub Pages:**
1. Push repo to GitHub
2. Enable Pages in repo settings (source: main branch, root directory)
3. Site live at `https://USERNAME.github.io/portofolio-github`

## Customization

### Edit Data
Open `js/main.js` and update:
- `techStack` — skill categories, levels, icons
- `projects` — project cards with repo links
- `experience` — work history timeline
- `education` — school & university info
- `certificates` — certification gallery

### Add Images
Replace placeholder emoji with actual images:
- `assets/images/avatar.svg` → actual profile photo
- `assets/images/logos/logo-sma.png` → school logo
- `assets/images/logos/logo-kampus.png` → university logo
- `assets/images/projects/project-*.png` → project mockups
- `assets/images/certificates/cert-*.png` → certificate scans

### Theme Colors
CSS variables in `css/style.css`:
```css
--paper-bg: #F4EFE6;        /* Background */
--ink-dark: #111111;         /* Primary text/borders */
--accent-yellow: #FFD23F;    /* Narration boxes */
--accent-red: #EE4266;       /* Accents */
--accent-cyan: #3BCEAC;      /* Highlights */
--accent-blue: #2B9EB3;      /* Alternate accent */
```

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile 90+)

**Note**: Intersection Observer API & fetch required (all modern browsers support).

## Performance

- Zero external dependencies
- Single-pass CSS
- Lazy animation triggers via Intersection Observer
- Optimized for fast First Contentful Paint (FCP)
- No layout shifts or jank

## Accessibility

- Semantic HTML5 structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast meets WCAG AA
- Form validation with inline error messages
- Skip-to-content link (implicit via anchor links)

## License

Handcrafted with ❤️ — feel free to modify and deploy.

---

**Last Updated:** Dec 13, 2026  
**Version:** 1.0.0
