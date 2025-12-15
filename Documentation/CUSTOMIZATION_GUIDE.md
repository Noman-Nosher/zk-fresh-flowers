# Customization Guide

This guide explains how to customize the design, colors, fonts, and layout of your website.

## 🎨 Color Customization

### Current Color Scheme

The website uses a floral-inspired color palette defined in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Red tones (for flowers)
    500: '#ef4444',
    600: '#dc2626',
  },
  secondary: {
    // Green tones (for leaves)
    500: '#22c55e',
    600: '#16a34a',
  },
  accent: {
    // Pink tones (for flowers)
    500: '#ec4899',
    600: '#db2777',
  },
}
```

### Changing Colors

1. Open `tailwind.config.js`
2. Find the `colors` section
3. Update color values (use hex codes or Tailwind colors)
4. Save and rebuild

**Example:**
```javascript
primary: {
  500: '#ff6b6b',  // Change to coral red
  600: '#ee5a6f',
}
```

### Color Usage

- **Primary**: Buttons, links, highlights
- **Secondary**: Accents, success messages
- **Accent**: Special highlights, decorative elements

## 🔤 Font Customization

### Current Fonts

- **Body**: Inter (system font fallback)
- **Headings**: System serif (Playfair Display configured but not active)

### Changing Fonts

1. **Using Google Fonts:**

   Edit `app/layout.tsx`:
   ```tsx
   import { Inter, Playfair_Display } from 'next/font/google'
   
   const inter = Inter({ subsets: ['latin'] })
   const playfair = Playfair_Display({ subsets: ['latin'] })
   ```

2. **Update Tailwind Config:**

   Edit `tailwind.config.js`:
   ```javascript
   fontFamily: {
     sans: ['Inter', 'system-ui', 'sans-serif'],
     serif: ['Playfair Display', 'serif'],
   }
   ```

3. **Use in Components:**

   ```tsx
   <h1 className="font-serif">Heading</h1>
   ```

### System Fonts (Fastest)

For maximum performance, use system fonts:
```javascript
fontFamily: {
  sans: ['system-ui', 'sans-serif'],
}
```

## 🎭 Component Customization

### Button Styles

Buttons are styled in `app/globals.css`:

```css
.btn-primary {
  @apply bg-primary-600 text-white px-6 py-3 rounded-lg;
}
```

To customize:
1. Edit `app/globals.css`
2. Modify the button classes
3. Changes apply site-wide

### Header Customization

Edit `components/Header.tsx`:

- **Logo**: Update the logo text/component
- **Navigation**: Modify `navLinks` array
- **Colors**: Change background/text colors
- **Layout**: Adjust spacing and structure

### Footer Customization

Edit `components/Footer.tsx`:

- **Links**: Update `footerLinks` object
- **Social Media**: Modify social links
- **Contact Info**: Update from `site-config.json`
- **Layout**: Adjust grid structure

## 📐 Layout Customization

### Container Width

Edit `app/globals.css`:

```css
.container-custom {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}
```

Change `max-w-7xl` to:
- `max-w-6xl` - Narrower
- `max-w-5xl` - Even narrower
- `max-w-full` - Full width

### Section Spacing

Edit `app/globals.css`:

```css
.section-padding {
  @apply py-16 md:py-24;
}
```

Adjust `py-16` and `py-24` for different spacing.

## 🖼️ Image Customization

### Hero Image

Edit `content/homepage.json`:

```json
{
  "hero": {
    "image": "https://your-image-url.com/image.jpg"
  }
}
```

### Service Images

Edit `content/services.json` for each service:

```json
{
  "image": "https://your-image-url.com/service.jpg"
}
```

### Using Your Own Images

1. Upload to hosting/CDN
2. Get public URL
3. Update JSON files
4. Ensure images are optimized

## 🎨 Styling Individual Pages

### Homepage

Edit `app/page.tsx`:
- Modify section order
- Change component layouts
- Update content structure

### About Page

Edit `app/about/page.tsx`:
- Customize section layouts
- Add/remove sections
- Modify content structure

### Services Page

Edit `app/products-services/page.tsx`:
- Change service card layout
- Modify image positioning
- Update CTA sections

## 🧩 Adding New Components

### Creating a Component

1. Create file in `components/` directory:
   ```tsx
   // components/NewComponent.tsx
   export default function NewComponent() {
     return <div>Your component</div>
   }
   ```

2. Import and use:
   ```tsx
   import NewComponent from '@/components/NewComponent'
   ```

### Component Best Practices

- Use TypeScript for type safety
- Follow existing component patterns
- Use Tailwind for styling
- Make components reusable

## 📱 Responsive Design

### Breakpoints

Tailwind default breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Responsive Classes

```tsx
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>
```

## 🎯 Common Customizations

### Changing Logo

1. **Text Logo**: Edit `components/Header.tsx`
2. **Image Logo**: Add image to `public/` and update Header

### Adding Social Media

Edit `content/site-config.json`:

```json
{
  "social": {
    "facebook": "https://facebook.com/yourpage",
    "instagram": "https://instagram.com/yourpage"
  }
}
```

### Modifying Navigation

Edit `components/Header.tsx`:

```tsx
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  // Add more links
]
```

### Changing CTA Buttons

Edit button text in:
- `content/homepage.json` (hero section)
- Individual page components
- Service cards

## 🎨 Advanced Customization

### Custom CSS

Add custom styles in `app/globals.css`:

```css
@layer components {
  .custom-class {
    @apply your-tailwind-classes;
  }
}
```

### Animations

Add animations in `tailwind.config.js`:

```javascript
extend: {
  animation: {
    'fade-in': 'fadeIn 0.5s ease-in',
  },
  keyframes: {
    fadeIn: {
      '0%': { opacity: '0' },
      '100%': { opacity: '1' },
    },
  },
}
```

### Custom Utilities

Add to `tailwind.config.js`:

```javascript
extend: {
  spacing: {
    '128': '32rem',
  },
}
```

## 🔧 Configuration Files

### Key Files to Customize

1. **tailwind.config.js**: Colors, fonts, spacing
2. **app/globals.css**: Global styles, utilities
3. **components/**: Individual components
4. **content/**: All content (JSON files)

## 📝 Customization Checklist

Before customizing:

- [ ] Backup current files
- [ ] Test changes locally
- [ ] Check mobile responsiveness
- [ ] Verify browser compatibility
- [ ] Test all pages

## 🎨 Design System

### Typography Scale

- **H1**: text-5xl (3rem)
- **H2**: text-4xl (2.25rem)
- **H3**: text-3xl (1.875rem)
- **H4**: text-2xl (1.5rem)
- **Body**: text-base (1rem)

### Spacing Scale

- **xs**: 0.5rem (8px)
- **sm**: 0.75rem (12px)
- **base**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)

### Border Radius

- **sm**: 0.125rem
- **base**: 0.25rem
- **md**: 0.375rem
- **lg**: 0.5rem
- **xl**: 0.75rem

## 🚀 Performance Considerations

When customizing:

1. **Minimize Custom CSS**: Use Tailwind utilities
2. **Optimize Images**: Compress before uploading
3. **Limit Fonts**: Use 1-2 font families max
4. **Test Performance**: Run Lighthouse after changes

## 🆘 Troubleshooting

### Styles Not Applying

- Clear browser cache
- Rebuild the project (`npm run build`)
- Check Tailwind config
- Verify class names

### Layout Breaking

- Check responsive classes
- Verify container widths
- Test on multiple devices
- Review Tailwind utilities

### Colors Not Changing

- Clear build cache (`.next` folder)
- Rebuild project
- Check Tailwind config syntax
- Verify color names match

## 📚 Resources

### Tailwind CSS

- [Tailwind Documentation](https://tailwindcss.com/docs)
- [Tailwind UI Components](https://tailwindui.com)
- [Tailwind Playground](https://play.tailwindcss.com)

### Next.js

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Examples](https://github.com/vercel/next.js/tree/canary/examples)

## 💡 Tips

1. **Start Small**: Make incremental changes
2. **Test Often**: Check changes in browser
3. **Use DevTools**: Inspect elements to understand styles
4. **Follow Patterns**: Match existing component styles
5. **Document Changes**: Note what you changed and why

## 📞 Need Help?

If you need assistance with customization:

1. Review this guide
2. Check Tailwind/Next.js documentation
3. Inspect existing components
4. Contact your web developer

Remember: Keep backups and test changes before deploying to production!

