# Quick Start Guide

Get your ZK Fresh Flowers website up and running in minutes!

## 🚀 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your:
   - EmailJS credentials (for contact form)
   - Google Analytics ID (optional)
   - Site URL

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## 📝 First Steps

### 1. Update Company Information

Edit `content/site-config.json`:
- Company name
- Contact information
- Address
- Business hours

### 2. Configure Contact Form

1. Sign up at [EmailJS.com](https://www.emailjs.com/)
2. Create a service and template
3. Add credentials to `.env.local`
4. Test the contact form

### 3. Customize Content

- **Services**: Edit `content/services.json`
- **Testimonials**: Edit `content/testimonials.json`
- **Blog Posts**: Edit `content/blog-posts.json`
- **Homepage**: Edit `content/homepage.json`

## 🌐 Deploy to Production

### Option 1: Vercel (Recommended - 5 minutes)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Click "Deploy"

**That's it!** Your site will be live in minutes.

### Option 2: Netlify (5 minutes)

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import repository
4. Add environment variables
5. Deploy

## ✅ Post-Deployment Checklist

- [ ] Test all pages
- [ ] Verify contact form works
- [ ] Set up Google Search Console
- [ ] Add Google Analytics
- [ ] Claim Google Business Profile
- [ ] Test on mobile devices

## 📚 Next Steps

- Read [CONTENT_EDITING_GUIDE.md](./Documentation/CONTENT_EDITING_GUIDE.md) to learn how to update content
- Read [DEPLOYMENT_GUIDE.md](./Documentation/DEPLOYMENT_GUIDE.md) for detailed deployment instructions
- Read [SEO_MAINTENANCE.md](./Documentation/SEO_MAINTENANCE.md) for SEO best practices

## 🆘 Need Help?

- Check the documentation in the `Documentation/` folder
- Review the README.md file
- Contact your web developer

## 🎉 You're Ready!

Your website is production-ready and optimized for:
- ✅ SEO
- ✅ Performance
- ✅ Mobile devices
- ✅ Search engines
- ✅ Easy content updates

Happy launching! 🌸

