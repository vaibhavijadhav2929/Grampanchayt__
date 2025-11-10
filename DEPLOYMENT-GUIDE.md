# 🚀 Deployment Guide - GP Shedgewadi Website

This guide will help you deploy your website to Netlify or Vercel.

## 📋 Pre-Deployment Checklist

- ✅ All content is accurate and up-to-date
- ✅ Images are optimized
- ✅ Contact information is correct
- ✅ Test the website locally (`npm run dev`)
- ✅ Build the project successfully (`npm run build`)
- ✅ Test the production build (`npm run preview`)

## 🌐 Method 1: Deploy to Netlify (Recommended)

### Option A: Using Netlify Website (Easiest)

1. **Prepare your project:**
   ```bash
   cd C:\Users\Vaibhavi\Desktop\website\gp-shedgewadi-react
   npm install
   npm run build
   ```

2. **Go to Netlify:**
   - Visit [https://www.netlify.com/](https://www.netlify.com/)
   - Click "Sign up" if you don't have an account
   - Login with GitHub, GitLab, Bitbucket, or Email

3. **Deploy via Drag & Drop:**
   - Click "Sites" in the top menu
   - Drag and drop the `dist` folder to the deployment area
   - Wait for deployment to complete
   - Your site is live! 🎉

4. **Custom Domain (Optional):**
   - Click "Domain settings"
   - Click "Add custom domain"
   - Follow instructions to configure your domain

### Option B: Using Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Initialize and Deploy:**
   ```bash
   cd C:\Users\Vaibhavi\Desktop\website\gp-shedgewadi-react
   netlify init
   ```
   
   Follow the prompts:
   - Create & configure a new site
   - Choose your team
   - Site name: `gp-shedgewadi` (or your choice)
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

### Option C: Using Git (Continuous Deployment)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to [https://app.netlify.com/](https://app.netlify.com/)
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub"
   - Select your repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Auto-Deploy:**
   - Every time you push to GitHub, Netlify will automatically rebuild and deploy! 🚀

---

## 🔷 Method 2: Deploy to Vercel

### Option A: Using Vercel Website (Easiest)

1. **Prepare your project:**
   ```bash
   cd C:\Users\Vaibhavi\Desktop\website\gp-shedgewadi-react
   npm install
   npm run build
   ```

2. **Go to Vercel:**
   - Visit [https://vercel.com/](https://vercel.com/)
   - Click "Sign up" if you don't have an account
   - Login with GitHub, GitLab, or Bitbucket

3. **Deploy:**
   - Click "Add New..." → "Project"
   - Import your Git repository (or upload the project folder)
   - Vercel will auto-detect Vite settings
   - Click "Deploy"
   - Your site is live! 🎉

### Option B: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd C:\Users\Vaibhavi\Desktop\website\gp-shedgewadi-react
   vercel
   ```
   
   Follow the prompts and your site will be deployed!

4. **Production Deploy:**
   ```bash
   vercel --prod
   ```

---

## 🌍 Method 3: Deploy to GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json:**
   Add these scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js:**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/gp-shedgewadi-react/', // Replace with your repo name
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to your repository settings
   - Navigate to "Pages"
   - Source: Deploy from branch
   - Branch: `gh-pages`
   - Save

Your site will be available at: `https://your-username.github.io/gp-shedgewadi-react/`

---

## 🎯 Post-Deployment Tasks

### Update Contact Form

The contact form currently doesn't send emails. You have several options:

1. **Netlify Forms:**
   Add `data-netlify="true"` to your form tag in `Contact.jsx`:
   ```jsx
   <form onSubmit={handleSubmit} data-netlify="true" name="contact">
   ```

2. **FormSubmit:**
   - Visit [https://formsubmit.co/](https://formsubmit.co/)
   - Update form action to send emails

3. **EmailJS:**
   - Visit [https://www.emailjs.com/](https://www.emailjs.com/)
   - Set up email service
   - Integrate with React

### Add Analytics

**Google Analytics:**
```html
<!-- Add to index.html in <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

### Performance Optimization

1. **Optimize Images:**
   - Use WebP format
   - Compress images
   - Use appropriate sizes

2. **Enable Caching:**
   Both Netlify and Vercel handle this automatically

3. **Add Sitemap:**
   Create `public/sitemap.xml` for SEO

---

## 🔒 Security Best Practices

1. **Environment Variables:**
   - Never commit API keys
   - Use `.env.local` for sensitive data
   - Add to `.gitignore`

2. **HTTPS:**
   - Both Netlify and Vercel provide free SSL
   - Automatically configured

---

## 📊 Monitoring

### Netlify Dashboard
- View deployment logs
- Monitor bandwidth
- Check build times
- View error logs

### Vercel Dashboard
- View deployment status
- Monitor performance
- Check analytics
- View function logs

---

## 🆘 Troubleshooting

### Build Fails

**Check Node Version:**
```bash
node --version  # Should be 16+
```

**Clear Cache:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 404 Errors

Make sure `netlify.toml` or `vercel.json` is configured correctly for SPA routing.

### Images Not Loading

Check image paths are correct and images are in the `public` folder or imported correctly.

---

## 📞 Need Help?

- Netlify Docs: [https://docs.netlify.com/](https://docs.netlify.com/)
- Vercel Docs: [https://vercel.com/docs](https://vercel.com/docs)
- Vite Docs: [https://vitejs.dev/](https://vitejs.dev/)

---

## ✅ Deployment Checklist

- [ ] Website tested locally
- [ ] Production build successful
- [ ] All content reviewed
- [ ] Images optimized
- [ ] Contact information correct
- [ ] Deployed to hosting platform
- [ ] Custom domain configured (if applicable)
- [ ] Contact form working
- [ ] Analytics added (optional)
- [ ] SEO meta tags updated
- [ ] Social media links updated

---

## 🎊 Congratulations!

Your website is now live! Share it with your community:

- **Share on Social Media**
- **Email the link to stakeholders**
- **Add to official documents**
- **Print QR codes for physical locations**

---

Made with ❤️ for Gram Panchayat Shedgewadi
