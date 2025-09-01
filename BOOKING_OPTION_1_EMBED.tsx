// OPTION 1: Embedded Cal.com Widget (Recommended)

const Booking: React.FC = () => {
  useEffect(() => {
    // Load Cal.com embed script
    const script = document.createElement('script');
    script.src = 'https://app.cal.com/embed/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen py-20 bg-teal-950">
      <div className="container px-6 mx-auto">
        <div className="mb-12 text-center">
          <h2 className="pb-4 mb-8 font-serif text-4xl text-center border-b-2 text-gold-100 border-gold-100">
            Book Your Appointment
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-200">
            Choose your service and book directly. Real-time availability and instant confirmation.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Cal.com Inline Embed */}
          <div 
            data-cal-link={process.env.VITE_BOOKING_URL || "your-cal-username/massage"}
            data-cal-config='{"layout":"month_view","theme":"dark"}'
            className="bg-white rounded-xl shadow-lg"
            style={{ minHeight: '600px' }}
          />
          
          {/* Service Information */}
          <div className="grid gap-8 mt-8 lg:grid-cols-2">
            <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
              <h3 className="mb-4 text-xl font-bold text-gold-100">Service Options</h3>
              <div className="space-y-2 text-gray-200">
                <p><strong>60 min:</strong> $110-130</p>
                <p><strong>90 min:</strong> $170-190</p>
                <p><strong>120 min:</strong> $230-250</p>
                <p><strong>180 min:</strong> $340-360</p>
              </div>
            </div>
            
            <div className="p-6 bg-teal-800 shadow-lg rounded-xl">
              <h3 className="mb-4 text-xl font-bold text-gold-100">Service Area</h3>
              <div className="space-y-1 text-gray-200">
                <p>• Tampa</p>
                <p>• St. Petersburg</p>
                <p>• Clearwater</p>
                <p>• Brandon</p>
                <p>• And surrounding areas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
