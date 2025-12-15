# ZK Fresh Flowers Inc. Website

A production-ready, SEO-optimized website for ZK Fresh Flowers Inc., built with Next.js, React, and Tailwind CSS.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment file:
   ```bash
   cp .env.example .env.local
   ```

4. Update `.env.local` with your configuration:
   - EmailJS credentials (for contact form)
   - Google Analytics tracking ID (optional)
   - Site URL

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/                    # Next.js app directory (pages)
│   ├── about/             # About Us page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── products-services/ # Products & Services page
│   └── layout.tsx         # Root layout with SEO
├── components/            # React components
├── content/               # Content management (JSON files)
│   ├── site-config.json   # Site-wide configuration
│   ├── services.json      # Services data
│   ├── testimonials.json  # Customer testimonials
│   ├── blog-posts.json    # Blog posts
│   ├── homepage.json      # Homepage content
│   └── about.json         # About page content
├── public/                # Static assets
└── Documentation/         # Client documentation
```

## 📚 Documentation

Comprehensive guides are available in the `Documentation/` directory:

- **[DEPLOYMENT_GUIDE.md](./Documentation/DEPLOYMENT_GUIDE.md)** - Step-by-step deployment instructions
- **[CONTENT_EDITING_GUIDE.md](./Documentation/CONTENT_EDITING_GUIDE.md)** - How to update website content
- **[SEO_MAINTENANCE.md](./Documentation/SEO_MAINTENANCE.md)** - SEO best practices and monitoring
- **[PERFORMANCE_GUIDE.md](./Documentation/PERFORMANCE_GUIDE.md)** - Performance optimization tips
- **[CUSTOMIZATION_GUIDE.md](./Documentation/CUSTOMIZATION_GUIDE.md)** - Design and code customization

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

This website is ready to deploy to:

- **Vercel** (Recommended) - See [DEPLOYMENT_GUIDE.md](./Documentation/DEPLOYMENT_GUIDE.md)
- **Netlify** - See [DEPLOYMENT_GUIDE.md](./Documentation/DEPLOYMENT_GUIDE.md)
- **GitHub Pages** - See [DEPLOYMENT_GUIDE.md](./Documentation/DEPLOYMENT_GUIDE.md)

## ✨ Features

- ✅ SEO-optimized with meta tags, structured data, and sitemap
- ✅ Mobile-first responsive design
- ✅ Fast loading with image optimization
- ✅ Client-friendly content management (JSON files)
- ✅ Contact form with EmailJS integration
- ✅ Blog system with dynamic routing
- ✅ Accessible design (WCAG 2.1 AA)
- ✅ Production-ready build configuration

## 📝 Content Management

All website content is stored in easy-to-edit JSON files in the `content/` directory. See [CONTENT_EDITING_GUIDE.md](./Documentation/CONTENT_EDITING_GUIDE.md) for detailed instructions.

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
NEXT_PUBLIC_GA_TRACKING_ID=G-XXXXXXXXXX
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 📞 Support

For questions or issues, please refer to the documentation files or contact your web developer.

## 📄 License

© 2025 ZK Fresh Flowers Inc. All rights reserved.

