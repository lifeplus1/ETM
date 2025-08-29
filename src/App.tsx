import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';

interface Service {
  name: string;
  duration: string;
  price: string;
  description: string;
}

const services: Service[] = [
  { name: 'Swedish Massage', duration: '60/90 min', price: '$80/$110', description: 'A gentle, relaxing massage to improve circulation and reduce stress.' },
  { name: 'Deep Tissue Massage', duration: '60/90 min', price: '$90/$120', description: 'Targets deeper muscle layers to relieve chronic tension.' },
  { name: 'Sports Massage', duration: '60 min', price: '$85', description: 'Designed for athletes to enhance performance and recovery.' },
  { name: 'Lymphatic Drainage', duration: '60 min', price: '$90', description: 'Promotes lymph flow to reduce swelling and boost immunity.' },
  { name: 'Myofascial Release', duration: '60 min', price: '$95', description: 'Releases fascial restrictions to improve mobility.' },
  { name: 'Trigger Point Therapy', duration: '60 min', price: '$85', description: 'Focuses on relieving specific pain points in muscles.' },
  { name: 'Relaxation Massage', duration: '60/90 min', price: '$75/$100', description: 'A soothing experience to promote overall well-being.' },
];

const Navbar: React.FC = () => (
  <nav className="bg-blue-900 text-white p-4 shadow-md">
    <div className="container mx-auto flex justify-between items-center">
      <Link to="/" className="text-2xl font-serif">Elevate Therapeutic Massage</Link>
      <div className="space-x-4">
        <Link to="/" className="hover:text-blue-300 transition">Home</Link>
        <Link to="/services" className="hover:text-blue-300 transition">Services</Link>
        <Link to="/about" className="hover:text-blue-300 transition">About</Link>
        <Link to="/booking" className="hover:text-blue-300 transition">Book Now</Link>
        <Link to="/testimonials" className="hover:text-blue-300 transition">Testimonials</Link>
        <Link to="/faq" className="hover:text-blue-300 transition">FAQ</Link>
        <Link to="/contact" className="hover:text-blue-300 transition">Contact</Link>
      </div>
    </div>
  </nav>
);

const Home: React.FC = () => (
  <div className="relative">
    <div className="bg-blue-800 text-white py-20 text-center">
      <h1 className="text-4xl md:text-5xl font-serif mb-4 animate-fade-in">Welcome to Elevate Therapeutic Massage</h1>
      <p className="text-lg md:text-xl mb-6">Experience rejuvenation in the comfort of your home in the Tampa Bay area.</p>
      <Link to="/booking" className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">Book Your Session</Link>
    </div>
  </div>
);

const Services: React.FC = () => (
  <div className="container mx-auto py-12 px-4">
    <h2 className="text-3xl font-serif text-center mb-8">Our Services</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
          <p className="text-gray-600 mb-2">{service.duration} | {service.price}</p>
          <p className="text-gray-700">{service.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const About: React.FC = () => (
  <div className="container mx-auto py-12 px-4 text-center">
    <h2 className="text-3xl font-serif mb-6">About Us</h2>
    <p className="text-lg text-gray-700 max-w-2xl mx-auto">
      Elevate Therapeutic Massage is dedicated to bringing professional, high-quality massage therapy to your doorstep in the Tampa Bay area. Our experienced therapists specialize in a range of techniques to promote relaxation, recovery, and wellness.
    </p>
  </div>
);

const Booking: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const stripe = await loadStripe('pk_test_YOUR_STRIPE_PUBLIC_KEY'); // Replace with your Stripe public key
    // Mock payment flow (requires server-side Stripe logic for production)
    alert('Redirecting to Stripe for payment...');
    // After payment success, redirect to Cal.com or TidyCal
    window.location.href = 'https://cal.com/your-username'; // Replace with your Cal.com or TidyCal link
  };

  return (
    <div className="container mx-auto py-12 px-4">
      <h2 className="text-3xl font-serif text-center mb-8">Book Your Appointment</h2>
      <form onSubmit={handleBooking} className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Service</label>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full p-2 border rounded"
            required
          >
            <option value="">Select a service</option>
            {services.map((service, index) => (
              <option key={index} value={service.name}>{service.name}</option>
            ))}
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Time</label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            min="08:00"
            max="02:00"
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Address</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700 transition"
        >
          Proceed to Payment
        </button>
      </form>
    </div>
  );
};

const Testimonials: React.FC = () => (
  <div className="container mx-auto py-12 px-4">
    <h2 className="text-3xl font-serif text-center mb-8">What Our Clients Say</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-700 italic">"Absolutely transformative experience! The therapist was professional and skilled."</p>
        <p className="text-gray-600 mt-2 font-semibold">— Jane D.</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-700 italic">"The convenience of in-home massage made all the difference. Highly recommend!"</p>
        <p className="text-gray-600 mt-2 font-semibold">— John S.</p>
      </div>
    </div>
  </div>
);

const FAQ: React.FC = () => (
  <div className="container mx-auto py-12 px-4">
    <h2 className="text-3xl font-serif text-center mb-8">Frequently Asked Questions</h2>
    <div className="max-w-2xl mx-auto">
      <div className="mb-4">
        <h3 className="text-lg font-semibold">What areas do you serve?</h3>
        <p className="text-gray-700">We provide in-home massage services throughout the Tampa Bay area.</p>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">What are your hours?</h3>
        <p className="text-gray-700">We are available from 8 AM to 2 AM, seven days a week.</p>
      </div>
      <div className="mb-4">
        <h3 className="text-lg font-semibold">How do I pay?</h3>
        <p className="text-gray-700">Payments are securely processed via Stripe during booking.</p>
      </div>
    </div>
  </div>
);

const Contact: React.FC = () => (
  <div className="container mx-auto py-12 px-4 text-center">
    <h2 className="text-3xl font-serif mb-6">Contact Us</h2>
    <p className="text-lg text-gray-700 mb-4">Phone: [Your Phone Number]</p>
    <p className="text-lg text-gray-700 mb-4">Email: [Your Email Address]</p>
    <p className="text-lg text-gray-700 mb-4">Follow us: <a href="#" className="text-blue-600 hover:underline">[Social Media Links]</a></p>
  </div>
);

const Footer: React.FC = () => (
  <footer className="bg-blue-900 text-white py-6 text-center">
    <p>&copy; 2025 Elevate Therapeutic Massage. All rights reserved.</p>
  </footer>
);

const App: React.FC = () => (
  <Router>
    <div className="min-h-screen bg-gray-50">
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