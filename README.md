# ग्रामपंचायत शेडगेवाडी - Modern React Website

A modern, responsive, and professional website for Gram Panchayat Shedgewadi built with React, Tailwind CSS, and Framer Motion.

## 🌟 Features

- ✅ Modern and Professional UI Design
- ✅ Fully Responsive (Mobile, Tablet, Desktop)
- ✅ Smooth Animations with Framer Motion
- ✅ Auto Image Slider with React Slick
- ✅ Animated Counters and Scroll Reveals
- ✅ Sticky Header with Smooth Scrolling
- ✅ SEO Optimized
- ✅ Performance Optimized
- ✅ Clean and Maintainable Code
- ✅ Bilingual Support (Marathi)

## 🛠️ Tech Stack

- **React 18** - JavaScript library for building user interfaces
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library for React
- **React Slick** - Carousel component for React
- **React Icons** - Popular icons as React components
- **React Intersection Observer** - React wrapper for Intersection Observer API

## 📁 Project Structure

```
gp-shedgewadi-react/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Team.jsx
│   │   ├── Schemes.jsx
│   │   ├── Gallery.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ScrollToTop.jsx
│   ├── App.jsx          # Main App component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd C:\Users\Vaibhavi\Desktop\website\gp-shedgewadi-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the website.

### Build for Production

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🌐 Deployment

### Deploy to Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

   Or use the Netlify website:
   - Go to [netlify.com](https://www.netlify.com/)
   - Sign up/Login
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository or drag & drop the `dist` folder
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

   Or use the Vercel website:
   - Go to [vercel.com](https://vercel.com/)
   - Sign up/Login
   - Click "New Project"
   - Import your Git repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

### Alternative: GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json:**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js:**
   ```javascript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

## 📝 Customization

### Update Content

Edit the component files in `src/components/` to update:
- **Hero.jsx** - Hero section content
- **About.jsx** - About section content
- **Services.jsx** - Services list
- **Team.jsx** - Team members
- **Schemes.jsx** - Government schemes
- **Gallery.jsx** - Gallery images
- **Contact.jsx** - Contact information

### Update Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: {
    // Your primary colors
  },
  secondary: {
    // Your secondary colors
  },
}
```

### Update Fonts

Edit `index.html` to change Google Fonts, and update `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Your Font', 'system-ui', 'sans-serif'],
}
```

## 🎨 Sections

1. **Home/Hero** - Eye-catching hero section with statistics
2. **About** - Village information, vision, and mission
3. **Services** - List of services provided by Gram Panchayat
4. **Team** - Panchayat officials and contact information
5. **Schemes** - Government schemes and programs
6. **Gallery** - Image gallery with slider and modal
7. **Contact** - Contact form and information
8. **Footer** - Links and additional information

## 📱 Responsive Design

The website is fully responsive and optimized for:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktops (1024px and up)
- 🖥️ Large screens (1280px and up)

## ⚡ Performance

- Lazy loading of images
- Code splitting
- Optimized bundle size
- Fast page load times
- Smooth animations

## 🔧 Troubleshooting

### Port already in use
If port 3000 is already in use, you can change it in `vite.config.js`:

```javascript
server: {
  port: 3001, // Change to any available port
}
```

### Build errors
Make sure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For support, email gpshedgewadi@gmail.com or contact +91 7620650052.

## 🙏 Acknowledgments

- Village Panchayat Shedgewadi
- Community members
- Open source libraries used in this project

---

Made with ❤️ for Gram Panchayat Shedgewadi
