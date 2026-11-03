# TRUST CONNECT — Corporate Website

Premium corporate website for **TRUST CONNECT**, a Business Communication &
Telecom Solutions provider. Built with Next.js (App Router), TypeScript,
Tailwind CSS and Lucide React icons.

## Tech Stack

- **Next.js 15** (App Router, static export friendly)
- **React 19** + **TypeScript 5**
- **Tailwind CSS 3.4** with a custom brand theme
- **Lucide React** icons
- **Plus Jakarta Sans** (Google Fonts, self-optimised by Next)

## Brand

| Token           | Value     |
| --------------- | --------- |
| Primary Purple  | `#5014B8` |
| Secondary Orange| `#FF7900` |
| Dark Background | `#171126` |
| Light Background| `#F8F7FC` |
| White           | `#FFFFFF` |

The official logo (`public/logo.webp`) is used unmodified in the navbar, footer
and favicon.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Pages (11)

| Route                      | Page                         |
| -------------------------- | ---------------------------- |
| `/`                        | Home                         |
| `/about`                   | About Us                     |
| `/services`                | Services (overview)          |
| `/bulk-sms`                | Bulk SMS Services            |
| `/whatsapp-business-api`   | WhatsApp Business API        |
| `/voice-api`               | Voice API Solutions          |
| `/cloud-telephony`         | Cloud Telephony              |
| `/otp-services`            | OTP & Verification Services  |
| `/contact`                 | Contact Us (form + map)      |
| `/privacy-policy`          | Privacy Policy               |
| `/terms-conditions`        | Terms & Conditions           |

Plus a custom `not-found` (404) page.

## Project Structure

```
src/
├─ app/                    # App Router pages + root layout
├─ components/
│  ├─ layout/              # Navbar, Footer, FloatingActions (WhatsApp)
│  ├─ sections/            # Homepage + shared sections
│  ├─ ui/                  # Button, Container, Logo, ServiceCard, …
│  ├─ ServicePageTemplate  # Reusable template for service pages
│  ├─ ContactForm          # Validated enquiry form (client)
│  └─ LegalContent         # Shared layout for legal pages
└─ lib/
   ├─ site.ts              # Company info, nav, WhatsApp helper
   ├─ services.ts          # Single source of truth for all services
   └─ utils.ts             # cn() class helper
```

## Features

- Sticky, responsive navigation with a services dropdown and mobile menu
- Contact form with client-side validation (name, email, phone, message)
- Click-to-call, clickable email, and a floating WhatsApp enquiry button
- Google Maps embed for the office address
- SEO metadata per page, Open Graph tags, sitemap-friendly static routes
- Fully responsive, accessible UI with subtle animations

## Note

No backend is connected. The contact form validates and confirms on the client
so visitors can follow up by phone, email or WhatsApp. API code samples shown on
the site are illustrative only.

## Contact

**TRUST CONNECT** · +91 8826031870 · trustconnect984@gmail.com
Room 112, 2-A/3, S/F Front Side, Kundan Mansion, Asaf Ali Road, Turkman Gate,
Delhi, New Delhi – 110002, India.
