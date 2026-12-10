# Mycelia Lab

A static recreation of a Pinterest-style "Mycelia Lab" mushroom shop landing page,
extended with a working (front-end only) cart and checkout.

![Hero](assets/hero-cloche.jpg)

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Landing page: hero, grow kits, lifecycle, journal, club, science stats, footer |
| `cart.html` | Cart with quantity controls, per-line totals and a full price breakdown |
| `checkout.html` | Shipping form, shipping-method choice and live order summary |
| `credits.html` | Photo credits and licences |

## Features

- **Hybrid hero** — a real mushroom photograph, a baked glass-cloche image, and a
  Three.js layer that adds the glass, rim light and drifting spores on top.
  Falls back to a plain photo when WebGL is unavailable.
- **Scroll reveal and float animations**, all disabled under `prefers-reduced-motion`.
- **Cart shared across pages** via `localStorage`, so adding kits on the landing page
  updates `cart.html` and `checkout.html` immediately.
- **Totals** computed in one place (`js/pricing.js`): subtotal, 8% tax, shipping.
- **EN / VI switch** (`js/i18n.js`): swaps text, `lang` attribute, page titles and
  `aria-label`s; remembers the choice; loads Vietnamese-capable fonts only when needed.

## Run it

No build step, no dependencies to install. Either open `index.html` directly, or serve
the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html          landing page (hero 3D is inlined as a module)
cart.html           cart page
checkout.html       checkout page
credits.html        photo credits
css/style.css       all styling
js/pricing.js       products, images, tax + shipping rules, money formatting
js/main.js          reveal, nav, mobile menu, spore canvas, cart storage, newsletter
js/i18n.js          EN/VI dictionary and language switch
assets/             photography
```

## Cart and pricing

Cart contents live in `localStorage` as an object of product name → quantity:

```js
// mycelia_lab_cart
{ "Oyster Kit": 2, "Lion's Mane Kit": 1 }
```

Product prices are keyed by the same English names in `js/pricing.js`:

| Product | Price |
| --- | --- |
| Oyster Kit | $34.00 |
| Lion's Mane Kit | $39.00 |
| Reishi Kit | $44.00 |
| Golden Enoki Kit | $36.00 |

| Rule | Value |
| --- | --- |
| Tax | 8% of subtotal |
| Standard shipping | $5.99, free when subtotal ≥ $75 |
| Express shipping | $12.99 |

Total = subtotal + shipping + tax. Tax is charged on goods only, not on shipping.

## Browser storage

| Key | Contents |
| --- | --- |
| `mycelia_lab_cart` | `{ productName: quantity }` |
| `mycelia_lang` | `"en"` or `"vi"` |

## Tech

Plain HTML, CSS and vanilla JS — no framework, no bundler.
Three.js `0.160.0` from jsDelivr via an import map.
Fonts from Google Fonts: Instrument Sans / Instrument Serif for English,
Be Vietnam Pro / Playfair Display for Vietnamese.

## Limitations

- Checkout is a demo: nothing is sent anywhere and no order is stored. Submitting the
  form clears the cart and shows a confirmation.
- Prices, tax and shipping are hard-coded constants, not a real commerce backend.
- No test suite; changes are verified manually in a browser.

## Credits

Product and journal photography comes from Wikimedia Commons under CC BY 4.0 and
CC BY-SA 3.0 — see `credits.html` for each file, author and licence.
The layout is a practice clone inspired by a Pinterest pin; it is not affiliated with
any real shop.
