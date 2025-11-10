# 🎨 Customization Guide - GP Shedgewadi Website

This guide will help you customize the website to match your specific needs.

## 📝 Content Updates

### 1. Update Hero Section

**File:** `src/components/Hero.jsx`

```jsx
// Update heading
<span className="gradient-text">शेडगेवाडी</span>

// Update tagline
<p>एकत्र येऊ, शेडगेवाडीला उज्ज्वल बनवू</p>

// Update description
<p>शेडगेवाडी ग्रामपंचायत गावच्या नागरिकांसाठी...</p>

// Update statistics
{ number: '1000+', label: 'नागरिक' },
{ number: '200+', label: 'कुटुंबे' },
// ... add more
```

### 2. Update About Section

**File:** `src/components/About.jsx`

```jsx
// Update village description
<p className="text-gray-600 mb-4 leading-relaxed">
  शेडगेवाडी हे महाराष्ट्रातील...
</p>

// Update location info
<li>📍 शिराळा मुख्यालयापासून: 27 कि.मी.</li>

// Update Vision & Mission
<h3>🎯 दृष्टी</h3>
<p>शेडगेवाडी – निसर्गासोबत...</p>
```

### 3. Update Services

**File:** `src/components/Services.jsx`

Add or remove services from the `services` array:

```jsx
const services = [
  {
    icon: <FaFileAlt />,
    title: 'Your Service Title',
    description: 'Your service description',
    color: 'from-blue-500 to-blue-600',
  },
  // Add more services...
]
```

### 4. Update Team Members

**File:** `src/components/Team.jsx`

```jsx
const team = [
  {
    name: 'श्री. Name',
    position: 'Position',
    phone: '+91 1234567890',
    gradient: 'from-primary-500 to-primary-600',
  },
  // Add more members...
]
```

### 5. Update Government Schemes

**File:** `src/components/Schemes.jsx`

```jsx
const schemes = [
  {
    icon: <FaHome />,
    title: 'Scheme Name',
    description: 'Scheme description...',
    color: 'from-orange-500 to-orange-600',
  },
  // Add more schemes...
]
```

### 6. Update Gallery Images

**File:** `src/components/Gallery.jsx`

```jsx
const images = [
  {
    url: 'https://your-image-url.com/image.jpg',
    title: 'Image Title',
    category: 'Category',
  },
  // Add more images...
]
```

**Best Practices:**
- Use high-quality images (min 1200px wide)
- Optimize images before uploading (use tools like TinyPNG)
- Use WebP format for better performance
- Host images on a CDN for faster loading

### 7. Update Contact Information

**File:** `src/components/Contact.jsx`

```jsx
const contactInfo = [
  {
    icon: <FaPhone />,
    title: 'दूरध्वनी',
    info: '+91 YOUR_PHONE',
    link: 'tel:+91YOUR_PHONE',
  },
  // Update other contact info...
]

// Update Google Maps embed
<iframe src="YOUR_GOOGLE_MAPS_EMBED_URL" />
```

---

## 🎨 Design Customization

### Change Colors

**File:** `tailwind.config.js`

```javascript
colors: {
  primary: {
    50: '#fef3e7',   // Lightest
    100: '#fde1c2',
    // ... adjust these values
    900: '#ec6b13', // Darkest
  },
  secondary: {
    50: '#e8f5e9',
    // ... adjust these values
    900: '#1b5e20',
  },
}
```

**Color Tools:**
- [Tailwind Color Generator](https://uicolors.app/create)
- [Coolors](https://coolors.co/)
- [Adobe Color](https://color.adobe.com/)

### Change Fonts

**File:** `index.html`

```html
<!-- Add Google Font -->
<link href="https://fonts.googleapis.com/css2?family=Your+Font&display=swap" rel="stylesheet">
```

**File:** `tailwind.config.js`

```javascript
fontFamily: {
  sans: ['Your Font', 'system-ui', 'sans-serif'],
  marathi: ['Your Marathi Font', 'sans-serif'],
}
```

### Adjust Animations

**File:** `src/index.css`

```css
/* Adjust animation speed */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); } /* Change -20px to adjust float height */
}

.animate-float {
  animation: float 3s ease-in-out infinite; /* Change 3s to adjust speed */
}
```

**Files:** Individual component files

```jsx
// Adjust Framer Motion animation duration
transition={{ duration: 0.8 }} // Change 0.8 to adjust speed

// Adjust delay
transition={{ delay: 0.2 }} // Change 0.2 to adjust delay
```

---

## 🖼️ Images & Media

### Add Your Own Images

1. **Place images in `public` folder:**
   ```
   public/
   ├── images/
   │   ├── hero-bg.jpg
   │   ├── village.jpg
   │   └── team/
   │       ├── sarpanch.jpg
   │       └── ...
   ```

2. **Reference in components:**
   ```jsx
   <img src="/images/village.jpg" alt="Village" />
   ```

### Use Real Photos

Replace stock photos with real village photos in:
- About section
- Gallery
- Hero background (optional)

---

## 📱 Social Media Links

**File:** `src/components/Footer.jsx`

```jsx
const socialLinks = [
  { icon: <FaFacebook />, href: 'https://facebook.com/yourpage', color: 'hover:text-blue-600' },
  { icon: <FaTwitter />, href: 'https://twitter.com/yourpage', color: 'hover:text-sky-500' },
  { icon: <FaInstagram />, href: 'https://instagram.com/yourpage', color: 'hover:text-pink-600' },
  { icon: <FaYoutube />, href: 'https://youtube.com/yourchannel', color: 'hover:text-red-600' },
]
```

---

## 🌐 SEO Optimization

**File:** `index.html`

```html
<!-- Update meta tags -->
<title>Your Custom Title</title>
<meta name="description" content="Your custom description" />
<meta name="keywords" content="your, keywords, here" />

<!-- Add Open Graph tags for social sharing -->
<meta property="og:title" content="Your Title" />
<meta property="og:description" content="Your Description" />
<meta property="og:image" content="URL to your image" />
<meta property="og:url" content="Your website URL" />

<!-- Add Twitter Card tags -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Your Title" />
<meta name="twitter:description" content="Your Description" />
<meta name="twitter:image" content="URL to your image" />
```

---

## 🔧 Functionality Updates

### Enable Working Contact Form

**Option 1: Netlify Forms**

Update `src/components/Contact.jsx`:

```jsx
<form 
  onSubmit={handleSubmit} 
  name="contact" 
  method="POST" 
  data-netlify="true"
  data-netlify-honeypot="bot-field"
>
  <input type="hidden" name="form-name" value="contact" />
  {/* rest of form */}
</form>
```

**Option 2: EmailJS**

1. Install EmailJS:
   ```bash
   npm install @emailjs/browser
   ```

2. Update Contact.jsx:
   ```jsx
   import emailjs from '@emailjs/browser';
   
   const handleSubmit = (e) => {
     e.preventDefault();
     emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData, 'YOUR_PUBLIC_KEY')
       .then(() => {
         setSubmitted(true);
       });
   };
   ```

### Add More Sections

Create a new component file in `src/components/`:

```jsx
// src/components/NewSection.jsx
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const NewSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="new-section" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Your content */}
      </div>
    </section>
  )
}

export default NewSection
```

Add to `src/App.jsx`:

```jsx
import NewSection from './components/NewSection'

function App() {
  return (
    <div>
      {/* ... */}
      <NewSection />
      {/* ... */}
    </div>
  )
}
```

---

## 📊 Add Analytics

### Google Analytics

**File:** `index.html`

```html
<head>
  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  </script>
</head>
```

---

## 🔄 Regular Maintenance

### Update Gallery Regularly

Add new photos from events and activities to keep the website fresh.

### Update Schemes

Keep government schemes information current.

### Update Team Information

Update contact details when officials change.

### Check Links

Regularly check that all links (phone, email, maps) are working.

---

## 💡 Tips for Best Results

1. **Keep Content Fresh:** Update regularly with new photos and information
2. **Optimize Images:** Always compress images before uploading
3. **Test on Mobile:** Most users will visit on mobile devices
4. **Use Real Photos:** Replace stock photos with actual village photos
5. **Keep It Simple:** Don't add too much content to any section
6. **Test Everything:** Check all links, forms, and animations work
7. **Get Feedback:** Ask village members for their input

---

## 🆘 Need Help?

If you need help with customization:

1. Check the component file where the content appears
2. Look for similar examples in the code
3. Refer to the library documentation:
   - [React](https://react.dev/)
   - [Tailwind CSS](https://tailwindcss.com/)
   - [Framer Motion](https://www.framer.com/motion/)
4. Contact for support: gpshedgewadi@gmail.com

---

Made with ❤️ for Gram Panchayat Shedgewadi
