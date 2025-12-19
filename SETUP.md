# Setup Instructions

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Add Your Assets**
   - Replace `public/profile-placeholder.jpg` with your professional photo
   - Replace `public/cv.pdf` with your actual CV
   - Add project images to `public/` folder (or update paths in `src/components/Projects.jsx`)

3. **Configure EmailJS** (Optional but Recommended)
   - Sign up at https://www.emailjs.com/
   - Create an email service
   - Create an email template
   - Update credentials in `src/components/Contact.jsx`:
     ```javascript
     const serviceId = 'YOUR_SERVICE_ID';
     const templateId = 'YOUR_TEMPLATE_ID';
     const publicKey = 'YOUR_PUBLIC_KEY';
     ```

4. **Update Contact Information**
   - Edit `src/components/Contact.jsx` with your real email, phone, LinkedIn, and GitHub
   - Edit `src/components/Footer.jsx` with your social links

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Build for Production**
   ```bash
   npm run build
   ```

## Placeholder Images

The following placeholder files are created as text files. You need to replace them with actual images:

- `public/profile-placeholder.jpg` - Your profile photo (512x512px recommended)
- `public/project-university.jpg` - University Management System project image
- `public/project-ngo.jpg` - NGO ERP System project image
- `public/project-ecommerce.jpg` - E-Commerce Platform project image
- `public/project-inventory.jpg` - Ministry Inventory System project image

**Note**: The code includes fallback placeholder images from placeholder.com, so the site will work even without these files, but you should replace them with actual project screenshots.

## CV/Resume

Replace `public/cv.pdf` with your actual CV PDF file. The download button in the Hero section will link to this file.

## Deployment Checklist

Before deploying:

- [ ] Replace all placeholder images
- [ ] Add your CV PDF
- [ ] Update all contact information
- [ ] Configure EmailJS (or remove contact form)
- [ ] Update project links (GitHub, Live Demo)
- [ ] Test dark/light mode toggle
- [ ] Test responsive design on mobile/tablet
- [ ] Verify all links work
- [ ] Update SEO meta tags in `index.html`

