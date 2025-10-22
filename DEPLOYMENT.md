# Deployment Guide - Unclaimed Funds Finder

This guide covers deploying your Unclaimed Funds Finder website to various platforms.

## Recommended Platform: Vercel

Vercel is the recommended deployment platform for this project because:
- ✅ Free tier available
- ✅ Automatic HTTPS and CDN
- ✅ Easy GitHub integration
- ✅ Excellent performance
- ✅ Built-in environment variable management

### Deploying to Vercel

#### Prerequisites
1. Create a free account at [vercel.com](https://vercel.com)
2. Install Vercel CLI (optional): `npm install -g vercel`
3. Have your database connection string ready (TiDB Cloud, PlanetScale, or MySQL)

#### Method 1: Deploy via GitHub (Recommended)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will auto-detect the framework settings

3. **Configure Environment Variables:**
   In the Vercel dashboard, add these environment variables:
   
   **Required:**
   - `DATABASE_URL` - Your MySQL/TiDB connection string
   - `JWT_SECRET` - Random secure string (generate with: `openssl rand -base64 32`)
   - `VITE_APP_ID` - Your Manus OAuth app ID
   - `OAUTH_SERVER_URL` - `https://api.manus.im`
   - `VITE_OAUTH_PORTAL_URL` - `https://login.manus.im`
   - `OWNER_OPEN_ID` - Your Manus user ID
   - `OWNER_NAME` - Your name
   - `BUILT_IN_FORGE_API_URL` - Manus API URL
   - `BUILT_IN_FORGE_API_KEY` - Manus API key
   
   **Optional (for Stripe):**
   - `STRIPE_SECRET_KEY` - Your Stripe secret key
   - `VITE_STRIPE_PUBLISHABLE_KEY` - Your Stripe publishable key

4. **Deploy:**
   - Click "Deploy"
   - Vercel will build and deploy your site
   - You'll get a URL like `your-project.vercel.app`

#### Method 2: Deploy via CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts to configure your project
```

### Post-Deployment Steps

1. **Set up your custom domain** (optional):
   - Go to your project settings in Vercel
   - Add your custom domain
   - Update DNS records as instructed

2. **Configure OAuth callback:**
   - Update your Manus OAuth app settings
   - Add your Vercel URL to allowed callback URLs

3. **Test the deployment:**
   - Visit your deployed URL
   - Test state lookup functionality
   - Test contact form submission
   - Test blog creation (admin access)

---

## Alternative: Deploying to Replit

While not the recommended platform, you can deploy to Replit with some modifications:

### Replit Deployment Steps

1. **Create a new Repl:**
   - Go to [replit.com](https://replit.com)
   - Create a new Node.js Repl
   - Upload your project files

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Configure Secrets:**
   In Replit's Secrets tab, add all environment variables listed above

4. **Modify package.json:**
   Update the start script:
   ```json
   {
     "scripts": {
       "start": "pnpm build && node server/index.js"
     }
   }
   ```

5. **Run the project:**
   Click the "Run" button in Replit

**Note:** Replit may have limitations with:
- Database connections (may need to use Replit's built-in database)
- Build process performance
- Custom domain configuration

---

## Database Setup

### Option 1: TiDB Cloud (Recommended - Free Tier Available)

1. Create account at [tidbcloud.com](https://tidbcloud.com)
2. Create a new Serverless Tier cluster (free)
3. Get your connection string
4. Add to `DATABASE_URL` environment variable

### Option 2: PlanetScale

1. Create account at [planetscale.com](https://planetscale.com)
2. Create a new database
3. Get your connection string
4. Add to `DATABASE_URL` environment variable

### Option 3: Railway

1. Create account at [railway.app](https://railway.app)
2. Create a new MySQL database
3. Get your connection string
4. Add to `DATABASE_URL` environment variable

---

## Stripe Integration (Optional)

To enable payment processing:

1. **Create Stripe account:**
   - Sign up at [stripe.com](https://stripe.com)
   - Complete account verification

2. **Get API keys:**
   - Go to Developers → API keys
   - Copy your Publishable key and Secret key
   - Use test keys for development

3. **Add to environment variables:**
   - `STRIPE_SECRET_KEY` - Your secret key
   - `VITE_STRIPE_PUBLISHABLE_KEY` - Your publishable key

4. **Implement payment flow:**
   - The database schema already supports payments
   - Add Stripe checkout components to your frontend
   - Create payment intent endpoints in your backend

---

## Monitoring and Maintenance

### Check Application Health

- Monitor error logs in your deployment platform
- Set up uptime monitoring (e.g., UptimeRobot)
- Review database performance metrics

### Regular Updates

- Keep dependencies updated: `pnpm update`
- Monitor security advisories
- Back up your database regularly

### Analytics (Optional)

The template includes built-in analytics support. Configure:
- `VITE_ANALYTICS_ENDPOINT`
- `VITE_ANALYTICS_WEBSITE_ID`

---

## Troubleshooting

### Build Fails

- Check that all environment variables are set
- Verify database connection string is correct
- Review build logs for specific errors

### Database Connection Issues

- Ensure DATABASE_URL is properly formatted
- Check if database allows connections from your deployment platform
- Verify SSL/TLS settings if required

### OAuth Not Working

- Verify callback URLs are correctly configured
- Check that OAUTH_SERVER_URL and VITE_OAUTH_PORTAL_URL are correct
- Ensure VITE_APP_ID matches your Manus OAuth app

---

## Support

For deployment issues:
- Check platform-specific documentation
- Review error logs carefully
- Test locally first with `pnpm dev`

For application issues:
- Check the browser console for errors
- Review server logs
- Verify all environment variables are set correctly

