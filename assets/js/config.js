/* =====================================================================
   Al-Shaoor Water Supply — BUSINESS DETAILS
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change the WhatsApp number,
   phone, contact form key, address, opening hours and delivery areas.

   Everything marked  PLACEHOLDER  must be replaced before going live.
   Keep the quotation marks and commas exactly as they are.
   ===================================================================== */

window.SITE_CONFIG = {

  /* WhatsApp number that receives orders.  PLACEHOLDER
     Format: country code + number, digits only. No "+", no spaces, no leading 0.
     Example: 0300-1234567  ->  "923001234567"                                   */
  whatsappNumber: "923333515910",

  /* Phone number.  PLACEHOLDER
     phoneDisplay = how it looks on the page.
     phoneLink    = what gets dialled when tapped (start with +92, no spaces).   */
  phoneDisplay: "+92 333 3515910",
  phoneLink: "+923333515910",

  /* Contact form access key from https://web3forms.com (enter the inbox
     that should receive messages; they email you the key). The key is safe
     to publish: it only lets the form send to that inbox.  PLACEHOLDER */
  formAccessKey: "57aae55b-0ec1-461e-bd7c-5bde23cf79a4",

  /* Social media pages, shown as icons in the footer.  PLACEHOLDER
     Replace each link with the address of YOUR page. Leave a line empty ( "" )
     to hide that icon. The WhatsApp icon always shows and uses whatsappNumber. */
  social: {
    facebook:  "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    tiktok:    "https://www.tiktok.com/",
    youtube:   "https://www.youtube.com/"
  },

  /* Physical address, in English and Urdu.  PLACEHOLDER */
  address: {
    en: "[Your street address], Rawalpindi, Pakistan",
    ur: "[آپ کا مکمل پتہ]، راولپنڈی، پاکستان"
  },

  /* Google Maps link for the "Open in Google Maps" button.  PLACEHOLDER
     Open Google Maps, find your location, press Share, copy the link, paste here. */
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Rawalpindi",

  /* Delivery / opening hours, in English and Urdu.  PLACEHOLDER */
  hours: {
    en: "Monday – Saturday, 9:00 am – 7:00 pm",
    ur: "پیر تا ہفتہ، صبح 9 بجے سے شام 7 بجے تک"
  },

  /* Your website address (used for search engines). If it changes, also update
     robots.txt, sitemap.xml and the canonical / og:url lines in each page. */
  siteUrl: "https://aliabdullah1999.github.io/water-purification-business-website/",

  /* REAL PHOTOS.  OPTIONAL
     Save each photo in the assets/img/ folder, then write its file name here.
     While a line is left empty ( "" ) the site shows its drawing instead.
     See assets/img/README.txt for the best sizes.

     Product photos are set per product in content.js (the "image" line).     */
  images: {
    // These four are STOCK PHOTOS (see assets/img/CREDITS.txt). Replace them with
    // your own photos when you have them: save your photo over the file, or put a
    // new file in assets/img/ and change the name here.
    hero: "assets/img/hero.jpg",      // home page, beside the headline
    about: "assets/img/about.jpg",    // About page, above "Our story"
    banner: "assets/img/banner.jpg",  // behind the blue banner on inner pages
    band: "assets/img/band.jpg",       // behind the blue "Ready for fresh water?" and delivery-checker bands

    // Photos shown beside or above the text on individual pages
    home: "assets/img/home.jpg",          // home page, "Our mission" section
    products: "assets/img/products.jpg",  // Products page, beside "Need a regular or bulk supply?"
    quality: "assets/img/quality.jpg",    // Quality page, beside the storage tips
    delivery: "",                         // Delivery page, under the list of areas (empty: no suitable photo yet)
    business: "",                         // Offices & Events page, top (empty: no suitable photo yet)
    clients: "assets/img/clients.jpg"     // Clients page, beside "Are you our customer?"
  },

  /* PHOTO GALLERY on the About page (plant, delivery van, team).  OPTIONAL
     Leave the list empty ( [] ) and the gallery stays hidden. To add a photo,
     put a line like this between the square brackets:
       { image: "assets/img/plant.webp", caption: { en: "Our filling plant", ur: "ہمارا فلنگ پلانٹ" } },  */
  gallery: [],

  /* Certificates / lab reports shown on the Quality page.  OPTIONAL
     Leave the list empty ( [] ) and the section stays hidden.
     To show one: save the image in assets/img/ and add a line like this
     between the square brackets:
       { image: "assets/img/lab-report.jpg", title: { en: "Lab report", ur: "لیب رپورٹ" } },  */
  certificates: [],

  /* Areas shown in the "Do we deliver to your area?" checker.  PLACEHOLDER
     Replace with the areas you really deliver to. Add or remove lines freely;
     each line needs an English name (en) and an Urdu name (ur).                 */
  deliveryAreas: [
    { en: "Saddar, Rawalpindi",           ur: "صدر، راولپنڈی" },
    { en: "Satellite Town, Rawalpindi",   ur: "سیٹلائٹ ٹاؤن، راولپنڈی" },
    { en: "Chaklala Scheme 3, Rawalpindi", ur: "چکلالہ اسکیم 3، راولپنڈی" },
    { en: "Westridge, Rawalpindi",        ur: "ویسٹریج، راولپنڈی" },
    { en: "Gulraiz, Rawalpindi",          ur: "گلریز، راولپنڈی" },
    { en: "Bahria Town, Rawalpindi",      ur: "بحریہ ٹاؤن، راولپنڈی" },
    { en: "I-8, Islamabad",               ur: "آئی ایٹ، اسلام آباد" },
    { en: "G-13, Islamabad",              ur: "جی تھرٹین، اسلام آباد" }
  ]
};
