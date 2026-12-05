# Street Style
 
A modern e-commerce clothing website for streetwear. Browse products, view details and manage a cart in a fast, responsive storefront. The project is under active development: checkout and Stripe payment processing are the remaining pieces.
 
**[Live Demo](https://street-style-iota.vercel.app)**
 
> **Status: In development.** The storefront and backend are in place. Checkout and payment processing with Stripe are not implemented yet (see the [Roadmap](#roadmap)).
 
---
 
## Table of Contents
 
- [Overview](#overview)
- [Project Status](#project-status)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [License](#license)
 
---
 
## Overview
 
Street Style is a full-stack online clothing store. Customers can explore the product catalog and build up a cart. Product data is stored in a Supabase backend, and the site is deployed on Vercel.
 
---
 
## Project Status
 
| Area | Status |
| --- | --- |
| Storefront UI | Done |
| Product catalog | Done |
| Cart | Done |
| Backend and database (Supabase) | Done |
| Checkout flow | Not started |
| Payment processing (Stripe) | Not started |
| Order confirmation | Planned |
 
---
 
## Features
 
**Available now**
 
- Responsive storefront that works on mobile, tablet and desktop
- Product catalog with product pages
- Shopping cart
- Supabase-powered backend for product data
- Deployed and publicly accessible on Vercel
 
**In progress**
 
- Checkout flow: collecting shipping details and reviewing the order
- Payment processing with **Stripe**
 
---
 
## Tech Stack
 
| Layer | Technology |
| --- | --- |
| Framework | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend and database | Supabase |
| Payments | Stripe (planned) |
| Hosting | Vercel |
 
---
 
## Getting Started
 
### Prerequisites
 
- Node.js 18 or later
- A [Supabase](https://supabase.com) project
- A [Stripe](https://stripe.com) account (only needed once payments are implemented)
 
### Installation
 
```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
 
# 2. Install dependencies
npm install
 
# 3. Configure environment variables
cp .env.example .env.local
 
# 4. Start the development server
npm run dev
```
 
Open [http://localhost:3000](http://localhost:3000) in your browser.
 
> **Note:** If your Supabase project is on the free plan, it can be paused after a period of inactivity. If the app cannot load data, check your project in the Supabase dashboard and restore it.
 
---
 
## Environment Variables
 
Create a `.env.local` file in the project root:
 
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
 
# Stripe (needed once checkout is implemented)
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
```
 
Never commit `.env.local` or real keys to version control. Keep `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` on the server only.
 
---
 
## Available Scripts
 
| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run the linter |
 
---
 
## Deployment
 
The site is deployed on **Vercel**.
 
1. Import the repository into Vercel.
2. Add the environment variables from the section above in the project settings.
3. Make sure the Supabase project is active.
4. Deploy.
 
---
 
## Roadmap
 
- [x] Storefront and responsive layout
- [x] Product catalog
- [x] Shopping cart
- [x] Supabase backend
- [x] Deployment on Vercel
- [ ] Checkout flow (shipping details and order review)
- [ ] Stripe payment processing (Stripe Checkout or Payment Intents)
- [ ] Stripe webhook to confirm payments and record orders
- [ ] Order confirmation page
- [ ] Order confirmation email
 
---
 
## License
 
This project is open source. Add your preferred license here (for example MIT).
 
---
 
Built by [Aurel Golemi](https://github.com/AurelGolemi).
 