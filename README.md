# Anantum Gateway Resorts - Luxury Wedding Destination Website

A modern, responsive wedding resort website built with Next.js 15, TailwindCSS, and Framer Motion. This website showcases the luxury wedding services and venues offered by Anantum Gateway Resorts in Uttarakhand, India.

## 🚀 Features

### Core Features
- **Responsive Design**: Mobile-first approach with seamless experience across all devices
- **Modern UI/UX**: Clean, elegant design with smooth animations
- **SEO Optimized**: Complete SEO setup with meta tags, Open Graph, and structured data
- **Performance Optimized**: Fast loading with image optimization and code splitting

### Website Sections
1. **Hero Section**: Eye-catching landing with call-to-action
2. **Highlights Section**: Showcase of wedding venue types
3. **Venue Showcase**: Interactive gallery with lightbox functionality
4. **Special Features**: Detailed sections for Garden, Poolside, and Open Bar weddings
5. **Testimonials**: Client reviews carousel with auto-slide
6. **About Resort**: Resort information with amenities and room showcase
7. **Gallery**: Filterable photo gallery with lightbox
8. **Contact Section**: Contact form with validation and resort information
9. **Blog Section**: Latest wedding tips and insights
10. **Footer**: Comprehensive footer with links and contact information

### Technical Features
- **Next.js 15**: Latest Next.js with App Router
- **TailwindCSS v4**: Modern utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **Google Fonts**: Inter and Playfair Display font combination
- **Responsive Images**: Optimized images with Next.js Image component
- **Form Validation**: Client-side form validation
- **Accessibility**: WCAG compliant with proper ARIA labels

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: TailwindCSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Inter + Playfair Display)
- **Language**: JavaScript (ES6+)
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd anantum-resort-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Generate placeholder images**
   ```bash
   node scripts/generate-placeholders.js
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🎨 Customization

### Colors
The website uses a carefully selected color palette:
- Primary: Blue (#2563eb)
- Secondary: Purple (#7c3aed)
- Accent: Gold (#f59e0b)
- Background: Gray (#f9fafb)

### Fonts
- **Headings**: Playfair Display (serif)
- **Body Text**: Inter (sans-serif)

### Images
Replace placeholder images in the `public` directory:
- Hero background: `public/hero-bg.jpg`
- Venue images: `public/venues/`
- Gallery images: `public/gallery/`
- Blog images: `public/blog/`

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🔧 Configuration

### SEO Settings
Update SEO information in `app/layout.js`:
- Site title and description
- Open Graph tags
- Twitter Card tags
- Structured data (JSON-LD)

### Contact Information
Update contact details in:
- `app/components/Header.js`
- `app/components/Footer.js`
- `app/components/ContactSection.js`

### Content Updates
- **Venue Information**: `app/components/HighlightsSection.js`
- **Testimonials**: `app/components/TestimonialsSection.js`
- **Blog Posts**: `app/components/BlogSection.js`

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch

### Other Platforms
1. Build the project: `npm run build`
2. Start production server: `npm start`
3. Deploy the `.next` folder to your hosting platform

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: Optimized for excellent user experience
- **Image Optimization**: Automatic image optimization with Next.js
- **Code Splitting**: Automatic code splitting for optimal loading

## 🔍 SEO Features

- **Meta Tags**: Complete meta tag implementation
- **Open Graph**: Social media sharing optimization
- **Structured Data**: JSON-LD schema markup for search engines
- **Sitemap**: Automatic sitemap generation
- **Robots.txt**: Search engine crawling instructions

## 📞 Support

For support or questions about this website:
- **Email**: events@anantumgatewayresorts.com
- **Phone**: +91-7253000984
- **Website**: www.anantumgatewayresorts.com

## 📄 License

This project is proprietary and confidential. All rights reserved by Anantum Gateway Resorts.

## 🙏 Acknowledgments

- Design inspiration from modern wedding websites
- Icons by Lucide React
- Fonts by Google Fonts
- Built with Next.js and TailwindCSS

---

**Anantum Gateway Resorts** - Where Dreams Come True