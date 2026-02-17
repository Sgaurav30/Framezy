# Framezy - Team Integration Guide

## 🎯 Project Overview

Your Framezy website is now set up with a professional, modern homepage. The project is structured to allow multiple team members to work independently on different features while keeping the code organized and maintainable.

## 📂 Current Homepage Components

The homepage includes these sections that are already complete and ready to use:

1. **Header** - Navigation menu with logo and links
2. **Hero Section** - Eye-catching landing page with animations
3. **Services Section** - Showcases your three services:
   - Event Photography
   - Picture Restoration ✨ (Your unique service)
   - Printing Services
4. **Products Section** - Frame collections with category filters
5. **About Section** - Company story and statistics
6. **Testimonials** - Customer testimonials carousel
7. **CTA Section** - Call-to-action for bookings
8. **Footer** - Links, contact info, and branding

## 🤝 Team Collaboration Structure

### Recommended Task Division

**Team Member 1: Login & Authentication**
- Location: `app/login/` and `app/register/`
- Tasks:
  - Create login page
  - Create registration page
  - Set up authentication system
  - Connect to database
  - Create user profile pages

**Team Member 2: Products & Services Pages**
- Location: `app/products/` and `app/services/`
- Tasks:
  - Create detailed products page
  - Create product detail pages (`app/products/[id]/`)
  - Create detailed services pages
  - Add filtering and search
  - Add to cart functionality (if e-commerce)

**Team Member 3: API & Backend**
- Location: `app/api/`
- Tasks:
  - Create API routes for contact forms
  - Create API routes for product data
  - Create API routes for bookings
  - Database integration
  - Email notifications

**Team Member 4: Admin Dashboard**
- Location: `app/admin/`
- Tasks:
  - Create product management
  - Create service management
  - Order/booking management
  - Analytics and reports

## 📁 Directory Structure for Team Work

```
framezy/
├── app/
│   ├── page.tsx                    # MAIN HOMEPAGE (provided)
│   ├── layout.tsx                  # Root layout (provided)
│   ├── globals.css                 # Global styles (provided)
│   │
│   ├── login/                      # TEAM MEMBER 1
│   │   ├── page.tsx               # Login page
│   │   └── layout.tsx             # Auth layout
│   │
│   ├── register/                   # TEAM MEMBER 1
│   │   └── page.tsx
│   │
│   ├── products/                   # TEAM MEMBER 2
│   │   ├── page.tsx               # Products listing
│   │   └── [id]/
│   │       └── page.tsx           # Product details
│   │
│   ├── services/                   # TEAM MEMBER 2
│   │   └── [service]/
│   │       └── page.tsx           # Service details
│   │
│   ├── api/                        # TEAM MEMBER 3
│   │   ├── contact/
│   │   │   └── route.ts           # Contact form API
│   │   ├── products/
│   │   │   ├── route.ts           # Get all products
│   │   │   └── [id]/
│   │   │       └── route.ts       # Get product details
│   │   ├── auth/                  # Auth API endpoints
│   │   └── bookings/              # Booking API
│   │
│   └── admin/                      # TEAM MEMBER 4
│       ├── page.tsx               # Admin dashboard
│       ├── products/              # Product management
│       ├── services/              # Service management
│       └── bookings/              # Booking management
│
├── components/                     # Reusable components
│   ├── Header.tsx                 # Navigation (used everywhere)
│   ├── Footer.tsx                 # Footer (used everywhere)
│   ├── HeroSection.tsx
│   ├── ServicesSection.tsx
│   ├── ProductsSection.tsx
│   ├── AboutSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── CTASection.tsx
│   └── [YOUR NEW COMPONENTS GO HERE]
│
├── lib/                           # Utilities and helpers
│   ├── db.ts                      # Database connection
│   ├── auth.ts                    # Auth utilities
│   └── helpers.ts                 # Shared functions
│
├── styles/                        # Global styles
│   └── globals.css
│
├── public/                        # Static assets
│   ├── images/
│   └── icons/
│
└── [CONFIG FILES]
```

## 🚀 Getting Started (For Your Team)

### Setup Instructions

1. **Clone/Open the project:**
   ```bash
   cd framezy
   npm install
   npm run dev
   ```

2. **Each team member should:**
   - Create their own branch: `git checkout -b feature/your-feature-name`
   - Work on their assigned area
   - Create components in `components/` folder
   - Create API routes in `app/api/` folder
   - Make regular commits

3. **Before merging to main:**
   - Test your code
   - Run: `npm run lint` to check for errors
   - Create a pull request for review

## 💻 Example: Team Member 1 Creating Login Page

### Step 1: Create the directory structure
```bash
mkdir -p app/login
```

### Step 2: Create login/page.tsx
```tsx
'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Call API endpoint
    // const response = await fetch('/api/auth/login', {
    //   method: 'POST',
    //   body: JSON.stringify({ email, password })
    // })
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-6">Login to Framezy</h1>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />
            <button type="submit" className="btn-primary w-full">
              Sign In
            </button>
          </form>

          <p className="mt-4 text-center">
            Don't have an account?{' '}
            <Link href="/register" className="text-orange-400 font-bold">
              Register here
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
```

## 🔗 How to Link Pages to Homepage

The homepage already has links set up:
- Header has a "Login" button that links to `/login`
- You can add more links by updating the navigation

### Example: Add a Booking link
Edit [components/Header.tsx](components/Header.tsx#L18-L40):
```tsx
<Link href="/booking" className="text-gray-900 hover:text-orange-400">
  Book Now
</Link>
```

Then create `app/booking/page.tsx`

## 🗄️ Database Integration Tips

### Recommended Database
- PostgreSQL + Prisma (recommended)
- MongoDB + Mongoose
- Firebase

### Example with Prisma:
```bash
npm install @prisma/client
npm install -D prisma
npx prisma init
```

Create `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id    Int     @id @default(autoincrement())
  email String  @unique
  name  String
}

model Product {
  id    Int     @id @default(autoincrement())
  name  String
  price Float
}
```

## 🔐 Authentication Recommendation

Use one of these:
- **NextAuth.js** - Best for Next.js
- **Clerk** - Easiest to implement
- **Auth0** - Enterprise ready
- **Firebase Auth** - Good for quick setup

## 📊 API Structure Example

### Contact Form API
File: `app/api/contact/route.ts`
```typescript
export async function POST(request: Request) {
  const body = await request.json()
  
  // Validate
  // Save to database
  // Send email notification
  
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}
```

## 🎨 Using Shared Components

The Header and Footer are available everywhere. Import them like this:

```tsx
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function YourPage() {
  return (
    <>
      <Header />
      <main>
        {/* Your content */}
      </main>
      <Footer />
    </>
  )
}
```

## 🎯 Styling Guide

### Use Tailwind Classes
The project uses Tailwind CSS. All styling should be done with classes:

```tsx
<button className="px-8 py-3 bg-orange-400 text-gray-900 rounded-lg hover:bg-orange-500 transition-all duration-300">
  Click me
</button>
```

### Available Button Styles (from globals.css)
```tsx
<button className="btn-primary">Primary Button</button>
<button className="btn-secondary">Secondary Button</button>
<button className="btn-outline">Outline Button</button>
```

## 🚀 Deployment Checklist

When ready to deploy:
- [ ] All team members have finished their features
- [ ] Code has been reviewed and merged
- [ ] Run `npm run build` to test production build
- [ ] Test all features work as expected
- [ ] Update metadata in `app/layout.tsx`
- [ ] Deploy to Vercel or your hosting

## 📞 Common Issues & Solutions

### Issue: Components not found
**Solution:** Make sure you're using correct import paths:
```tsx
import Header from '@/components/Header'  // ✅ Correct
import Header from '../components/Header'  // ❌ Wrong
```

### Issue: Styling not working
**Solution:** Make sure you have Tailwind classes in your HTML:
```tsx
<div className="p-4 bg-blue-500">Content</div>  // ✅ Correct
<div style={{padding: '16px'}}>Content</div>    // ❌ Avoid inline styles
```

### Issue: Build errors
**Solution:** Run `npm run lint` to find problems:
```bash
npm run lint
npm run build  # Test production build
```

## 📚 Resources

- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **TypeScript:** https://www.typescriptlang.org/docs/
- **React:** https://react.dev

## ✅ Checklist for Your Team

- [ ] Everyone has the project set up locally
- [ ] Everyone can run `npm run dev` successfully
- [ ] You've discussed the task division
- [ ] Each team member has created their feature branch
- [ ] You've set up your database (if needed)
- [ ] You've configured environment variables (.env.local)
- [ ] You have a communication plan for merging code

## 🎉 You're Ready!

Your homepage is live at `http://localhost:3000`. Your team can now start building the additional features. Start with:

1. **Login/Register** (Foundation for user features)
2. **API endpoints** (Needed by other features)
3. **Products & Services pages** (Completes the feature set)
4. **Admin panel** (Manage content)

Good luck with your Framezy project! 🎨📸

---

**Questions?** Check the README.md file or the individual component files for more details!
