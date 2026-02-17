# Framezy - Photography & Custom Framing Website

A modern Next.js 14+ website for Framezy, a professional photography, picture restoration, and custom framing services company.

## 🎨 Features

### Homepage Sections:
1. **Header** - Sticky navigation with links to services, products, about section, and login
2. **Hero Section** - Eye-catching landing with animated background and call-to-action buttons
3. **Services Section** - Three main services with interactive hover effects:
   - Event Photography
   - Picture Restoration (unique service)
   - Printing Services
4. **Products Section** - Frame collections with category filtering:
   - Weddings, Home Decor, Minimalist, Vintage, Casual, Collections
5. **About Section** - Company story with statistics and social proof
6. **Testimonials Section** - Customer reviews carousel with star ratings
7. **CTA Section** - Call-to-action for consultations and contact
8. **Footer** - Complete footer with links, contact info, and quick navigation

## 🛠️ Tech Stack

- **Framework:** Next.js 16.1.6
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI:** React 19
- **Animations:** CSS & React transitions

## 📦 Project Structure

```
framezy/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage (assembles all sections)
│   └── globals.css         # Global styles & Tailwind configuration
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── HeroSection.tsx     # Hero landing section
│   ├── ServicesSection.tsx # Services showcase
│   ├── ProductsSection.tsx # Frame products with filters
│   ├── AboutSection.tsx    # Company about section
│   ├── TestimonialsSection.tsx # Customer testimonials
│   ├── CTASection.tsx      # Call-to-action section
│   └── Footer.tsx          # Footer component
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── next.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm (comes with Node.js)

### Installation

1. Navigate to the project directory:
```bash
cd framezy
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result

## 📝 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the production application
- `npm start` - Start the production server
- `npm run lint` - Run ESLint

## 🎯 Design Highlights

### Color Scheme
- **Primary:** Gray-900 (Dark text/backgrounds)
- **Secondary:** Orange-400 (Accent color)
- **Light:** Gray-50 (Light backgrounds)

### Interactive Elements
- Smooth hover transitions on buttons and cards
- Animated blob backgrounds in hero section
- Service cards expand on hover to show features
- Product cards with gradient overlays
- Testimonials carousel with dot navigation
- Mobile-responsive navigation menu

## 🔧 Customization Guide

### Update Company Information
- Edit contact details in [Footer.tsx](components/Footer.tsx#L50)
- Update phone, email, and address in the CTA Section

### Modify Services
- Edit service data in [ServicesSection.tsx](components/ServicesSection.tsx#L8-L39)
- Add/remove services as needed

### Change Products/Frames
- Update product data in [ProductsSection.tsx](components/ProductsSection.tsx#L12-L60)
- Modify categories and add new frames

### Add Testimonials
- Update testimonials array in [TestimonialsSection.tsx](components/TestimonialsSection.tsx#L10-L37)

### Brand Colors
- Primary colors defined in Tailwind classes (gray-900, orange-400)
- Easy to change globally throughout the app

## 🎓 Integration with Team Modules

This homepage is designed to integrate seamlessly with your team's work:

### Login/Register Module
- Header links to `/login` route
- Team can create their own authentication pages in `app/` directory
- Example: `app/login/page.tsx`, `app/register/page.tsx`

### Products Page
- Products section shows frame collections
- Team can expand with dedicated `/products` page
- Add filtering, detailed views, and cart functionality

### Services Pages
- Services section provides overview
- Team can create detailed service pages: `/services/[service]`
- Add booking/inquiry forms for each service

### Example File Structure for Team
```
framezy/
├── app/
│   ├── page.tsx              # Homepage (current)
│   ├── login/
│   │   └── page.tsx          # Team: Login/Register
│   ├── products/
│   │   ├── page.tsx          # Team: Products listing
│   │   └── [id]/
│   │       └── page.tsx      # Team: Product details
│   ├── services/
│   │   └── [service]/
│   │       └── page.tsx      # Team: Service details
│   └── api/
│       └── ...               # Team: API routes
```

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Automatic deployment on each push

### Deploy to Other Platforms
- The built project is in `.next/` directory
- Can be deployed to any Node.js hosting platform

## 📄 License

This project is a custom build for Framezy. All rights reserved.

## 💡 Notes for Your Team

1. **Standalone Homepage:** This is just the homepage. Your team members can independently work on:
   - Login/Register system
   - Products page with full catalog
   - Services pages with booking
   - Admin dashboard
   - Database integration

2. **Shared Components:** The Header and Footer are used on the homepage. Consider making them shared components if other pages need them.

3. **API Integration Points:** Ready for your team to add:
   - `/api/contact` - Contact form submissions
   - `/api/booking` - Service bookings
   - `/api/products` - Product data fetching
   - `/api/auth` - Authentication endpoints

4. **Next Steps:**
   - Set up a database (PostgreSQL, MongoDB, etc.)
   - Create API routes for backend functionality
   - Build out login/register pages
   - Create dedicated services and products pages
   - Add image optimization and real photos

---

**Built with Next.js + TypeScript + Tailwind CSS**

Happy coding! 🎉
