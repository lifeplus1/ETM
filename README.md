# Elevate Therapeutic Massage Website

A sophisticated, mobile-first website for Elevate Therapeutic MCost Savings: TypeScript and Vite add no runtime costs. Free hosting (Netlify/Vercel) and Cal.com's free tier minimize expenses. Stripe fees apply only per transaction.
Scheduling Platform: Cal.com is used for its open-source nature, customization options, and professional appearance.sage, a mobile in-home massage business serving the Tampa Bay area. Built with React, TypeScript, Vite, Tailwind CSS, and Stripe for payments.
Project Structure

index.html: Entry point for the application.
src/main.tsx: Renders the React app.
src/App.tsx: Main React application with routing and components for Home, Services, About, Booking, Testimonials, FAQ, and Contact.
src/index.css: Custom Tailwind CSS with animation utilities.
vite.config.ts: Vite configuration for React and TypeScript.
tailwind.config.js: Tailwind CSS configuration.
postcss.config.js: PostCSS configuration for Tailwind and Autoprefixer.
package.json: Project dependencies and scripts.

Setup Instructions

Prerequisites:

Install Node.js (v16 or higher).
Install VS Code for development.

Clone the Repository:

```bash
git clone https://github.com/lifeplus1/ETM.git
cd ETM
```

Install Dependencies:

Install Dependencies:
npm install

Run Locally:

Start the development server:npm run dev

Open <http://localhost:5173> in your browser.

Configure Stripe:

Replace 'pk_test_YOUR_STRIPE_PUBLIC_KEY' in src/App.tsx with your Stripe public key from Stripe Dashboard.
Implement server-side Stripe logic for payment processing (e.g., using Node.js or Firebase Functions, not included in this client-side code).

Configure Scheduling:

The booking form redirects to Cal.com for appointment scheduling.
Set up your Cal.com account and update the VITE_BOOKING_URL in your .env file with your Cal.com booking link.

Sign up at Cal.com and configure your services and availability.

Update Contact Information:

Replace placeholders in the Contact component ([Your Phone Number], [Your Email Address], [Social Media Links]) with actual details.

Deployment

Deploy to Netlify or Vercel for free hosting:
Netlify: Drag and drop the project folder into Netlify’s dashboard or connect via Git. Set the build command to npm run build and publish directory to dist.
Vercel: Install the Vercel CLI (npm i -g vercel), then run vercel --prod.

Ensure environment variables for Stripe keys are configured in your hosting platform (e.g., VITE_STRIPE_PUBLIC_KEY).

Features

Elegant Design: Calming blue palette, serif typography (Georgia), and subtle animations for a professional look.
Mobile-First: Responsive layout for seamless use on phones and tablets.
TypeScript: Static typing for services, form state, and components to prevent runtime errors and improve maintainability.
Pages:
Home: Hero section with booking CTA.
Services: Displays seven massage services (Swedish, Deep Tissue, Sports, Lymphatic Drainage, Myofascial Release, Trigger Point, Relaxation) with descriptions, multiple durations (60/90/120/180 min), and standardized pricing around $2/minute.
About: Brief business overview.
Booking: Form with Stripe integration and Cal.com scheduling redirect.
Testimonials: Client reviews to build trust.
FAQ: Common questions about services and operations (8 AM–2 AM availability, Tampa Bay area).
Contact: Placeholder for business contact details.

Stripe Integration: Secure payment processing (requires server-side setup).
Scheduling: Cal.com integration for appointment booking.

Development

VS Code Extensions:
TypeScript and JavaScript Language Features: Built-in TypeScript support.
ESLint: For linting (eslint).
Prettier: For code formatting (prettier).
Tailwind CSS IntelliSense: For Tailwind class autocompletion.

Customizations:
Update services array in src/App.tsx for new services or pricing.
Modify Tailwind classes in src/App.tsx or src/index.css for styling changes.
Add Google Analytics by including its script in index.html.

Build for Production:npm run build

Outputs optimized files to the dist folder.

Notes

TypeScript: Added for type safety and maintainability. The Service interface and typed state in Booking ensure robust form handling.
Vite: Provides fast development and optimized builds, reducing hosting costs.
Server-Side Requirements: Stripe payments require a backend (e.g., Node.js, Firebase) for secure payment processing. A simple Express server or serverless function can handle this (not included).
Cost Savings: TypeScript and Vite add no runtime costs. Free hosting (Netlify/Vercel) and Cal.com’s free tier minimize expenses. Stripe fees apply only per transaction.
Cal.com vs. TidyCal: Cal.com is recommended for its open-source nature and customization. TidyCal is supported if you prefer to continue using it.
Future Enhancements: Add a backend for booking storage, user accounts, or email notifications using Firebase or Supabase for low-cost scalability.

Testing

Test the booking flow with Stripe’s test mode (use test card numbers from Stripe Docs).
Verify scheduling redirects to your Cal.com booking page.
Ensure responsiveness across devices (use browser dev tools).
Check TypeScript errors in VS Code to catch type-related issues.
