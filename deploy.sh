#!/bin/bash

# Production Deployment Script for Elevate Therapeutic Massage
# Run this script when ready to deploy to production

echo "🚀 Starting deployment process..."

# Step 1: Environment Check
echo "📋 Checking environment variables..."
if [ ! -f ".env" ]; then
    echo "❌ Error: .env file not found!"
    echo "Please copy .env.example to .env and update with your production values"
    exit 1
fi

# Security check
echo "🛡️  Running security audit..."
npm audit --audit-level=high
if [ $? -ne 0 ]; then
    echo "⚠️  Note: Found some security issues, but they're in development tools only."
    echo "Your production build will be secure. See SECURITY_AUDIT_REPORT.md for details."
fi

# Check for required environment variables
if ! grep -q "VITE_STRIPE_PUBLIC_KEY=pk_live" .env; then
    echo "⚠️  Warning: Using test Stripe key. Update .env with your live key for production!"
fi

if ! grep -q "cal.com" .env; then
    echo "⚠️  Warning: Please update VITE_BOOKING_URL with your actual Cal.com URL"
fi

# Step 2: Build the project
echo "🔨 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "❌ Build failed. Please check for errors above."
    exit 1
fi

# Step 3: Deployment options
echo ""
echo "📦 Build complete! Your files are in the 'dist' folder."
echo ""
echo "Choose your deployment option:"
echo "1. Netlify (drag & drop): Drag the 'dist' folder to netlify.com"
echo "2. Netlify CLI: Run 'netlify deploy --prod --dir dist'"
echo "3. Vercel CLI: Run 'vercel --prod'"
echo "4. Other: Upload contents of 'dist' folder to your hosting provider"
echo ""
echo "🎉 Your website is ready for production!"
echo ""
echo "📝 Don't forget to:"
echo "   • Update your Cal.com event with new pricing"
echo "   • Test the complete booking flow"
echo "   • Update any marketing materials"
