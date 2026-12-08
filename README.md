# Saravanan Dhanapalan — Executive Portfolio (Developer Handoff)

Clean, zero-dependency static web project built with semantic HTML5, modern CSS3, and Vanilla ES6 JavaScript.

---

## Project Structure

```text
Saravanan-Dhanapalan-Developer-Package/
├── index.html                   # Semantic markup, sections, SVG emblems, and pop-up modals
├── styles.css                   # Royal Maroon & Peach Yellow design system, responsive layout, animations
├── script.js                    # Scroll reveal observer, background canvas particles, 3D tilt, modals & form logic
├── README.md                    # Developer setup and integration guide
└── images/
    ├── saravanan-portrait.jpg   # Hero portrait (1000 x 1024)
    └── saravanan-office.jpg     # Executive desk portrait (1024 x 682)
```

---

## Key Features & Architecture

- **Design System (`styles.css`)**:
  - CSS custom properties in `:root` for Royal Maroon surfaces (`#160206`, `#22040b`) and Peach Yellow accents (`#fed69f`, `#ffdfba`).
  - Google Fonts: `Cinzel`, `Cormorant Garamond`, and `Plus Jakarta Sans`.
  - Accessible `prefers-reduced-motion` fallback.
- **Animation System (`styles.css` + `script.js`)**:
  - **Scroll Reveals (`IntersectionObserver`)**: `.anim-pop`, `.anim-curtain`, `.anim-slide-down`, `.anim-slide-left`, `.anim-slide-right`, `.anim-flip-up`, `.anim-zoom-img` with `.seq-1`–`.seq-6` stagger classes.
  - **Background Layer**: Permanent HTML5 `<canvas id="ambientCanvas">` particle loop + drifting ambient gradient orbs + filigree lattice grid.
  - **Interactive Cards**: 3D perspective tilt and pointer-tracking radial spotlight (`.tilt-card`).
  - **Pop-Up Modals**: Quick Inquiry pop-up (`#inquiryModal`) and Portrait Lightbox (`#lightboxModal`) with `Escape` and backdrop dismissal.

---

## Form Integration (`script.js`)

Both `#contactInquiryForm` (page section) and `#modalInquiryForm` (pop-up modal) are handled by `bindInquiryForm(formId, statusId, fieldPrefix)` in `script.js`:
- Fields: `Name`, `Email`, `Phone Number`, `Purpose`.
- Current client-side behavior formats the inquiry and opens WhatsApp (`https://wa.me/919444054299?text=...`).
- **Backend / Email / SMS Integration**: Replace or extend the submit handler inside `bindInquiryForm()` in `script.js` to `fetch()` your REST API endpoint, EmailJS, Web3Forms, or SMTP/WhatsApp Business webhook.

---

## Local Development & Deployment

### Run Locally
```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve .
```
Open `http://localhost:8080` in Chrome.

### Deploy to Production
Upload the project root folder directly to any static host:
- **Netlify / Vercel / Cloudflare Pages / GitHub Pages / cPanel `public_html`** (no build step required).
