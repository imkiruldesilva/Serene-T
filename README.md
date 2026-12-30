# Serene Srilanka Tours — Luxury Sri Lanka Tourism Platform

A full-stack luxury tourism website and administration dashboard built for **Serene Srilanka Tours**, headquartered in **Moragalla, Sri Lanka**.

## Key Features

- **Brand & Visual Identity**: Obsidian black (`#080808`), dark charcoal (`#171717`), crisp white (`#FFFFFF`), and luxury golden yellow (`#FFC400`) palette with Playfair Display, Montserrat, and Poppins typography.
- **Session-Aware Animated Intro**: Golden glowing emblem reveal with tagline *"Discover the Beauty of Sri Lanka"*, Skip Intro button, `prefers-reduced-motion` support, and one-time-per-session playback.
- **Full-Stack Dynamic Content**:
  - **Tours**: Dynamic catalog, search & filters, detailed day-by-day itineraries, stops timeline, image galleries, and Schema.org `TouristTrip` markup.
  - **Destinations**: Dedicated guides for Moragalla Beach, Bentota, Sigiriya, Ella, Kandy, Galle Fort, Yala National Park, Mirissa, Nuwara Eliya, and Udawalawe.
  - **Photography Gallery**: Masonry layout, 7 category filters, lightbox viewer, auto-optimized WebP media, and genuine Sri Lankan photography attribution.
  - **Future-Only Booking System**: Strict frontend + backend validation rejecting past dates and ensuring departure > arrival, auto-calculating days & nights, saving inquiries to SQLite, and opening formatted WhatsApp inquiries (`https://wa.me/94770121900`).
  - **Customer Reviews**: Public review submission (defaulting to `Pending`), anti-spam rate limiting, honeypot protection, and admin moderation.
  - **Secure Admin Dashboard (`/admin`)**: HTTP-only JWT cookie authentication, `bcryptjs` hashed passwords, password rotation, and full CRUD for Tours, Destinations, Gallery, Reviews, Inquiries, and Website Settings.

## Tech Stack

- **Frontend**: React 18, Vite, React Router DOM, GSAP + ScrollTrigger, Framer Motion, Lucide Icons, Custom CSS3 Design Tokens
- **Backend**: Node.js (`>=22.5.0`), Express, `node:sqlite`, `bcryptjs`, `jsonwebtoken`, `multer`, `sharp` (WebP optimization), `helmet`, `cookie-parser`

## Project Setup & Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and populate your secure credentials:
```bash
cp .env.example .env
```
In `.env`, configure:
- `PORT=5000`
- `JWT_SECRET` — long random secret string (at least 32 characters)
- `ADMIN_USERNAME` — initial administrator username
- `ADMIN_PASSWORD` — initial administrator password (seeded with bcrypt on first startup; never commit `.env`)
- `DB_PATH=./database/serene.sqlite`

### 3. Run in Development
Starts both the Express API (`http://localhost:5000`) and Vite frontend (`http://localhost:5173`):
```bash
npm run dev
```

### 4. Production Build & Start
```bash
npm run build
npm start
```
On Windows, you can also double-click `Start-Serene-Tours.bat` to automatically build (if needed), start the Express server, and open `http://localhost:5000`. (Opening `index.html` directly via `file://` while the server is running automatically redirects to `http://localhost:5000`.)

## Admin Dashboard Access

1. Ensure `ADMIN_USERNAME` and `ADMIN_PASSWORD` are set in your private `.env` file before the first server boot.
2. Navigate to `/admin` to sign in.
3. Visit **Admin → Settings → Change Administrator Password** to rotate credentials anytime.

## Deployment Notes

- **Frontend**: Deploy `dist/` to **Vercel** or **Netlify** (configure `/api` and `/uploads` proxy/rewrites to your Node backend URL).
- **Backend**: Deploy the Node.js Express service (`npm start`) to **Render**, **Railway**, **Fly.io**, or a VPS with persistent volume storage for `database/` and `server/uploads/` (and HTTPS enabled so secure cookies operate properly).
- **SEO**: Dynamic XML sitemap served at `/sitemap.xml` alongside `public/robots.txt`.

## License & Photography Credits

Authentic Sri Lankan photographs used in the initial seed are sourced from Wikimedia Commons under Creative Commons licences; attributions and licences are stored in `public/images/attributions.json` and within the gallery database.
