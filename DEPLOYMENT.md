# Deploying Your Adspire Website to Vercel

Your website is ready to deploy! Follow these simple steps to publish it online.

## Step-by-Step Deployment Guide

### Method 1: Using Vercel CLI (Recommended)

1. **Install Vercel CLI** (one-time setup):
   ```bash
   npm install -g vercel
   ```

2. **Deploy your site**:
   ```bash
   vercel
   ```

3. **Follow the prompts**:
   - Log in or create a Vercel account
   - Confirm the project settings
   - Your site will be live in seconds!

4. **Deploy to production**:
   ```bash
   vercel --prod
   ```

### Method 2: Using Vercel Dashboard (Easiest for beginners)

1. **Go to [vercel.com](https://vercel.com/)**

2. **Sign up for free** (use GitHub, GitLab, or email)

3. **Two ways to deploy**:

   **Option A - Connect Git Repository:**
   - Click "Add New Project"
   - Connect your GitHub/GitLab account
   - Import your repository
   - Vercel auto-detects settings and deploys

   **Option B - Direct Upload:**
   - Click "Add New Project"
   - Select "Deploy from zip"
   - Upload your entire project folder (or just the `dist` folder after running `npm run build`)

4. **Your site will be live** at: `your-project-name.vercel.app`

## After Deployment

### Custom Domain
1. Go to your project settings on Vercel
2. Navigate to "Domains"
3. Add your custom domain (e.g., `www.adspire.com`)
4. Follow Vercel's DNS configuration instructions

### Automatic Updates
If you connected a Git repository, Vercel will automatically rebuild and deploy your site whenever you push changes.

### Environment Variables
If you need to add environment variables:
1. Go to project settings
2. Click "Environment Variables"
3. Add your variables

## What We Built

Your website includes:
- **Home Page**: Landing page with hero section, stats, and services
- **Services Page**: Detailed breakdown of all services
- **About Page**: Company information, mission, and values
- **Contact Page**: Contact form and information
- **Bilingual Support**: Full English and Arabic translations
- **Mobile Responsive**: Works perfectly on all devices
- **Production-Ready**: Optimized for performance

## Need Help?

- Vercel Documentation: [vercel.com/docs](https://vercel.com/docs)
- Your project is configured with `vercel.json` for proper routing
