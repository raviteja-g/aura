# Aura Silks – Shopping Catalog Website

A modern, mobile-first static website for Dharmavaram Silk Sarees — handwoven silk from Andhra Pradesh.

## Features
- 12 Dharmavaram Silk Saree product listings (Bridal, Festive, Casual, New Arrivals)
- Filter by category, color, price range; full-text search
- Cart with localStorage persistence and quantity management
- WhatsApp order button on each product and cart page
- Enquiry form (Formspree) on contact page
- Responsive, mobile-first design — works on all screen sizes
- Zero build tools — pure HTML, CSS, Vanilla JS

---

## Deploy to GitHub Pages (Free Hosting)

1. **Initialize git and push:**
   ```bash
   cd /path/to/this/folder
   git init
   git add .
   git commit -m "Initial commit: Aura Silks website"
   # Create a new PUBLIC repo on github.com, then:
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git branch -M main
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repo → **Settings** → **Pages**
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)`
   - Click **Save**
   - Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO/`

---

## Customization Checklist

Before going live, update these placeholders:

### 1. WhatsApp Number
Search for `919876543210` across all files and replace with your actual WhatsApp number (country code + number, no spaces or +).

Files to update:
- `js/products.js` — `const WHATSAPP_NUMBER = "919876543210"`
- `index.html`, `catalog.html`, `cart.html`, `contact.html` — footer and float button links

### 2. Contact Form (Formspree)
1. Go to [formspree.io](https://formspree.io) → create a free account
2. Create a new form → copy your form ID (e.g. `xqkgpabz`)
3. In `contact.html`, replace `YOUR_FORM_ID`:
   ```html
   <form action="https://formspree.io/f/xqkgpabz" method="POST">
   ```

### 3. Business Details
- Store name, address, email in footers of all pages
- Copyright year in footers
- Social media links (Facebook, Instagram)

### 4. Product Photos
Replace the `picsum.photos` placeholder images in `js/products.js` with actual product photos:
```js
image: "images/saree-bridal-crimson.jpg",  // or a CDN URL
```

### 5. Product Details & Prices
Edit the `PRODUCTS` array in `js/products.js` to match your actual inventory, prices, and descriptions.

---

## File Structure

```
├── index.html          Home page (hero + featured products + brand story)
├── catalog.html        Full product grid with filters
├── cart.html           Cart review + WhatsApp order
├── contact.html        Enquiry form + contact details
├── css/
│   ├── variables.css   Color palette, fonts, spacing tokens
│   ├── base.css        Reset, typography, layout utilities
│   ├── components.css  Navbar, cards, buttons, footer
│   └── pages.css       Page-specific styles
├── js/
│   ├── products.js     Product data array + helper functions
│   ├── cart.js         Cart logic (localStorage)
│   ├── catalog.js      Filtering, search, rendering
│   └── main.js         Navbar, scroll-reveal, active links
├── images/             Add your product photos here
└── .nojekyll           Prevents GitHub Pages from running Jekyll
```

---

## Local Preview

No build step needed. Just open `index.html` in a browser:
```bash
# Option 1: open directly
open index.html

# Option 2: simple local server (Python)
python3 -m http.server 8000
# then visit http://localhost:8000

# Option 3: npx
npx serve .
```
