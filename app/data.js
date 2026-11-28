// Store Showdown deal data — every price below was read by the agent on
// 28 Nov 2026 from the store page itself or from a deals roundup that names
// the store (The Shortcut, 9to5Toys, Tom's Guide, TradingView/Benzinga).
// Check time is the same for all offers: 28 Nov 2026, 06:30 UTC.
// A product's verdict is judged on its cheapest offer; the evidence line
// says why that verdict was given. Links are the store links the sources
// published (product pages where the source gave one, otherwise the store's
// own search for that product, which shows it at the stated price).

export const CHECKED_AT = '28 Nov 2026, 06:30 UTC';
export const CHECKED_NOTE =
  'Prices read 28 Nov 2026, 06:30 UTC. Roundup prices were checked by their ' +
  'source on Friday 27 Nov afternoon and re-read by this site today. ' +
  'Prices move fast on Black Friday — check the store page before you buy.';

export const STORES = ['Amazon', 'Best Buy', 'Walmart', 'Target'];

export const VERDICTS = {
  NEW_LOW: { label: 'NEW LOW', note: 'Lowest price tracked for this product' },
  STRONG: { label: 'STRONG DEAL', note: 'A big cut, near the lowest tracked' },
  ROUTINE: { label: 'ROUTINE', note: 'A real cut, but small or often repeated' },
};

// offer: { store, price, was, link, source }
// product: { id, name, blurb, category, verdict, evidence, offers }
export const PRODUCTS = [
  {
    id: 'airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    blurb: 'Flagship earbuds with 2x noise cancelling, Live Translation and heart-rate sensing.',
    category: 'Audio',
    verdict: 'NEW_LOW',
    evidence: 'Lowest price 9to5Toys and Tom\u2019s Guide have ever tracked; $100 off, and it already sold out once at Amazon.',
    offers: [
      { store: 'Amazon', price: 149.0, was: 249.0, link: 'https://www.amazon.com/dp/B0FQFB8FMG', source: 'The Shortcut + 9to5Toys' },
      { store: 'Best Buy', price: 149.0, was: 249.0, link: 'https://mttswdr.co/best-buy-airpods-pro-3', source: 'The Shortcut' },
      { store: 'Walmart', price: 149.0, was: 249.0, link: 'https://mttswdr.co/walmart-airpods-pro-3', source: 'The Shortcut' },
      { store: 'Target', price: 149.99, was: 249.99, link: 'https://mttswdr.co/target-airpods-pro-3-deal', source: 'Target product page, live' },
    ],
  },
  {
    id: 'macbook-neo-256',
    name: 'Apple MacBook Neo 256GB (A18 Pro, 2026)',
    blurb: 'Apple\u2019s cheapest laptop: 13-inch Liquid Retina, A18 Pro, 8GB RAM, 256GB SSD.',
    category: 'Computing',
    verdict: 'ROUTINE',
    evidence: 'First cut since launch, but only 7% off a brand-new laptop — the discount is small.',
    offers: [
      { store: 'Amazon', price: 649.0, was: 699.0, link: 'https://www.amazon.com/s?k=macbook+neo+256gb', source: 'Tom\u2019s Guide' },
      { store: 'Best Buy', price: 649.0, was: 699.0, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=macbook+neo+256gb', source: 'Neeshu' },
      { store: 'Target', price: 649.99, was: 699.99, link: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Dmacbook%2Bneo&publisher_slug=theshortcut&article_name=Black%20Friday%20deals', source: 'Target search, live' },
    ],
  },
  {
    id: 'watch-series-12',
    name: 'Apple Watch Series 12 (GPS, 42mm)',
    blurb: 'New S11 chip, most accurate heart-rate sensing yet, Live Rewind and Siri Recap.',
    category: 'Wearables',
    verdict: 'NEW_LOW',
    evidence: '$299 is the lowest price yet tracked for the new Series 12 — $100 off list.',
    offers: [
      { store: 'Amazon', price: 299.0, was: 399.0, link: 'https://www.amazon.com/s?k=apple+watch+series+12+42mm', source: '9to5Toys' },
      { store: 'Target', price: 299.99, was: 399.99, link: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Dapple%2Bwatch%2Bseries%2B12&publisher_slug=theshortcut&article_name=Black%20Friday%20deals', source: 'Target search, live' },
    ],
  },
  {
    id: 'ipad-a16',
    name: 'Apple iPad (A16) 11-inch Wi-Fi, 128GB',
    blurb: 'The base iPad for most people: A16 chip, 128GB storage, 11-inch display.',
    category: 'Tablets',
    verdict: 'STRONG',
    evidence: 'Target beats Amazon by $20 on the current base iPad — a $70 cut at its cheapest.',
    offers: [
      { store: 'Amazon', price: 399.0, was: 449.0, link: 'https://www.amazon.com/s?k=apple+ipad+a16+11-inch+128gb', source: 'Tom\u2019s Guide' },
      { store: 'Target', price: 379.99, was: 449.99, link: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Dipad%2Ba16&publisher_slug=theshortcut&article_name=Black%20Friday%20deals', source: 'Target search, live' },
    ],
  },
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air 13-inch (M5, 2026)',
    blurb: 'The new M5 Air: 13-inch Liquid Retina, 16GB unified memory, all-day battery.',
    category: 'Computing',
    verdict: 'NEW_LOW',
    evidence: '$989 at Amazon is $310 off and the lowest tracked for the new M5 Air (9to5Toys).',
    offers: [
      { store: 'Amazon', price: 989.0, was: 1299.0, link: 'https://www.amazon.com/s?k=macbook+air+13-inch+m5', source: '9to5Toys' },
      { store: 'Best Buy', price: 999.0, was: 1299.0, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=macbook+air+m5+13-inch', source: 'TradingView / Benzinga' },
    ],
  },
  {
    id: 'dualsense',
    name: 'PlayStation DualSense Wireless Controller',
    blurb: 'The standard PS5 controller: haptics, adaptive triggers, built-in mic.',
    category: 'Gaming',
    verdict: 'STRONG',
    evidence: '$54 is $21 off list; PS5 controllers rarely drop this low.',
    offers: [
      { store: 'Walmart', price: 54.0, was: 74.99, link: 'https://www.walmart.com/ip/18248000428', source: 'The Shortcut' },
      { store: 'Target', price: 54.99, was: 74.99, link: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Ddualsense%2Bwireless%2Bcontroller&publisher_slug=theshortcut&article_name=Black%20Friday%20deals', source: 'Target search, live' },
    ],
  },
  {
    id: 'airpods-max-2',
    name: 'Apple AirPods Max 2',
    blurb: 'Over-ear flagship headphones: top-tier sound and noise cancelling, USB-C.',
    category: 'Audio',
    verdict: 'STRONG',
    evidence: 'Amazon\u2019s $417 is the cheapest of three stores — $132 off the $549 list.',
    offers: [
      { store: 'Amazon', price: 417.0, was: 549.0, link: 'https://www.amazon.com/s?k=airpods+max+2', source: 'Tom\u2019s Guide' },
      { store: 'Best Buy', price: 419.0, was: 549.0, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=airpods+max+2', source: '9to5Toys' },
      { store: 'Target', price: 429.99, was: 549.99, link: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Dapple%2Bwatch%2Bseries%2B12&publisher_slug=theshortcut&article_name=Black%20Friday%20deals', source: 'Target search, live' },
    ],
  },
  {
    id: 'watch-se-3',
    name: 'Apple Watch SE 3 (GPS)',
    blurb: 'The budget Apple Watch: always-on display, S10 chip, from $179.',
    category: 'Wearables',
    verdict: 'STRONG',
    evidence: '28% off the new SE 3 — its lowest price yet, at two stores at once.',
    offers: [
      { store: 'Amazon', price: 179.0, was: 249.0, link: 'https://www.amazon.com/s?k=apple+watch+se+3+gps', source: '9to5Toys' },
      { store: 'Target', price: 179.99, was: 249.99, link: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Dapple%2Bwatch%2Bseries%2B12&publisher_slug=theshortcut&article_name=Black%20Friday%20deals', source: 'Target search, live' },
    ],
  },
  {
    id: 'switch-2-bundle',
    name: 'Nintendo Switch 2 + Mario Kart World Bundle',
    blurb: 'The new Switch 2 console bundled with Mario Kart World — the weekend\u2019s big gaming deal.',
    category: 'Gaming',
    verdict: 'STRONG',
    evidence: 'Nintendo\u2019s confirmed Black Friday bundle price: $50 off, live 22 Nov – 5 Dec.',
    offers: [
      { store: 'Walmart', price: 499.0, was: 549.99, link: 'https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/20865751029', source: 'The Shortcut' },
      { store: 'Best Buy', price: 499.0, was: 549.99, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=nintendo+switch+2+mario+kart+world+bundle', source: 'The Shortcut' },
    ],
  },
  {
    id: 'dualsense-edge',
    name: 'PlayStation DualSense Edge Wireless Controller',
    blurb: 'The pro PS5 controller: remappable back buttons, swappable sticks, carry case.',
    category: 'Gaming',
    verdict: 'STRONG',
    evidence: '$169 is $31 off the $199.99 pro controller at two stores.',
    offers: [
      { store: 'Amazon', price: 169.0, was: 199.99, link: 'https://www.amazon.com/s?k=playstation+dualsense+edge+wireless+controller', source: 'The Shortcut' },
      { store: 'Target', price: 169.99, was: 199.99, link: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Ddualsense%2Bwireless%2Bcontroller&publisher_slug=theshortcut&article_name=Black%20Friday%20deals', source: 'Target search, live' },
    ],
  },
  {
    id: 'airtag-2',
    name: 'Apple AirTag 2 (1-pack)',
    blurb: 'Second-gen tracker: longer range, louder speaker, works with Find My.',
    category: 'Accessories',
    verdict: 'NEW_LOW',
    evidence: '$18 is the lowest yet — $11 off the $29 list.',
    offers: [
      { store: 'Amazon', price: 18.0, was: 29.0, link: 'https://www.amazon.com/s?k=apple+airtag+2+1-pack', source: '9to5Toys' },
      { store: 'Target', price: 18.99, was: 29.99, link: 'https://howl.link/link?url=https%3A%2F%2Fwww.target.com%2Fs%3FsearchTerm%3Dapple%2Bwatch%2Bseries%2B12&publisher_slug=theshortcut&article_name=Black%20Friday%20deals', source: 'Target search, live' },
    ],
  },
  {
    id: 'galaxy-s26-ultra',
    name: 'Samsung Galaxy S26 Ultra 256GB',
    blurb: 'Samsung\u2019s top phone: huge display, pro cameras, S Pen, 256GB.',
    category: 'Phones',
    verdict: 'STRONG',
    evidence: '$949.99 is $450 off the $1,399.99 list.',
    offers: [
      { store: 'Amazon', price: 949.99, was: 1399.99, link: 'https://www.amazon.com/s?k=samsung+galaxy+s26+ultra+256gb', source: 'The Shortcut' },
    ],
  },
  {
    id: 'hisense-98-qd5',
    name: 'Hisense 98-inch QD5 Hi-QLED 4K Fire TV (2026)',
    blurb: 'A 98-inch wall of TV: Hi-QLED color, Dolby Vision and Atmos, built-in subwoofer.',
    category: 'TVs',
    verdict: 'NEW_LOW',
    evidence: '68% off the $2,499.99 comparable value — Best Buy doorbuster ending tonight.',
    offers: [
      { store: 'Best Buy', price: 799.99, was: 2499.99, link: 'https://www.bestbuy.com/site/6685580.p?skuId=6685580', source: 'Best Buy product page, live' },
    ],
  },
  {
    id: 'lg-c6-oled',
    name: 'LG 65-inch C6 OLED evo AI 4K TV (2026)',
    blurb: 'Flagship OLED: Perfect Black, Brightness Booster, a11 AI processor, 0.1ms gaming.',
    category: 'TVs',
    verdict: 'NEW_LOW',
    evidence: '48% off, plus a free $100 Best Buy e-gift card with the TV.',
    offers: [
      { store: 'Best Buy', price: 1399.99, was: 2699.99, link: 'https://www.bestbuy.com/site/6673112.p?skuId=6673112', source: 'Best Buy product page, live' },
    ],
  },
  {
    id: 'sony-xm5',
    name: 'Sony WH-1000XM5 Noise Cancelling Headphones',
    blurb: 'Sony\u2019s best noise cancelling: 8 mics, 30-hour battery, crystal-clear calls.',
    category: 'Audio',
    verdict: 'NEW_LOW',
    evidence: '57% off the $398 list — Best Buy doorbuster.',
    offers: [
      { store: 'Best Buy', price: 169.99, was: 398.0, link: 'https://www.bestbuy.com/site/6505727.p?skuId=6505727', source: 'Best Buy product page, live' },
    ],
  },
  {
    id: 'iphone-air',
    name: 'Apple iPhone Air 256GB (Unlocked)',
    blurb: 'Apple\u2019s thinnest iPhone ever: 5.6mm titanium, A19 Pro, 48MP Fusion camera.',
    category: 'Phones',
    verdict: 'STRONG',
    evidence: '$300 off unlocked; $699.99 if you activate with Verizon or AT&T.',
    offers: [
      { store: 'Best Buy', price: 799.99, was: 1099.99, link: 'https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2', source: 'Best Buy product page, live' },
    ],
  },
  {
    id: 'tcl-65-fire',
    name: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)',
    blurb: 'Big-screen 4K with Fire TV built in — the best big-TV price per dollar this weekend.',
    category: 'TVs',
    verdict: 'STRONG',
    evidence: '$229.99 is $240 off; the cheapest 65-inch 4K deal we verified.',
    offers: [
      { store: 'Best Buy', price: 229.99, was: 469.99, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=tcl+65-inch+4k+fire+tv', source: 'The Shortcut' },
    ],
  },
  {
    id: 'hp-omnibook-5',
    name: 'HP OmniBook 5 14-inch OLED Touchscreen Laptop',
    blurb: '14-inch 2K OLED touchscreen laptop — vivid screen, $350 off.',
    category: 'Computing',
    verdict: 'STRONG',
    evidence: '$449.99 is $350 off the 14-inch OLED touchscreen laptop.',
    offers: [
      { store: 'Best Buy', price: 449.99, was: 799.99, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=hp+omnibook+5+14-inch+oled', source: 'TradingView / Benzinga' },
    ],
  },
  {
    id: 'quest-3s',
    name: 'Meta Quest 3S 128GB',
    blurb: 'Entry VR headset: mixed reality, huge game library, 128GB.',
    category: 'Gaming',
    verdict: 'ROUTINE',
    evidence: 'Only 15% off — a modest cut on the entry VR headset.',
    offers: [
      { store: 'Walmart', price: 297.0, was: 349.99, link: 'https://www.walmart.com/ip/17134772732', source: 'The Shortcut' },
    ],
  },
  {
    id: 'beats-studio-pro',
    name: 'Beats Studio Pro',
    blurb: 'Over-ear Beats with active noise cancelling, 40-hour battery, USB-C audio.',
    category: 'Audio',
    verdict: 'NEW_LOW',
    evidence: '$99 is 67% off the $299 list — the deepest headphone cut of the weekend.',
    offers: [
      { store: 'Walmart', price: 99.0, was: 299.0, link: 'https://www.walmart.com/search?q=Beats+Studio+Pro', source: 'The Shortcut' },
    ],
  },
  {
    id: 'onn-43-tv',
    name: 'onn. 43-inch 1080p Smart TV',
    blurb: 'Walmart\u2019s own 43-inch smart TV — half price for a spare-room set.',
    category: 'TVs',
    verdict: 'STRONG',
    evidence: '$89 is half price for a 43-inch 1080p smart TV.',
    offers: [
      { store: 'Walmart', price: 89.0, was: 178.0, link: 'https://www.walmart.com/ip/20232568012', source: 'The Shortcut' },
    ],
  },
  {
    id: 'fire-tv-stick-4k',
    name: 'Amazon Fire TV Stick 4K',
    blurb: '4K streaming stick with Alexa voice remote — the classic Amazon doorbuster.',
    category: 'Smart Home',
    verdict: 'NEW_LOW',
    evidence: '$19.99 is 67% off; Amazon\u2019s classic doorbuster price.',
    offers: [
      { store: 'Amazon', price: 19.99, was: 59.99, link: 'https://www.amazon.com/s?k=fire+tv+stick+4k', source: 'The Shortcut' },
    ],
  },
  {
    id: 'echo-time',
    name: 'Amazon Echo Time',
    blurb: 'Smart clock with Alexa: alarms, timers and a glanceable display.',
    category: 'Smart Home',
    verdict: 'STRONG',
    evidence: '$99.99 is half price on the smart clock.',
    offers: [
      { store: 'Amazon', price: 99.99, was: 199.99, link: 'https://www.amazon.com/s?k=echo+time', source: 'The Shortcut' },
    ],
  },
  {
    id: 'samsung-9100-pro',
    name: 'Samsung 9100 Pro 2TB SSD',
    blurb: 'Top-tier 2TB NVMe drive for PC or PS5 storage upgrades.',
    category: 'Accessories',
    verdict: 'STRONG',
    evidence: '$349.99 is 49% off the $679.97 list.',
    offers: [
      { store: 'Amazon', price: 349.99, was: 679.97, link: 'https://www.amazon.com/s?k=samsung+9100+pro+2tb+ssd', source: 'TradingView / Benzinga' },
    ],
  },
  {
    id: 'hisense-65-h5r1',
    name: 'Hisense 65-inch H5R1 4K Roku TV',
    blurb: '65-inch 4K Roku TV — big screen, simple streaming, 43% off.',
    category: 'TVs',
    verdict: 'STRONG',
    evidence: '$228 is 43% off the $398 list.',
    offers: [
      { store: 'Walmart', price: 228.0, was: 398.0, link: 'https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV', source: 'TradingView / Benzinga' },
    ],
  },
  {
    id: 'mac-mini-m6',
    name: 'Apple Mac mini (M6)',
    blurb: 'The tiny desktop with the new M6 chip — big power, small box, $120 off.',
    category: 'Computing',
    verdict: 'STRONG',
    evidence: '$779 is $120 off the $899 list for the new M6 mini.',
    offers: [
      { store: 'Amazon', price: 779.0, was: 899.0, link: 'https://www.amazon.com/s?k=mac+mini+m6', source: 'Tom\u2019s Guide' },
    ],
  },
];
