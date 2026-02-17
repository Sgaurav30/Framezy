# 🚀 Framezy - Quick Start Guide

## Welcome! 👋

Your professional Framezy homepage is ready. Here's how to get started:

## 📋 Prerequisites

- Node.js 18+ installed
- npm (comes with Node.js)
- A code editor (VS Code recommended)
- Git (for version control)

## ⚡ Start in 3 Steps

### 1️⃣ Install Dependencies
```bash
cd framezy
npm install
```

### 2️⃣ Run the Development Server
```bash
npm run dev
```

### 3️⃣ Open in Browser
Visit [http://localhost:3000](http://localhost:3000)

**That's it! Your homepage is now running.** 🎉

## 📱 What You Get

Your homepage includes:

✅ **Hero Section** - Eye-catching landing page with animations  
✅ **Services** - Showcase your 3 services (Event Photography, Picture Restoration, Printing)  
✅ **Products** - Display frames with category filters  
✅ **About** - Company story with statistics  
✅ **Testimonials** - Customer reviews carousel  
✅ **CTA** - Call-to-action sections  
✅ **Header & Footer** - Complete navigation  
✅ **Mobile Responsive** - Works on all devices  

## 🎨 View Your Homepage

While the dev server is running, you can view:
- **Homepage:** http://localhost:3000
- **Source Code:** Open any file in the `components/` folder

## 📝 Making Changes

### Edit Components
All components are in the `components/` folder:
- `Header.tsx` - Navigation menu
- `HeroSection.tsx` - Main banner
- `ServicesSection.tsx` - Your services
- `ProductsSection.tsx` - Frame products
- And more...

### Add New Pages
Create new files in the `app/` folder:
```
app/
  login/
    page.tsx         ← New login page
  products/
    page.tsx         ← New products page
```

### Styling
Use Tailwind CSS classes:
```tsx
<button className="px-8 py-3 bg-orange-400 text-gray-900 rounded-lg hover:bg-orange-500">
  Click Me
</button>
```

## 🎯 Next Steps for Your Team

### Option A: Individual Work
Each team member works on their own feature:
1. **Team 1:** Login & Authentication
2. **Team 2:** Detailed Products & Services pages
3. **Team 3:** Backend API & Database
4. **Team 4:** Admin Dashboard

### Option B: Start Small
1. Add real photos to the homepage
2. Create contact form API
3. Build login page
4. Add products to database

## 📚 Useful Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server (after build)
npm start

# Check for errors
npm run lint

# Install new package
npm install package-name

# Remove a package
npm remove package-name
```

## 🔧 Configuration Files

- `next.config.js` - Next.js settings
- `tailwind.config.ts` - Tailwind CSS customization
- `tsconfig.json` - TypeScript settings
- `package.json` - Project dependencies
- `.eslintrc.json` - Code quality rules

## 🌐 Environment Variables

Create `.env.local` file for secrets:
```
DATABASE_URL=your_database_url
NEXT_PUBLIC_API_URL=your_api_url
```

Never commit `.env.local` to Git!

## 📂 Project Structure Overview

```
framezy/
├── app/                      # Pages & API routes
│   ├── page.tsx             # Homepage
│   ├── layout.tsx           # Root template
│   └── globals.css          # Global styles
│
├── components/              # Reusable components
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── [other sections]
│
├── public/                  # Static files (images, icons)
│
├── node_modules/            # Dependencies (auto-generated)
│
└── [Config files]           # next.config.js, tailwind.config.ts, etc.
```

## 🚀 Deployment

When ready to go live:

### Option 1: Vercel (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub project
4. Click "Deploy"
5. Your site is live! 🚀

### Option 2: Other Hosting
- Build with `npm run build`
- Upload the `.next` folder
- Set `NODE_ENV=production`
- Run `npm start`

## 💡 Pro Tips

1. **Use Git** - Commit your changes regularly
2. **Test locally** - Always test before deploying
3. **Mobile first** - Check how it looks on phones
4. **SEO ready** - Update titles and descriptions in code
5. **Performance** - Use Next.js Image component for photos

## 🆘 Troubleshooting

### Port 3000 already in use?
```bash
# Use a different port
npm run dev -- -p 3001
```

### Module not found error?
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Styling issues?
```bash
# Rebuild Tailwind
npm run build
```

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📞 Support

Check these files for more help:
- `README.md` - Full project documentation
- `TEAM_GUIDE.md` - Team collaboration guide
- Component files have helpful comments

## ✨ What's Special About This Homepage?

✅ **Modern Design** - Clean, professional look inspired by zoomin.com  
✅ **Picture Restoration** - Unique service prominently featured  
✅ **Interactive Elements** - Hover effects, animations, carousels  
✅ **Mobile Optimized** - Perfect on phones, tablets, desktops  
✅ **Fast & Efficient** - Built with Next.js for maximum speed  
✅ **Ready to Extend** - Team-friendly structure for additions  
✅ **SEO Friendly** - Proper metadata and structure  
✅ **Accessible** - Semantic HTML and good contrast  

## 🎉 You're All Set!

Your Framezy homepage is ready for your team to build upon. Start with the development server and explore the code.

**Happy coding!** 💻📸

---

**Quick Links:**
- 🏠 Homepage: http://localhost:3000
- 📁 Components: `/components` folder
- 📄 Main Page: `/app/page.tsx`
- 🎨 Styles: `/app/globals.css`
