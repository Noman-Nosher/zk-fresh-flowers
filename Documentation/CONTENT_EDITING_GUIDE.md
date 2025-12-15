# Content Editing Guide

This guide explains how to update website content without touching code. All content is stored in easy-to-edit JSON files.

## 📁 Content Files Location

All content files are located in the `content/` directory:

- `site-config.json` - Company information, contact details, SEO settings
- `services.json` - Products and services
- `testimonials.json` - Customer reviews
- `blog-posts.json` - Blog articles
- `homepage.json` - Homepage content
- `about.json` - About page content

## 🏢 Updating Company Information

Edit `content/site-config.json`:

```json
{
  "company": {
    "name": "ZK Fresh Flowers Inc.",
    "phone": "(416) 555-0123",
    "email": "info@zkfreshflowers.com"
  }
}
```

**Important:** After editing, you'll need to rebuild and redeploy the website.

## 📞 Updating Contact Information

Edit `content/site-config.json`:

```json
{
  "contact": {
    "phone": "(416) 555-0123",
    "email": "info@zkfreshflowers.com",
    "whatsapp": "+14165550123",
    "hours": {
      "monday": "9:00 AM - 6:00 PM",
      "tuesday": "9:00 AM - 6:00 PM"
    }
  }
}
```

## 🌸 Adding or Editing Services

Edit `content/services.json`:

```json
{
  "services": [
    {
      "id": "custom-arrangements",
      "title": "Custom Flower Arrangements",
      "description": "Your service description here...",
      "image": "https://images.unsplash.com/photo-...",
      "features": [
        "Feature 1",
        "Feature 2",
        "Feature 3"
      ],
      "startingPrice": "$45"
    }
  ]
}
```

### Service Fields Explained

- **id**: Unique identifier (lowercase, hyphens for spaces) - used in URLs
- **title**: Service name displayed on website
- **description**: Brief description of the service
- **image**: URL to service image (use Unsplash, Pexels, or your own images)
- **features**: Array of service features/benefits
- **startingPrice**: Starting price (e.g., "$45", "$299", "$29/month")

### Adding a New Service

1. Copy an existing service object
2. Update all fields with your new service information
3. Use a unique `id` (e.g., "valentine-special")
4. Save the file

## 💬 Managing Testimonials

Edit `content/testimonials.json`:

```json
{
  "testimonials": [
    {
      "id": 1,
      "name": "Customer Name",
      "location": "Toronto, ON",
      "rating": 5,
      "text": "Customer review text here...",
      "service": "Wedding Flowers"
    }
  ]
}
```

### Adding a New Testimonial

1. Copy an existing testimonial
2. Update with new customer information
3. Use the next available `id` number
4. Set `rating` between 1-5
5. Save the file

## 📝 Managing Blog Posts

Edit `content/blog-posts.json`:

```json
{
  "posts": [
    {
      "id": "flower-care-tips",
      "title": "10 Essential Tips for Keeping Your Flowers Fresh",
      "slug": "flower-care-tips",
      "excerpt": "Brief summary of the article...",
      "content": "Full article content here...",
      "author": "ZK Fresh Flowers Team",
      "date": "2025-01-15",
      "category": "Care Tips",
      "image": "https://images.unsplash.com/photo-...",
      "tags": ["flower care", "tips"]
    }
  ]
}
```

### Blog Post Fields Explained

- **id**: Unique identifier (same as slug)
- **slug**: URL-friendly version (e.g., "flower-care-tips")
- **title**: Article title
- **excerpt**: Short summary (shown on blog listing)
- **content**: Full article text (supports basic formatting)
- **date**: Publication date (YYYY-MM-DD format)
- **category**: Article category
- **image**: Featured image URL
- **tags**: Array of relevant tags

### Adding a New Blog Post

1. Copy an existing post
2. Update all fields
3. Use a unique `id` and `slug` (lowercase, hyphens)
4. Format content with line breaks (`\n\n` for paragraphs)
5. Save the file

### Content Formatting Tips

- Use `\n\n` for paragraph breaks
- Use `**text**` for bold headings (will be converted to H3)
- Use `- ` at the start of lines for bullet lists

## 🏠 Updating Homepage Content

Edit `content/homepage.json`:

### Hero Section

```json
{
  "hero": {
    "title": "Your Hero Title",
    "subtitle": "Your subtitle text",
    "ctaText": "Order Now",
    "ctaLink": "/products-services"
  }
}
```

### Why Choose Us Section

```json
{
  "whyChooseUs": {
    "features": [
      {
        "title": "Feature Title",
        "description": "Feature description",
        "icon": "fresh"  // Options: fresh, design, delivery, guarantee
      }
    ]
  }
}
```

## 📸 Updating Images

### Using External Images (Recommended)

Use Unsplash or Pexels for free, high-quality images:

1. Go to [Unsplash.com](https://unsplash.com) or [Pexels.com](https://pexels.com)
2. Search for relevant images
3. Click on an image
4. Copy the image URL
5. Paste into the JSON file

**Example Unsplash URL:**
```
https://images.unsplash.com/photo-1563241522-2e2e0d0e8b8b?w=800&h=600&fit=crop
```

### Using Your Own Images

1. Upload images to your hosting provider or a CDN
2. Get the public URL
3. Paste into JSON files

## 🔄 After Making Changes

### Local Development

1. Save the JSON file
2. The development server will automatically reload
3. Check your changes at `http://localhost:3000`

### Production Deployment

1. Save and commit your changes
2. Push to GitHub (if using Git)
3. Your hosting platform will automatically rebuild and deploy
4. Changes will be live in 2-5 minutes

## ✅ Content Update Checklist

Before publishing changes:

- [ ] Check spelling and grammar
- [ ] Verify all links work
- [ ] Ensure image URLs are valid
- [ ] Test on mobile devices
- [ ] Check that JSON syntax is valid (no trailing commas, proper quotes)

## 🛠️ JSON Syntax Tips

### Common Mistakes to Avoid

1. **Trailing Commas**: Don't add commas after the last item in an array/object
2. **Quotes**: Use double quotes (`"`) not single quotes (`'`)
3. **Brackets**: Ensure all `{` have matching `}` and `[` have matching `]`

### Validating JSON

Use an online JSON validator like [jsonlint.com](https://jsonlint.com) to check your JSON before saving.

## 📱 Testing Your Changes

After updating content:

1. **Homepage**: Check hero section, featured services, testimonials
2. **Services Page**: Verify all services display correctly
3. **Blog**: Check new posts appear and format properly
4. **About Page**: Verify company information is updated
5. **Contact Page**: Confirm contact details are correct

## 🆘 Troubleshooting

### Changes Not Showing

- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Check if the build completed successfully
- Verify JSON syntax is correct

### Images Not Loading

- Verify image URLs are accessible
- Check image URLs don't have extra spaces
- Ensure images are publicly accessible

### JSON Errors

- Use a JSON validator
- Check for missing commas or brackets
- Ensure all strings are in quotes

## 📞 Need Help?

If you're having trouble updating content:

1. Check this guide again
2. Review the JSON file structure
3. Compare with existing working entries
4. Contact your web developer

## 💡 Best Practices

1. **Backup First**: Always backup JSON files before making major changes
2. **Test Locally**: Test changes in development before deploying
3. **Small Changes**: Make small, incremental changes rather than large edits
4. **Version Control**: Use Git to track changes (if available)
5. **Regular Updates**: Keep content fresh with regular blog posts and testimonials

