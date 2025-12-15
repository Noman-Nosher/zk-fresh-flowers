# Deployment Guide

This guide will walk you through deploying the ZK Fresh Flowers website to various hosting platforms.

## Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] Updated all content in the `content/` directory
- [ ] Configured environment variables (`.env.local`)
- [ ] Set up EmailJS account (for contact form)
- [ ] Set up Google Analytics (optional)
- [ ] Tested the website locally (`npm run dev`)
- [ ] Built the website successfully (`npm run build`)

## Option 1: Deploy to Vercel (Recommended)

Vercel is the recommended hosting platform for Next.js applications. It offers:
- Automatic deployments from Git
- Free SSL certificates
- Global CDN
- Easy environment variable management

### Step 1: Prepare Your Repository

1. Create a GitHub account (if you don't have one)
2. Create a new repository on GitHub
3. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/zk-fresh-flowers.git
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Add environment variables:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
   - `NEXT_PUBLIC_GA_TRACKING_ID` (optional)
   - `NEXT_PUBLIC_SITE_URL` (will be auto-filled after first deploy)
6. Click "Deploy"
7. Wait for deployment to complete (usually 2-3 minutes)

### Step 3: Configure Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for SSL certificate to be issued (usually automatic)

### Step 4: Update Environment Variables

After deployment, update `NEXT_PUBLIC_SITE_URL` in Vercel dashboard with your actual domain.

## Option 2: Deploy to Netlify

Netlify is another excellent option for Next.js applications.

### Step 1: Prepare Your Repository

Same as Vercel - push your code to GitHub.

### Step 2: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and sign up/login
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Framework preset:** Next.js (auto-detected)
5. Add environment variables (same as Vercel)
6. Click "Deploy site"

### Step 3: Configure Next.js for Netlify

Create a `netlify.toml` file in the root directory:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Step 4: Configure Custom Domain

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Follow DNS configuration instructions

## Option 3: Deploy to GitHub Pages

GitHub Pages is a free option but requires additional configuration for Next.js.

### Step 1: Install gh-pages Package

```bash
npm install --save-dev gh-pages
```

### Step 2: Update package.json

Add these scripts:

```json
{
  "scripts": {
    "export": "next build && next export",
    "deploy": "npm run export && gh-pages -d out"
  }
}
```

### Step 3: Configure next.config.js

Update `next.config.js`:

```javascript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // ... rest of config
}
```

### Step 4: Deploy

```bash
npm run deploy
```

### Step 5: Configure GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings" → "Pages"
3. Select "gh-pages" branch
4. Save

**Note:** GitHub Pages has limitations with Next.js features. Vercel or Netlify are recommended.

## Post-Deployment Steps

### 1. Test Your Website

- [ ] Visit all pages
- [ ] Test contact form
- [ ] Check mobile responsiveness
- [ ] Verify images load correctly
- [ ] Test navigation

### 2. Set Up Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Add your property (website URL)
3. Verify ownership (HTML tag method recommended)
4. Submit your sitemap: `https://your-domain.com/sitemap.xml`

### 3. Set Up Google Analytics

1. Go to [Google Analytics](https://analytics.google.com)
2. Create a new property
3. Get your tracking ID (G-XXXXXXXXXX)
4. Add it to your environment variables
5. Redeploy if needed

### 4. Test Contact Form

1. Send a test message through the contact form
2. Verify you receive the email
3. If not working, check EmailJS configuration

### 5. Monitor Performance

- Use Google PageSpeed Insights
- Check Lighthouse scores
- Monitor Core Web Vitals

## Troubleshooting

### Build Errors

- Check Node.js version (should be 18+)
- Clear `.next` folder and rebuild
- Check for TypeScript errors: `npm run lint`

### Environment Variables Not Working

- Ensure variables start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding new variables
- Check variable names match exactly

### Images Not Loading

- Verify image URLs in content files
- Check image domains in `next.config.js`
- Ensure images are publicly accessible

### Contact Form Not Working

- Verify EmailJS credentials
- Check EmailJS service is active
- Review EmailJS dashboard for errors

## Maintenance

### Updating Content

See [CONTENT_EDITING_GUIDE.md](./CONTENT_EDITING_GUIDE.md) for instructions on updating website content.

### Updating Code

1. Make changes locally
2. Test with `npm run dev`
3. Commit and push to GitHub
4. Platform will auto-deploy (Vercel/Netlify)

### Monitoring

- Set up uptime monitoring (UptimeRobot, Pingdom)
- Monitor error logs in hosting dashboard
- Set up email alerts for downtime

## Support

If you encounter issues during deployment, refer to:
- Platform-specific documentation (Vercel/Netlify/GitHub)
- Next.js deployment documentation
- Contact your web developer

