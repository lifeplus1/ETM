import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';

// Handle booking navigation
const handleBookNow = () => {
  const bookingSection = document.getElementById('booking');
  if (bookingSection) {
    bookingSection.scrollIntoView({ behavior: 'smooth' });
  }
};

interface Service {
  name: string;
  duration: string;
  price: string;
  description: string;
}

const services: Service[] = [
  { name: 'Swedish Massage', duration: '60/90/120/180 min', price: '$110/$170/$230/$340', description: 'A gentle, relaxing massage to improve circulation and reduce stress.' },
  { name: 'Deep Tissue Massage', duration: '60/90/120/180 min', price: '$130/$190/$250/$360', description: 'Targets deeper muscle layers to relieve chronic tension.' },
  { name: 'Sports Massage', duration: '60/90/120 min', price: '$125/$185/$245', description: 'Designed for athletes to enhance performance and recovery.' },
  { name: 'Lymphatic Drainage', duration: '60/90/120 min', price: '$120/$180/$240', description: 'Promotes lymph flow to reduce swelling and boost immunity.' },
  { name: 'Myofascial Release', duration: '60/90/120 min', price: '$130/$190/$250', description: 'Releases fascial restrictions to improve mobility.' },
  { name: 'Trigger Point Therapy', duration: '60/90/120 min', price: '$125/$185/$245', description: 'Focuses on relieving specific pain points in muscles.' },
  { name: 'Relaxation Massage', duration: '60/90/120/180 min', price: '$110/$170/$230/$340', description: 'A soothing experience to promote overall well-being.' },
];

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="p-6 bg-teal-900 shadow-lg text-gold-100">
      <div className="container flex items-center justify-between mx-auto">
        <Link 
          to="/" 
          className="font-serif text-3xl font-bold tracking-wide transition-all duration-300 text-gold-100 hover:text-gold-200"
          onClick={closeMobileMenu}
        >
          Elevate Therapeutic Massage
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden space-x-6 md:flex">
          <Link to="/" className="transition-all duration-300 hover:text-gold-200">Home</Link>
          <Link to="/services" className="transition-all duration-300 hover:text-gold-200">Services</Link>
          <Link to="/about" className="transition-all duration-300 hover:text-gold-200">About</Link>
          <Link to="/testimonials" className="transition-all duration-300 hover:text-gold-200">Testimonials</Link>
          <Link to="/faq" className="transition-all duration-300 hover:text-gold-200">FAQ</Link>
          <Link to="/contact" className="transition-all duration-300 hover:text-gold-200">Contact</Link>
          <Link 
            to="/booking" 
            className="px-6 py-2 font-semibold text-teal-900 transition-all duration-300 rounded-full shadow-md bg-gold-100 hover:bg-gold-200 hover:shadow-lg"
          >
            Book Now
          </Link>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            type="button"
            onClick={toggleMobileMenu}
            className="text-gold-100 hover:text-gold-200 focus:outline-none focus:text-gold-200" 
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen ? 'true' : 'false'}
          >
            <svg className={`w-6 h-6 transform transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-6 py-4 space-y-4 bg-teal-800 border-t-2 border-gold-100">
          <Link 
            to="/" 
            className="block py-2 text-lg font-medium transition-colors text-gold-100 hover:text-gold-200"
            onClick={closeMobileMenu}
          >
            Home
          </Link>
          <Link 
            to="/services" 
            className="block py-2 text-lg font-medium transition-colors text-gold-100 hover:text-gold-200"
            onClick={closeMobileMenu}
          >
            Services
          </Link>
          <Link 
            to="/about" 
            className="block py-2 text-lg font-medium transition-colors text-gold-100 hover:text-gold-200"
            onClick={closeMobileMenu}
          >
            About
          </Link>
          <Link 
            to="/testimonials" 
            className="block py-2 text-lg font-medium transition-colors text-gold-100 hover:text-gold-200"
            onClick={closeMobileMenu}
          >
            Testimonials
          </Link>
          <Link 
            to="/faq" 
            className="block py-2 text-lg font-medium transition-colors text-gold-100 hover:text-gold-200"
            onClick={closeMobileMenu}
          >
            FAQ
          </Link>
          <Link 
            to="/contact" 
            className="block py-2 text-lg font-medium transition-colors text-gold-100 hover:text-gold-200"
            onClick={closeMobileMenu}
          >
            Contact
          </Link>
          <Link 
            to="/booking" 
            className="block w-full px-6 py-3 mt-4 font-semibold text-center text-teal-900 transition-all duration-300 rounded-full shadow-md bg-gold-100 hover:bg-gold-200"
            onClick={closeMobileMenu}
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

const Home: React.FC = () => (
  <div className="relative">
    {/* Hero Section */}
    <div className="py-24 text-center bg-gradient-to-b from-teal-900 to-teal-800 text-gold-100">
      <div className="container px-6 mx-auto">
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-6 font-serif text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl animate-fade-in-slow">
            Welcome to Elevate Therapeutic Massage
          </h1>
          <p className="max-w-3xl mx-auto mb-8 text-xl leading-relaxed md:text-2xl">
            Experience rejuvenation in the comfort of your home in the Tampa Bay area.
          </p>
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
            <Link 
              to="/booking" 
              className="px-10 py-4 text-lg font-semibold text-teal-900 transition-all duration-300 rounded-full shadow-md bg-gold-100 hover:bg-gold-200 hover:shadow-lg"
            >
              Book Your Session
            </Link>
            <Link 
              to="/services" 
              className="px-10 py-4 text-lg font-semibold transition-all duration-300 border-2 rounded-full text-gold-100 border-gold-100 hover:bg-gold-100 hover:text-teal-900"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </div>
    
    {/* Features Section */}
    <div className="py-20 bg-teal-950">
      <div className="container px-6 mx-auto">
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <h2 className="mb-6 font-serif text-3xl font-bold md:text-4xl text-gold-100">Why Choose Elevate?</h2>
          <p className="text-lg leading-relaxed text-gray-300">
            Professional therapeutic massage delivered to your doorstep with the highest standards of care and personal expertise.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-3">
          <div className="p-8 text-center transition-all duration-300 bg-teal-800 shadow-lg rounded-xl hover:shadow-xl hover:-translate-y-2">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-gold-100">
              <svg className="w-8 h-8 text-teal-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <h3 className="mb-4 text-xl font-semibold text-gold-100">In-Home Convenience</h3>
            <p className="leading-relaxed text-gray-300">
              Relax in your own space while we bring professional massage therapy directly to you.
            </p>
          </div>
          
          <div className="p-8 text-center transition-all duration-300 bg-teal-800 shadow-lg rounded-xl hover:shadow-xl hover:-translate-y-2">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-gold-100">
              <svg className="w-8 h-8 text-teal-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="mb-4 text-xl font-semibold text-gold-100">Licensed & Insured</h3>
            <p className="leading-relaxed text-gray-300">
              I am fully licensed, insured, and committed to the highest professional standards in therapeutic massage.
            </p>
          </div>
          
          <div className="p-8 text-center transition-all duration-300 bg-teal-800 shadow-lg rounded-xl hover:shadow-xl hover:-translate-y-2">
            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-gold-100">
              <svg className="w-8 h-8 text-teal-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="mb-4 text-xl font-semibold text-gold-100">Flexible Scheduling</h3>
            <p className="leading-relaxed text-gray-300">
              Available 8 AM to 2 AM daily, accommodating your busy schedule and lifestyle needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Services: React.FC = () => (
  <div className="container px-4 py-16 mx-auto">
    <h2 className="pb-4 mb-12 font-serif text-4xl text-center border-b-2 text-gold-100 border-gold-100">Our Services</h2>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <div key={index} className="p-6 transition-all duration-300 transform bg-teal-800 shadow-lg rounded-xl hover:shadow-xl hover:-translate-y-2">
          <h3 className="mb-3 text-2xl font-semibold text-gold-100">{service.name}</h3>
          <p className="mb-3 text-gold-200">{service.duration} | {service.price}</p>
          <p className="text-gray-300">{service.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const About: React.FC = () => (
  <div className="container px-4 py-16 mx-auto text-center">
    <h2 className="mb-8 font-serif text-4xl text-gold-100">About Me</h2>
    <div className="max-w-3xl mx-auto">
      <p className="mb-8 text-lg leading-relaxed text-gray-200">
        Hi, I'm Christopher, a licensed massage therapist dedicated to bringing professional, high-quality therapeutic massage directly to your home in the Tampa Bay area. I specialize in a range of techniques to promote relaxation, recovery, and wellness.
      </p>
      <p className="text-lg leading-relaxed text-gray-200">
        I believe that wellness should be accessible and convenient. That's why I bring my expertise directly to you, creating a personalized therapeutic experience in the comfort of your own space.
      </p>
    </div>
  </div>
);

const Booking: React.FC = () => {
  // Get the booking URL from environment variables and extract username
  const rawBookingUrl = import.meta.env.VITE_BOOKING_URL || 'elevate-therapeutic-massage';
  // Extract just the username part if it's a full URL
  const bookingUrl = rawBookingUrl.includes('cal.com/') 
    ? rawBookingUrl.split('cal.com/')[1] 
    : rawBookingUrl;

  return (
    <div className="min-h-screen py-20 bg-teal-950">
      <div className="container px-6 mx-auto">
        <div className="mb-12 text-center">
          <h2 className="pb-4 mb-8 font-serif text-4xl text-center border-b-2 text-gold-100 border-gold-100">Book Your Appointment</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            Choose your service and book directly. Real-time availability with instant confirmation.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Cal.com Booking Section */}
          <div className="mb-8 overflow-hidden bg-white shadow-lg rounded-xl">
            {/* Primary Booking Method - Direct Link */}
            <div className="p-8 text-center">
              <h3 className="mb-4 text-2xl font-bold text-gray-800">Schedule Your Appointment</h3>
              <p className="mb-6 text-gray-600">
                Click below to view available times and book your massage session instantly.
              </p>
              <a 
                href={`https://cal.com/${bookingUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 text-lg font-semibold text-white transition-all duration-300 bg-teal-600 rounded-lg hover:bg-teal-700 hover:shadow-lg"
              >
                Book Your Massage Now →
              </a>
              <p className="mt-4 text-sm text-gray-500">
                Opens in a new window • Real-time availability • Instant confirmation
              </p>
            </div>

            {/* Alternative: Quick Contact for Phone Booking */}
            <div className="border-t border-gray-200">
              <div className="p-6 bg-gray-50">
                <h4 className="mb-3 text-lg font-semibold text-gray-800">Prefer to book by phone?</h4>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 bg-teal-100 rounded-full">
                      <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">(630) 696-7450</p>
                      <p className="text-sm text-gray-600">Available 8 AM - 2 AM daily</p>
                    </div>
                  </div>
                  <a 
                    href="tel:+16306967450"
                    className="inline-flex items-center px-4 py-2 text-sm font-medium text-teal-700 transition-colors bg-white border border-teal-300 rounded-md hover:bg-teal-50"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Service Information Grid */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Pricing Information */}
            <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
              <h3 className="mb-4 text-xl font-bold text-gold-100">Session Pricing</h3>
              <div className="space-y-3 text-gray-200">
                <div className="flex justify-between">
                  <span>60 minutes:</span>
                  <span className="font-semibold">$110-130</span>
                </div>
                <div className="flex justify-between">
                  <span>90 minutes:</span>
                  <span className="font-semibold">$170-190</span>
                </div>
                <div className="flex justify-between">
                  <span>120 minutes:</span>
                  <span className="font-semibold">$230-250</span>
                </div>
                <div className="flex justify-between">
                  <span>180 minutes:</span>
                  <span className="font-semibold">$340-360</span>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-300">
                Pricing varies by service type. Transparent per-minute rates.
              </p>
            </div>
            
            {/* Service Area */}
            <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
              <h3 className="mb-4 text-xl font-bold text-gold-100">Service Area</h3>
              <div className="space-y-2 text-gray-200">
                <p>📍 Tampa</p>
                <p>📍 St. Petersburg</p>
                <p>📍 Clearwater</p>
                <p>📍 Brandon</p>
                <p>📍 Wesley Chapel</p>
                <p>📍 Sarasota</p>
              </div>
              <p className="mt-3 text-sm text-gray-300">
                And surrounding Tampa Bay areas
              </p>
            </div>

            {/* Contact & Hours */}
            <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
              <h3 className="mb-4 text-xl font-bold text-gold-100">Contact & Hours</h3>
              <div className="space-y-3 text-gray-200">
                <div>
                  <p className="font-medium">📞 Phone:</p>
                  <p>(630) 696-7450</p>
                </div>
                <div>
                  <p className="font-medium">📧 Email:</p>
                  <p>elevatemassage.fl@gmail.com</p>
                </div>
                <div>
                  <p className="font-medium">🕐 Hours:</p>
                  <p>8 AM - 2 AM Daily</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-300">
                Available 7 days a week for your convenience
              </p>
            </div>
          </div>

          {/* Services Quick Reference */}
          <div className="p-6 mt-8 bg-teal-800 shadow-lg rounded-xl">
            <h3 className="mb-4 text-xl font-bold text-center text-gold-100">Available Services</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <div key={index} className="text-center">
                  <h4 className="font-semibold text-gold-200">{service.name}</h4>
                  <p className="text-sm text-gray-300">{service.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Testimonials: React.FC = () => (
  <div className="container px-4 py-16 mx-auto">
    <h2 className="pb-4 mb-12 font-serif text-4xl text-center border-b-2 text-gold-100 border-gold-100">What Our Clients Say</h2>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      <div className="p-6 transition-all duration-300 bg-teal-800 shadow-lg rounded-xl hover:shadow-xl">
        <p className="mb-4 italic text-gray-200">"Absolutely transformative experience! The therapist was professional and skilled. Having the massage in my own home made it so much more relaxing."</p>
        <p className="font-semibold text-gold-200">— Sarah M.</p>
        <p className="text-sm text-gray-300">Tampa, FL</p>
      </div>
      <div className="p-6 transition-all duration-300 bg-teal-800 shadow-lg rounded-xl hover:shadow-xl">
        <p className="mb-4 italic text-gray-200">"The convenience of in-home massage made all the difference. Highly recommend for busy professionals who need stress relief!"</p>
        <p className="font-semibold text-gold-200">— Michael R.</p>
        <p className="text-sm text-gray-300">St. Petersburg, FL</p>
      </div>
      <div className="p-6 transition-all duration-300 bg-teal-800 shadow-lg rounded-xl hover:shadow-xl">
        <p className="mb-4 italic text-gray-200">"Outstanding service! The therapist arrived on time, was very professional, and provided exactly what I needed for my chronic back pain."</p>
        <p className="font-semibold text-gold-200">— Jennifer L.</p>
        <p className="text-sm text-gray-300">Clearwater, FL</p>
      </div>
    </div>
  </div>
);

const FAQ: React.FC = () => (
  <div className="container px-4 py-16 mx-auto">
    <h2 className="pb-4 mb-12 font-serif text-4xl text-center border-b-2 text-gold-100 border-gold-100">Frequently Asked Questions</h2>
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
        <h3 className="mb-3 text-xl font-semibold text-gold-100">What areas do you serve?</h3>
        <p className="text-gray-200">We provide in-home massage services throughout the Tampa Bay area, including Tampa, St. Petersburg, Clearwater, Brandon, and surrounding communities.</p>
      </div>
      <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
        <h3 className="mb-3 text-xl font-semibold text-gold-100">What are your hours?</h3>
        <p className="text-gray-200">We are available from 8 AM to 2 AM, seven days a week to accommodate your busy schedule.</p>
      </div>
      <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
        <h3 className="mb-3 text-xl font-semibold text-gold-100">How do I pay for services?</h3>
        <p className="text-gray-200">We accept all major credit cards, cash, and digital payments. Payment is processed securely through our booking system.</p>
      </div>
      <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
        <h3 className="mb-3 text-xl font-semibold text-gold-100">Do I need to provide anything?</h3>
        <p className="text-gray-200">We bring everything needed including massage table, linens, oils, and music. You just need to provide a space large enough for our portable table.</p>
      </div>
      <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
        <h3 className="mb-3 text-xl font-semibold text-gold-100">Are you licensed?</h3>
        <p className="text-gray-200">Yes, I am a fully licensed massage therapist, insured, and have undergone background checks. I maintain the highest professional standards.</p>
      </div>
    </div>
  </div>
);

const Contact: React.FC = () => (
  <div className="container px-4 py-16 mx-auto text-center">
    <h2 className="mb-8 font-serif text-4xl text-gold-100">Contact Us</h2>
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
        <h3 className="mb-4 text-xl font-semibold text-gold-100">Get in Touch</h3>
        <div className="space-y-3">
          <p className="text-lg text-gray-200">
            <span className="font-medium">Phone:</span> (630) 696-7450
          </p>
          <p className="text-lg text-gray-200">
            <span className="font-medium">Email:</span> elevatemassage.fl@gmail.com
          </p>
          <p className="text-lg text-gray-200">
            <span className="font-medium">Service Area:</span> Tampa Bay Area
          </p>
          <p className="text-lg text-gray-200">
            <span className="font-medium">Hours:</span> 8 AM - 2 AM Daily
          </p>
        </div>
      </div>
    </div>
  </div>
);

const Footer: React.FC = () => (
  <footer className="py-8 text-center bg-teal-900 border-t-2 text-gold-100 border-gold-100">
    <div className="container px-6 mx-auto">
      <div className="grid gap-8 mb-8 md:grid-cols-3">
        <div className="text-center md:text-left">
          <h3 className="mb-4 font-serif text-2xl font-bold text-gold-100">Elevate Therapeutic Massage</h3>
          <p className="leading-relaxed text-gray-200">
            Bringing professional therapeutic massage to your home in Tampa Bay. Licensed, insured, and personally dedicated to your wellness.
          </p>
        </div>
        <div className="text-center">
          <h4 className="mb-4 text-lg font-bold text-gold-100">Contact Info</h4>
          <div className="space-y-2 text-gray-200">
            <p>(630) 696-7450</p>
            <p>elevatemassage.fl@gmail.com</p>
            <p>Tampa Bay Area</p>
            <p>8 AM - 2 AM Daily</p>
          </div>
        </div>
        <div className="text-center md:text-right">
          <h4 className="mb-4 text-lg font-bold text-gold-100">Quick Links</h4>
          <div className="space-y-2">
            <Link to="/services" className="block text-gray-200 transition-colors hover:text-gold-200">Services</Link>
            <Link to="/booking" className="block text-gray-200 transition-colors hover:text-gold-200">Book Now</Link>
            <Link to="/about" className="block text-gray-200 transition-colors hover:text-gold-200">About Us</Link>
            <Link to="/faq" className="block text-gray-200 transition-colors hover:text-gold-200">FAQ</Link>
          </div>
        </div>
      </div>
      <div className="pt-6 text-center border-t border-gold-100">
        <p className="text-gray-200">&copy; 2025 Elevate Therapeutic Massage. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => (
  <Router
    future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true
    }}
  >
    <div className="min-h-screen text-gray-200 bg-teal-950">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  </Router>
);

export default App;
