# Al-Shaoor Water Supply — Website

A bilingual (English + Urdu) website for Al-Shaoor Water Supply, a bottled drinking water supplier in Rawalpindi and Islamabad. Visitors can order through WhatsApp or send a message through the PHP contact form.

The pages use HTML, CSS and JavaScript; the contact form also requires PHP and Composer dependencies on the web host.

## View it on your computer

Double-click `index.html` to preview the static pages. The PHP contact form only works when served by a PHP-enabled web server with SMTP configured.

## Pages

| Page | File | In top menu |
|---|---|---|
| Home | `index.html` | Yes |
| About | `about.html` | Yes |
| Products | `products.html` | Yes |
| Quality (purification process, storage tips, certificates) | `quality.html` | Footer only |
| Delivery (area checker, area list, how it works) | `delivery.html` | Yes |
| Offices & Events (bulk and regular supply) | `business.html` | Yes |
| Booking (delivery booking form) | `booking.html` | Yes |
| Become a Distributor (registration form) | `distributor.html` | Footer only |
| Clients (reviews) | `clients.html` | Footer only |
| FAQ | `faq.html` | Footer only |
| Contact | `contact.html` | Yes |
| Privacy Policy | `privacy.html` | Footer only |
| Terms & Conditions | `terms.html` | Footer only |
| Refund & Cancellation Policy | `refund.html` | Footer only |
| Security | `security.html` | Footer only |
| Disclaimer | `disclaimer.html` | Footer only |
| Page not found | `404.html` | No |

`sitemap.xml` and `robots.txt` help search engines find the pages. `site.webmanifest` and the icons in `assets/img/` give the site its name and icon when saved to a phone. `_headers` holds security headers for hosts that support it (Netlify, Cloudflare Pages); GitHub Pages ignores it. `.well-known/security.txt` tells researchers how to report a problem, and `.nojekyll` makes GitHub Pages publish that folder.

## Other files

| File | What it holds |
|---|---|
| `assets/js/config.js` | **Your business details**: WhatsApp, phone, contact form key, address, hours, delivery areas, certificates |
| `assets/js/content.js` | **All text** in English and Urdu, plus products, FAQs, testimonials and the other lists |
| `assets/js/main.js` | The shared header, menu and footer, and site behaviour (language switch, WhatsApp links) |
| `assets/css/styles.css` | Colours and layout |

The header, menu, footer and floating WhatsApp button are added to every page by `main.js`, so they only exist in one place.

## Before you go live: replace the placeholders

Search the files for the word `PLACEHOLDER` to find each one.

In `assets/js/config.js`:

- [x] Phone number (`phoneDisplay` and `phoneLink`)
- [x] WhatsApp number (`whatsappNumber`)
- [ ] Contact form access key (`formAccessKey`)
- [ ] Social media links (`social`) — replace each with your own page, or empty the line to hide that icon
- [ ] Address in English and Urdu (`address`)
- [ ] Google Maps link (`mapUrl`)
- [ ] Delivery hours (`hours`)
- [ ] Website address (`siteUrl`)
- [ ] Delivery areas (`deliveryAreas`) — the current list is an example, not your real coverage

In `assets/js/content.js`:

- [ ] Testimonials — the three reviews are samples and show a visible "Sample review" label. Replace them with real customer reviews, then delete the `sample: true` line from each.
- [ ] Purification steps (`process`) — written in general terms. Edit them to match what your plant really does.
- [ ] Privacy policy (`privacy`) — a simple template. Read it and make sure it is true for your business.
- [ ] Terms, refund policy, security page and disclaimer (`terms`, `refund`, `security`, `disclaimer`) — templates, not legal advice. Check every promise in them (especially refunds and cancellations) against how you really work, and have a lawyer review them if you can.
- [ ] Values and "Offices & Events" wording (`values`, `segments`) — check that every promise (for example "no hidden charges", scheduled deliveries) is one you keep.

In `sitemap.xml` and `robots.txt`:

- [ ] The web address is set to `https://aliabdullah1999.github.io/water-purification-business-website/`. If you move to your own domain, replace it everywhere: `siteUrl` in `config.js`, `robots.txt`, `sitemap.xml`, `.well-known/security.txt` and the `canonical`, `og:url` and `og:image` lines near the top of every `.html` file.

In `assets/js/main.js`:

- [ ] Logo — the water-drop mark is a stand-in. See "Add your logo" below.

Also check that the Urdu spelling of the brand, الشعور واٹر سپلائی, is the one you use.

## How to change things

Open the file in any text editor (Notepad works). Change only the text between quotation marks, save, and refresh the browser.

### WhatsApp number

In `assets/js/config.js`:

```js
whatsappNumber: "923333515910",
```

Use the country code and number with digits only: no `+`, no spaces, no leading zero. For example, 0300-1234567 becomes `"923001234567"`. Every WhatsApp button on every page updates from this one line.

### Phone, address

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
- **Ordering.** Each bottle size has an "Add to order" button that turns into a quantity selector. Once anything is added, an order bar appears at the bottom of every page listing the bottles chosen; "Send order on WhatsApp" opens WhatsApp with the whole order (every size and quantity) already written in one message. The order is remembered while the visitor moves between pages and is forgotten when they close the tab. The wording of the message is in `content.js` under `wa.orderHead`, `wa.orderLine` and `wa.orderFoot`.
- **Contact form.** The form sends the visitor's name, phone, email and message through Web3Forms (web3forms.com), so it works on static hosting such as GitHub Pages. Get a free access key at web3forms.com by entering the inbox that should receive messages, then paste it into `formAccessKey` in `assets/js/config.js`. The receiving email address never appears in the site's code. WhatsApp order buttons continue to open WhatsApp.
- **Booking and distributor forms.** `booking.html` takes a delivery booking (bottle size, quantity, area, address, date, time slot, how often) and `distributor.html` takes a distributor application. Both arrive as emails through the same Web3Forms key as the contact form; nothing is stored on the website, so you confirm each booking yourself by phone or WhatsApp. Bottle sizes and areas in the forms come from `content.js` and `config.js`; the time slots are the `booking.slot` lines in `content.js`.
- **Dark mode.** The sun / moon button (in the header, and in the footer on phones) switches between light and dark. Until a visitor chooses, the site follows their device's setting. The dark colours are at the end of `assets/css/styles.css`; `assets/js/theme.js` applies the choice.
- **Page transitions.** In recent browsers, pages cross-fade into each other. Older browsers load pages as usual.
- **Booking extras.** After a booking is sent, a "Send on WhatsApp too" button opens WhatsApp with the same details. With "Remember my details" ticked, name, phone, email, area and address are kept on the visitor's own device and filled in next time.
- **Delivery checker.** Visitors pick their area and see whether delivery is free there, with a button to order or to ask.
- **Search engines.** Every page includes LocalBusiness structured data built from `config.js`; the FAQ page also includes FAQ data.
- **Phones.** On phones a bar stays at the bottom of the screen with two buttons: Call and Order on WhatsApp. Tablets show a floating WhatsApp button instead, and desktop screens have the button in the header.
- **Animations.** The dark banners have slowly moving layers (rings, specks of light, waves), headline words rise in one by one, photos unveil as the visitor scrolls, and a line of large words drifts across the home page (it repeats the `hero.tagline` text). All motion is switched off for visitors whose device is set to reduce motion.
- **Fonts.** English uses Manrope for text and Instrument Serif for headings. Urdu uses Noto Nastaliq Urdu, which is only downloaded when a visitor switches to Urdu, to keep the first load fast on mobile data.

## Deploy

Upload the whole folder: the `.html` files and the `assets` folder. Any static host works, including GitHub Pages, Netlify, Vercel and Cloudflare Pages.

### Netlify (static pages only)

1. Sign in at https://app.netlify.com
2. Go to **Sites** and drag this folder onto the page.
3. The site is live in a few seconds. Add your own domain under **Domain settings**.

Netlify shows `404.html` automatically for missing pages.

### Vercel (static pages only)

1. Put this folder in a GitHub repository.
2. At https://vercel.com choose **Add New → Project** and import the repository.
3. Leave every setting at its default (framework: "Other", no build command) and press **Deploy**.

### Cloudflare Pages (static pages only)

Choose **Workers & Pages → Create → Pages → Upload assets** and upload this folder.

### SMTP contact form setup (PHP hosting)

1. Install the Composer dependency in the site directory by running `composer install --no-dev --optimize-autoloader`. This creates `vendor/`, which is ignored by Git.
2. Configure these environment variables in the hosting control panel or PHP-FPM/Apache environment:
   - `SMTP_HOST`: your SMTP server hostname
   - `SMTP_PORT`: usually `587` for STARTTLS or `465` for SSL
   - `SMTP_USERNAME` and `SMTP_PASSWORD`: SMTP login credentials
   - `SMTP_ENCRYPTION`: `tls` for port 587 or `ssl` for port 465
   - `MAIL_FROM`: a sender address authorized by your SMTP provider
   - `MAIL_TO`: the business inbox that should receive contact messages
3. Ensure the hosting provider makes those variables available to PHP and that outbound SMTP is allowed. Test the form after deploying.

### Ordinary web hosting (cPanel)

Upload all the files and the `assets` folder into `public_html` with the File Manager. Install Composer dependencies on the host or upload the generated `vendor/` directory, then add the SMTP environment variables through your hosting control panel. If the host cannot set environment variables, configure them in its PHP-FPM/Apache environment rather than committing secrets to this repository.

After deploying, put your real web address in `siteUrl` in `assets/js/config.js`, in `sitemap.xml` and in `robots.txt`, and upload those files again.
