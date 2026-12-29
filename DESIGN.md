# Batido's — Design System & UI Blueprint (`DESIGN.md`)

> Exported from the live **Batido's** web app for use in **Google Stitch**.  
> Pair this file with screenshots of the rendered app (Header/Hero, Menu, About, Special Offers, Gallery, Reviews, Booking/Map, and Footer) so Stitch reproduces the exact look, layout, and tone.

---

## 1. Brand Identity
- **Brand Name:** Batido's
- **Tagline (Header):** `Indian & cultural`
- **Location:** Near RPS More, Bailey Road, Patna, Bihar, India
- **Social Handle:** `@BatidosPatna`
- **Logo Asset:** `/assets/aistudio/logo_b5ea95b1.png` (blended on light header via `mix-blend-multiply`)
- **Voice & Tone:** Warm, inviting, editorial hospitality blended with simple, everyday Indian English (especially in About Us and Special Offers).
- **Currency Formatting:** Indian Rupee (`₹1,850.00`), formatted with `en-IN` grouping and `tabular-nums`.

---

## 2. Color Palette (Tailwind v4 `@theme` Tokens)

### Brand & Accent Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-primary` | `#a83300` | Primary CTAs, brand highlights, prices, active nav underline, Non-Veg dot |
| `--color-primary-container` | `#cc4916` | Hover state for primary buttons |
| `--color-primary-fixed` | `#ffdbd0` | Soft warm accent badge/chip background, hero highlight tint |
| `--color-primary-fixed-dim` | `#ffb59d` | Subtle warm accents on dark surfaces |
| `--color-on-primary` | `#ffffff` | Text on primary buttons |
| `--color-on-primary-fixed` | `#390c00` | Dark text on `primary-fixed` pills |
| `--color-secondary` | `#904d00` | Ratings stars, secondary labels, amber accents |
| `--color-secondary-container` | `#fe932c` | Bright saffron highlight |
| `--color-secondary-fixed` | `#ffdcc3` | Warm cream-amber badge background, rating badge circle |
| `--color-on-secondary-fixed` | `#2f1500` | Text on `secondary-fixed` chips |
| `--color-tertiary` | `#9a4023` | Tertiary offer/avatar accent |
| `--color-tertiary-fixed` | `#ffdbd0` | Tertiary badge/avatar background |
| Veg Indicator (Semantic) | `#047857` (`emerald-700`) | Veg dietary icon square/dot & active Veg filter pill |

### Neutrals & Surfaces
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-background` | `#fcf9f8` | Warm off-white page canvas |
| `--color-surface-container-lowest` | `#ffffff` | Cards, sticky header, modals, reservation form card |
| `--color-surface-container-low` | `#f6f3f2` | Alternating section backgrounds (Highlight strip, About, Offers, Reviews), inputs |
| `--color-surface-container` | `#f0eded` | Inactive filter pills, subtle dividers, image placeholders |
| `--color-surface-container-high` | `#eae7e7` | Secondary button backgrounds (WhatsApp Order) |
| `--color-surface-variant` | `#e5e2e1` | Hover background for secondary buttons |
| `--color-on-surface` | `#1c1b1b` | Primary body text & headings |
| `--color-on-surface-variant` | `#59413a` | Muted espresso-brown secondary text |
| `--color-inverse-surface` | `#313030` | Hero overlay base, Footer background, Lightbox backdrop |
| `--color-inverse-on-surface` | `#f3f0ef` | Light text inside Footer |
| `--color-outline` | `#8d7168` | Subtle warm outline |
| `--color-outline-variant` | `#e1bfb5` | Soft hairline borders on outline buttons |
| `--color-error` | `#ba1a1a` | Inline form validation errors |
| `--color-error-container` | `#ffdad6` | Soft background behind inline errors |

---

## 3. Typography

- **Display / Headings Font:** `"Playfair Display", Georgia, serif` (`font-display`)
- **Body / UI Font:** `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` (`font-sans`)
- **Loaded from Google Fonts:** Weights `400..900` (regular & italic) for Playfair Display; `300..800` for Plus Jakarta Sans.

### Type Scale
| Role | Font | Size / Weight | Style Notes |
| :--- | :--- | :--- | :--- |
| Hero Headline (`h1`) | Playfair Display | `36px` mobile → `48px` → `62px` desktop, `600` | Tight leading `1.08`, second line italic `font-normal` in `primary-fixed` |
| Section Headings (`h2`) | Playfair Display | `30px` → `36px`, `600` | `tracking-tight`, `text-wrap: balance` |
| Eyebrow Labels | Plus Jakarta Sans | `11px`, `700` | `uppercase tracking-[0.18em]` in `primary` (`#a83300`) |
| Card / Sub Headings (`h3`) | Playfair Display / Sans | `18px–24px`, `500–600` | Dish titles in Sans (`18px`), Offer titles in Display (`24px`) |
| Body Copy | Plus Jakarta Sans | `15px–16px`, `400` | Relaxed leading `1.625`, `on-surface-variant` |
| Prices / Stats / Times | Plus Jakarta Sans / Display | `16px–24px`, `600–700` | Always `tabular-nums` |
| Buttons & Chips | Plus Jakarta Sans | `11px–14px`, `600–700` | Full pill (`rounded-full`), `whitespace-nowrap` |

---

## 4. Layout, Spacing & Elevation

- **Max Container Width:** `max-w-7xl` (`1280px`) centered with horizontal padding `px-5 sm:px-6 lg:px-12`.
- **Section Rhythm:** Alternating `#fcf9f8` (`background`) and `#f6f3f2` (`surface-container-low`) bands with `py-20` (and `lg:py-24` on About Us).
- **Corner Radius:**
  - Buttons / filter tabs / badges: `rounded-full`
  - Inputs / form selects: `rounded-lg` (`8px`)
  - Menu cards / Offer cards / Gallery tiles / Review cards: `rounded-2xl` (`16px`)
  - Feature containers (Chef Spotlight, Reservation card, Map card): `rounded-3xl` (`24px`)
- **Elevation:** Soft ambient shadows (`shadow-sm` resting, `shadow-md` hover/sticky header, `shadow-xl` hero floating card, hairline borders `border border-surface-container/60`).
- **Motion:**
  - Smooth hover scale (`group-hover:scale-105 duration-500`) on dish & gallery images.
  - Slide-in Cart Drawer & Activity Drawer.
  - Sparkle celebration overlay on table reservation confirmation (`prefers-reduced-motion` supported).

---

## 5. Page Structure & Section Blueprint (Top to Bottom)

### 1. Sticky Header (`Header.jsx`)
- **Height:** `80px` (`h-20`), translucent white (`bg-surface-container-lowest/92 backdrop-blur-xl`), bottom border, `shadow-md`.
- **Left:** Batido's logo image + **Batido's** (Playfair Display bold) + **INDIAN & CULTURAL** eyebrow.
- **Center (Desktop `xl:`):** 6 nav links — `Menu`, `About`, `Special Offers`, `Gallery`, `Reviews`, `Contact` (active link bold `#a83300` with bottom pill bar).
- **Right:** `WhatsApp Order` pill button (`lg:`), circular Cart icon button with primary count badge, circular Chef portrait button (opens Guest Reservations & Orders Activity Drawer with count badge), Mobile hamburger menu toggle (`<xl`).

### 2. Full-Bleed Hero (`HeroSection.jsx`)
- **Min height:** `620px`, dark warm charcoal base (`#313030`) with full-bleed feast photography and dark gradient scrim.
- **12-column grid:**
  - **Left (8 cols):** Glass pill (`Fresh Ingredients · Unforgettable Flavours`), Display headline (`Good Foods.` / *`Great Moments.`*), short subtitle, two CTAs (`Explore Menu` primary solid pill + `Book a Table` glass pill), and frosted 3-stat social proof strip (`4.9 / 5.0 · 1,450+ Diner Reviews`, `100% Farm-to-Fork Direct`, `Wood-Fired Olive & Oak Ember`).
  - **Right (4 cols):** Frosted floating card showcasing **Chef's Signature Selection** — *"Old Delhi Butter Chicken & Smoky Paneer Tikka"*.

### 3. Highlight Strip (`HighlightStrip.jsx`)
- Full-width `#f6f3f2` band with 4 uppercase icon+label items:
  - `Artisanal Hearth Grilling` · `Organic Certified Produce` · `Sommelier Curated Cellar` · `Sustainable Seafood Alliance`.

### 4. Interactive Menu Catalog (`MenuSection.jsx`) — `#menu-catalog`
- **Header:** Eyebrow `Indian Kitchen Catalog`, Heading `Authentic Veg & Non-Veg Classics`, right-aligned primary pill `View Active Tray (0)`.
- **Filter Controls Row:**
  - Scrollable category pills: `All Dishes`, `Chef's Signature`, `Tandoor & Kebabs`, `Royal Curries`, `Biryani & Rice`, `South Indian & Chaat`, `Artisan Breads`, `Desserts & Lassi`.
  - Right cluster: Pill search input (`Search biryani, paneer...`) + 3-way segmented pill toggle (`All` / `Veg` / `Non-Veg`).
- **Grid:** Unified 3-column responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7`).
  - Shows **6 dishes initially** on unfiltered view, with a centered outline pill toggle: `See More (10 More Dishes)` / `Show Less Menu`. (Filters/search immediately show all matching dishes.)
  - **Menu Card Pattern:** `aspect-[4/3]` photo (or styled cream gradient placeholder with `UtensilsCrossed` icon for items without photos yet), top-left badge chip (`Bestseller`, `Chef's Choice`, etc.), bottom-right frosted `Veg`/`Non-Veg` square-dot mark, rating (`★ 4.9 (142)`) + INR price row, title, concise description, bottom hairline footer with origin/region + `Add to Order` primary pill (switches to inline `- qty +` stepper when added).
  - Clicking photo or title opens **Dish Detail Modal (`DishModal.jsx`)** with ingredients, spice level, pairing, prep time, and multi-quantity add.

### 5. About Us (`PhilosophySection.jsx`) — `#about-section`
- **Background:** `#f6f3f2`, 12-column split (6/6).
- **Left:** Eyebrow `About Us`, Heading `Fresh Food, Real Taste & Warm Hospitality`, two simple everyday-English paragraphs highlighting 30+ local farms across Bihar/Punjab/India and real clay tandoor baking, plus 4 white stat cards (`14+ Years Experience`, `30+ Local Farms`, `120k Happy Customers`, `4.9★ Guest Rating`).
- **Right:** Staggered 2-column visual collage — farm vegetable crate + `Real Charcoal Cooking` white card (left); `Fresh & Clean Kitchen` solid primary `#a83300` card + open hearth photo (right).

### 6. Chef Spotlight (`ChefSpotlight.jsx`)
- Single elevated rounded-3xl white card split 5/7:
  - Left: Portrait photo of Chef Julien Blanc with bottom dark glass caption bar.
  - Right: `Master Gastronomer` secondary-fixed pill, quote heading (`“Food is emotion plated with intention.”`), narrative, two award/book rows, and inline arrow CTA `Reserve the Chef's Private Degustation Counter`.

### 7. Special Offers (`ExperiencesSection.jsx`) — `#offers-section`
- **Background:** `#f6f3f2`, centered header (`Special Offers` / `Deals & Weekend Specials`).
- **3-column equal card grid:**
  1. **Weekend Family Dinner Combo** (`Every Friday & Saturday`) — `₹1,850 / person` · Primary pill `Book Table`
  2. **Evening Snacks & Chai Offer** (`Tuesday & Wednesday · 5:00 – 8:00 PM`) — `20% Off` · Secondary pill `Book Offer`
  3. **Sunday Lunch & Live Music** (`Every Sunday · 11:00 AM – 3:00 PM`) — `₹1,250 / person` · Secondary pill `Book Sunday`
- Clicking any offer pre-fills and scrolls down to the Table Reservation form.

### 8. Gallery Bento Grid (`GallerySection.jsx`) — `#gallery-section`
- **Header:** `Visual Atmosphere` / `Glimpse Into The Dining Room` + right link `Follow @BatidosPatna`.
- **Top Bento (3 real attached photos):**
  - Left (`md:col-span-7`): 2 stacked `290px`-tall landscape tiles (`Batido's Counter & Storefront` & `Signature Raj Kachori` rotated `-90deg` upright).
  - Right (`md:col-span-5`): 1 tall `596px` portrait tile (`The Batido's Lounge`).
- **Explore More Toggle:** Centered outline pill `Explore More (3 More Photos)` / `Show Less` reveals a 3-column portrait (`aspect-[3/4]`) row (`Loaded Pizza Spread`, `Chilli Paneer & Manchurian`, `Indian Dessert Platter`).
- **Lightbox Modal:** Dark translucent overlay with arrow key & button navigation across all 6 photos.

### 9. Reviews (`ReviewsSection.jsx`) — `#reviews-section`
- **Background:** `#f6f3f2`.
- **Top Banner:** White horizontal rating bar with circular amber `4.9` badge, 5 stars, `Rated 4.9/5 by 1,450+ Diners`, and `Google Verified Reviews · OpenTable Diners' Choice 2025`.
- **3-Column Testimonial Grid:** White cards with 5 stars, italic quote, hairline divider, colored initial avatar circle (`AS`, `RD`, `MI`), name & role.

### 10. Table Reservation & Patna Map (`ReservationSection.jsx`) — `#reservation-anchor`
- **12-column split (7/5):**
  - **Left (7 cols):** Elevated white `rounded-3xl` booking form (`Guaranteed Seating` / `Reserve Your Table`) with date, time slot, party size, seating area, full name, phone number, special notes, inline validation, and full-width primary pill CTA `Confirm Instant Table Reservation`. Triggers a sparkle greeting modal (`ReservationCelebration.jsx`) with ID prefix `BT-`.
  - **Right (5 cols):** Elevated white `rounded-3xl` location card (`Directions & Hours` / `RPS More, Patna`), interactive **Google Map** (`RestaurantMap.jsx`), daily hours table, and `Need Private Event or Pickup?` WhatsApp Concierge banner.

### 11. Footer (`Footer.jsx`)
- **Background:** Dark charcoal `#313030` (`inverse-surface`).
- **4-Column Grid:** Brand summary + icon buttons, `Curated Navigation`, `Service Hours & Location` (RPS More, Bailey Road, Patna + Google Maps link), `Reserve & Connect` (WhatsApp button + newsletter email signup pill form).
- **Bottom Legal Bar:** `© 2025 Batido's Hospitality Group. All rights reserved.` + `Privacy Policy`, `Terms of Service`, `Concierge Desk`.

---

## 6. Interactive Drawers, Modals & States
- **Cart Drawer (`CartDrawer.jsx`):** Slide-over right tray; starts empty (`[]`) for new visitors and persists via `localStorage`. Supports quantity controls, item removal, fulfillment (`Delivery` / `Pickup` / `Dine-In`), payment choice (`UPI` / `Card` / `Pay at Table`), GST calculation (9%), and order confirmation.
- **Activity Drawer (`ActivityDrawer.jsx`):** Shows locally saved table bookings and food orders with cancellation button for reservations.
- **Dish Detail Modal (`DishModal.jsx`):** Larger dish view, ingredients chips, spice level, pairing recommendation, multi-qty add button.
- **Toast Notification (`Toast.jsx`):** Floating bottom feedback toast (`3.2s` auto-dismiss).

---

## 7. Real Project Image Assets (in `/public/assets/aistudio/`)
- Logo: `/assets/aistudio/logo_b5ea95b1.png`
- Gallery 1 (Storefront): `/assets/aistudio/dining_cbd97e3d.png`
- Gallery 2 (Raj Kachori — rotate `-90°` CCW): `/assets/aistudio/rajkachori_bc5033a8.jpeg`
- Gallery 3 (Lounge): `/assets/aistudio/dining2_6c405045.png`
- Gallery 4 (Loaded Pizza Spread): `/assets/aistudio/22222_dd8e17e0.jpeg`
- Gallery 5 (Chilli Paneer & Manchurian): `/assets/aistudio/1111_d3cc9180.jpeg`
- Gallery 6 (Indian Dessert Platter): `/assets/aistudio/111_b950a1c7.jpeg`
