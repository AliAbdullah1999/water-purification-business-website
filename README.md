# Al-Shaoor Water Supply — Website

A bilingual (English + Urdu) website for Al-Shaoor Water Supply, a bottled drinking water supplier in Rawalpindi and Islamabad. Visitors order through WhatsApp.

It is a plain static site: HTML, CSS and JavaScript. There is nothing to install and nothing to build.

## View it on your computer

Double-click `index.html`. It opens in your browser.

## Pages

| Page | File | In top menu |
|---|---|---|
| Home | `index.html` | Yes |
| About | `about.html` | Yes |
| Products | `products.html` | Yes |
| Quality (purification process, storage tips, certificates) | `quality.html` | Footer only |
| Delivery (area checker, area list, how it works) | `delivery.html` | Footer only |
| Offices & Events (bulk and regular supply) | `business.html` | Footer only |
| Clients (reviews) | `clients.html` | Footer only |
| FAQ | `faq.html` | Footer only |
| Contact | `contact.html` | Yes |
| Privacy Policy | `privacy.html` | Footer only |
| Page not found | `404.html` | No |

`sitemap.xml` and `robots.txt` help search engines find the pages.

## Other files

| File | What it holds |
|---|---|
| `assets/js/config.js` | **Your business details**: WhatsApp, phone, email, address, hours, delivery areas, certificates |
| `assets/js/content.js` | **All text** in English and Urdu, plus products, FAQs, testimonials and the other lists |
| `assets/js/main.js` | The shared header, menu and footer, and site behaviour (language switch, WhatsApp links) |
| `assets/css/styles.css` | Colours and layout |

The header, menu, footer and floating WhatsApp button are added to every page by `main.js`, so they only exist in one place.

## Before you go live: replace the placeholders

Search the files for the word `PLACEHOLDER` to find each one.

In `assets/js/config.js`:

- [ ] WhatsApp number (`whatsappNumber`)
- [ ] Phone number (`phoneDisplay` and `phoneLink`)
- [ ] Email (`email`)
- [ ] Address in English and Urdu (`address`)
- [ ] Google Maps link (`mapUrl`)
- [ ] Delivery hours (`hours`)
- [ ] Website address (`siteUrl`)
- [ ] Delivery areas (`deliveryAreas`) — the current list is an example, not your real coverage

In `assets/js/content.js`:

- [ ] Testimonials — the three reviews are samples and show a visible "Sample review" label. Replace them with real customer reviews, then delete the `sample: true` line from each.
- [ ] Purification steps (`process`) — written in general terms. Edit them to match what your plant really does.
- [ ] Privacy policy (`privacy`) — a simple template. Read it and make sure it is true for your business.
- [ ] Values and "Offices & Events" wording (`values`, `segments`) — check that every promise (for example "no hidden charges", scheduled deliveries) is one you keep.

In `sitemap.xml` and `robots.txt`:

- [ ] Replace `https://www.example.com` with your real web address.

In `assets/js/main.js`:

- [ ] Logo — the water-drop mark is a stand-in. See "Add your logo" below.

Also check that the Urdu spelling of the brand, الشعور واٹر سپلائی, is the one you use.

## How to change things

Open the file in any text editor (Notepad works). Change only the text between quotation marks, save, and refresh the browser.

### WhatsApp number

In `assets/js/config.js`:

```js
whatsappNumber: "923000000000",
```

Use the country code and number with digits only: no `+`, no spaces, no leading zero. For example, 0300-1234567 becomes `"923001234567"`. Every WhatsApp button on every page updates from this one line.

### Phone, email, address

Same file. `phoneDisplay` is what visitors see; `phoneLink` is what gets dialled, so write it as `+92...` with no spaces. The address has an English line (`en`) and an Urdu line (`ur`).

### Text

In `assets/js/content.js`, every piece of text appears twice: once under `en` and once under `ur`. Change both so the two languages stay in step.

Change wording in `content.js`, not in the `.html` files. The English text inside the HTML files is only a fallback and is replaced when the page loads.

### Products, FAQs, testimonials and other lists

These are lists in `assets/js/content.js`. To add an item, copy an existing block from `{` to `},` and paste it below, then edit the text. To remove one, delete its block.

### Real photos

The site shows drawings until you add photos. Each photo is optional and can be added on its own.

1. Save the photo in `assets/img/`. The file `assets/img/README.txt` lists suggested names and sizes.
2. Write its file name in the matching place:
   - Home page main photo, About page photo, banner behind page titles: `images` in `assets/js/config.js`
   - A photo of each bottle size: the `image` line of that product in `assets/js/content.js`
   - Plant, van and team photos for the About page gallery: `gallery` in `assets/js/config.js`

For example, in `config.js`: `hero: "assets/img/hero.webp",`

### Certificates and lab reports

Save the image in `assets/img/`, then add it to `certificates` in `assets/js/config.js` (an example line is shown there). The section on the Quality page stays hidden until the list has at least one item.

### The menu

The list of pages is at the top of `assets/js/main.js` under `PAGES`. Set `nav: true` to show a page in the top menu, or `nav: false` to keep it in the footer only.

### Add your logo

1. Save your logo as `assets/img/logo.png`.
2. In `assets/js/main.js`, find the comment that starts with `LOGO:` and follow the instruction there.

### Colours

The brand colours are at the top of `assets/css/styles.css`, under `:root`.

## How the site works

- **Language.** The `EN | اردو` switch changes all text and flips the layout to right-to-left for Urdu. The visitor's choice is remembered on every page. A link ending in `?lang=ur` opens a page directly in Urdu, which is useful for sharing.
- **Ordering.** Each product has a quantity selector. "Order on WhatsApp" opens WhatsApp with the size and quantity already written in the message.
- **Contact form.** The form opens WhatsApp with the visitor's name, phone and message filled in. It does not send email, so no server or form service is needed.
- **Delivery checker.** Visitors pick their area and see whether delivery is free there, with a button to order or to ask.
- **Search engines.** Every page includes LocalBusiness structured data built from `config.js`; the FAQ page also includes FAQ data.
- **Phones.** On phones a bar stays at the bottom of the screen with two buttons: Call and Order on WhatsApp. On larger screens a floating WhatsApp button is shown instead.
- **Animations.** Sections fade in as the visitor scrolls, and the hero bottle and bubbles move gently. All motion is switched off for visitors whose device is set to reduce motion.
- **Fonts.** English uses Inter for text and Plus Jakarta Sans for headings. Urdu uses Noto Nastaliq Urdu, which is only downloaded when a visitor switches to Urdu, to keep the first load fast on mobile data.

## Deploy

Upload the whole folder as it is. Keep all the `.html` files and the `assets` folder together.

### Netlify (easiest)

1. Sign in at https://app.netlify.com
2. Go to **Sites** and drag this folder onto the page.
3. The site is live in a few seconds. Add your own domain under **Domain settings**.

Netlify shows `404.html` automatically for missing pages.

### Vercel

1. Put this folder in a GitHub repository.
2. At https://vercel.com choose **Add New → Project** and import the repository.
3. Leave every setting at its default (framework: "Other", no build command) and press **Deploy**.

### Cloudflare Pages

Choose **Workers & Pages → Create → Pages → Upload assets** and upload this folder.

### Ordinary web hosting (cPanel)

Upload all the files and the `assets` folder into `public_html` with the File Manager.

After deploying, put your real web address in `siteUrl` in `assets/js/config.js`, in `sitemap.xml` and in `robots.txt`, and upload those files again.
