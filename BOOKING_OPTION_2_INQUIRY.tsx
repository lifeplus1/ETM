// OPTION 2: Simple Inquiry Form (You handle scheduling manually)

const Booking: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [preferredService, setPreferredService] = useState<string>('');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Send email or save to database
    const inquiryData = {
      name,
      email,
      phone,
      preferredService,
      preferredDate,
      message,
      timestamp: new Date().toISOString()
    };

    // In real implementation, send to your email or CRM
    console.log('Inquiry submitted:', inquiryData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-20 bg-teal-950">
        <div className="container px-6 mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="mb-6 text-4xl font-bold text-gold-100">Thank You!</h2>
            <p className="mb-6 text-lg text-gray-200">
              We've received your booking inquiry. I'll contact you within 24 hours to confirm your appointment.
            </p>
            <p className="text-gray-300">
              Questions? Call/text me at (630) 696-7450
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 bg-teal-950">
      <div className="container px-6 mx-auto">
        <div className="mb-12 text-center">
          <h2 className="pb-4 mb-8 font-serif text-4xl border-b-2 text-gold-100 border-gold-100">
            Request Your Appointment
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            Tell me about your needs and I'll contact you to schedule your perfect session.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="p-8 bg-teal-800 shadow-lg rounded-xl">
            <div className="space-y-6">
              <div>
                <label className="block mb-2 font-medium text-gold-100">Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 bg-teal-700 border rounded-lg text-gold-100 border-gold-100"
                  required
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block mb-2 font-medium text-gold-100">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 bg-teal-700 border rounded-lg text-gold-100 border-gold-100"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 font-medium text-gold-100">Phone *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 bg-teal-700 border rounded-lg text-gold-100 border-gold-100"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium text-gold-100">Preferred Service</label>
                <select
                  value={preferredService}
                  onChange={(e) => setPreferredService(e.target.value)}
                  className="w-full p-3 bg-teal-700 border rounded-lg text-gold-100 border-gold-100"
                >
                  <option value="">Select a service...</option>
                  {services.map((service) => (
                    <option key={service.name} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-medium text-gold-100">Preferred Date/Time</label>
                <input
                  type="text"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  placeholder="e.g., This Saturday afternoon, or weekday evenings"
                  className="w-full p-3 bg-teal-700 border rounded-lg text-gold-100 border-gold-100"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium text-gold-100">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="Tell me about any areas of focus, accessibility needs, or questions..."
                  className="w-full p-3 bg-teal-700 border rounded-lg text-gold-100 border-gold-100"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 font-semibold text-teal-900 transition-all duration-300 rounded-full shadow-md bg-gold-100 hover:bg-gold-200"
              >
                Send Inquiry - I'll Contact You Soon!
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
