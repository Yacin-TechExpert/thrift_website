# North East Thrift Shop

A modern, responsive thrift clothing website built with **Next.js** and **Tailwind CSS**.

## Features

- Homepage with hero, promo banners, and featured products
- Full shop page with placeholder product cards
- Order modal (name, phone, wilaya, delivery location)
- Admin dashboard at `/admin` (search, delete, mark delivered)
- JSON file storage for orders (`data/orders.json`)
- Mobile-responsive, streetwear-inspired design

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Adding Products

Edit `src/data/products.ts`:

```ts
{
  id: "13",
  name: "Your Item Name",
  price: 3000,
  category: "Tops",
  featured: true,
  image: "/images/your-photo.jpg", // optional — add photos to public/images/
}
```

## Admin Dashboard

Visit **http://localhost:3000/admin** to view and manage all orders.

Orders are saved automatically to `data/orders.json` when customers submit the order form.

## Pages

| Route     | Description        |
|-----------|--------------------|
| `/`       | Homepage           |
| `/shop`   | All products       |
| `/about`  | About page         |
| `/contact`| Contact info       |
| `/admin`  | Orders dashboard   |

## Customization

- **Logo & images:** `public/images/`
- **Contact details:** `src/app/contact/page.tsx`
- **Social links:** `src/components/layout/Footer.tsx`
- **Brand colors:** `src/app/globals.css`

## Tech Stack

- Next.js 16 (App Router)
- Tailwind CSS 4
- Framer Motion
- Local JSON database (easily swappable for Supabase/Firebase)
