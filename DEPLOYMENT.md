# Deployment Guide for Elevate Therapeutic Massage

## Quick Start Checklist ✅

Before deploying, ensure you have completed:

- [x] Contact information updated in React app
- [x] Environment variables configured (.env file created)
- [x] SEO meta tags added
- [x] Production build tested
- [ ] Stripe account set up with API keys
- [ ] Cal.com booking page configured
- [ ] Domain name purchased (optional)

## Deployment Options

### Option 1: Netlify (Recommended)

#### Method A: Drag and Drop

1. Run `npm run build` in your project
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist` folder to Netlify's deploy area
4. Your site will be live instantly with a random URL

#### Method B: Git Integration (Preferred)

1. Push your code to GitHub (already done)
2. Connect Netlify to your GitHub repository
3. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Add environment variables in Netlify dashboard:
   - `VITE_STRIPE_PUBLIC_KEY`
   - `VITE_BOOKING_URL`

### Option 2: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel --prod` in your project directory
3. Add environment variables in Vercel dashboard

## Environment Variables Setup

In your hosting platform, add these variables:

```text
VITE_STRIPE_PUBLIC_KEY=pk_live_YOUR_LIVE_STRIPE_KEY
VITE_BOOKING_URL=https://cal.com/your-actual-username
VITE_PHONE_NUMBER=(630) 696-7450
VITE_EMAIL=elevatemassage.fl@gmail.com
VITE_SERVICE_AREA=Tampa Bay
```

## Next Steps After Deployment

### 1. Set up Stripe

- Create account at [stripe.com](https://stripe.com)
- Get your live API keys
- Update `VITE_STRIPE_PUBLIC_KEY` in hosting environment
- Set up webhooks for payment confirmation

### 2. Configure Booking System

- Set up [Cal.com](https://cal.com) account
- Configure your services and availability (8 AM - 2 AM)
- Update `VITE_BOOKING_URL` with your Cal.com link
- Test the booking flow

### 3. Domain Setup (Optional)

- Purchase domain from provider like Namecheap, GoDaddy
- Configure DNS to point to your hosting provider
- Enable SSL (usually automatic with Netlify/Vercel)

### 4. Business Setup

- Add Google Analytics tracking code to `index.html`
- Set up Google My Business profile
- Configure business email forwarding
- Add social media accounts

### 5. Testing Checklist

- [ ] All pages load correctly
- [ ] Contact form displays correct information
- [ ] Booking form accepts input
- [ ] Payment flow redirects properly
- [ ] Site is mobile-responsive
- [ ] All links work
- [ ] Page load speed is acceptable

## Costs Overview

- **Hosting**: Free (Netlify/Vercel free tiers)
- **Domain**: ~$10-15/year (optional)
- **Stripe**: 2.9% + 30¢ per transaction
- **Cal.com**: Free tier available
- **Total Monthly**: $0-5 + transaction fees

## Support

- Netlify: Check build logs in dashboard
- Vercel: Use `vercel logs` command
- Stripe: Test with test card numbers first
- Cal.com: Check integration documentation

## Quick Deploy Commands

```bash
# Test locally
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Vercel
vercel --prod
```

Your site is ready to go live! 🚀
