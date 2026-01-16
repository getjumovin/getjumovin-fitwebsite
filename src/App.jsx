export default function GetJuMovinWebsite() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Hero Section */}
      <section className="bg-[#8EC9E6] text-black py-20 px-6 text-center">
        <div className="flex justify-center mb-6">
          <img
            src="/Final_GetJuMovin_1c-removebg-preview.png"
            alt="GETJUMOVIN logo"
            className="h-32 md:h-40"
          />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-2">GETJUMOVIN</h1>
        <p className="text-xl font-semibold mb-4">TRAIN LIKE AN ATHLETE</p>
        <p className="text-lg md:text-xl max-w-2xl mx-auto">
          Build strength, resilience, and confidence — online or in person.
        </p>
        <p className="mt-2 text-sm uppercase tracking-wide">Serving NJ + Online</p>
        
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto mb-12 text-center bg-white p-8 rounded-2xl shadow">
          <h3 className="text-2xl font-bold mb-3">Free Consultation</h3>
          <p className="text-lg mb-6">
            Not sure where to start? Book a free consultation to discuss your goals, injury history,
            and the best training plan for you.
          </p>
          <a
            href="https://calendly.com/your-link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white px-8 py-3 rounded-2xl shadow"
          >
            Book Free Consultation
          </a>
        </div>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Pricing & Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2">1-on-1 Training</h3>
              <p className="text-3xl font-bold mb-4">Up to $150</p>
              <p className="text-gray-700">Per session · In-person</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2">Online Program</h3>
              <p className="text-3xl font-bold mb-4">$400</p>
              <p className="text-gray-700">Customized training program</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2">Live Virtual Training</h3>
              <p className="text-3xl font-bold mb-4">$100</p>
              <p className="text-gray-700">Per live session</p>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Preview Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Small Group Training Schedule</h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-2">Monday</h3>
              <p className="text-lg">Small Group Strength</p>
              <p className="text-sm text-gray-600">6:00 PM – 7:00 PM</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-2">Wednesday</h3>
              <p className="text-lg">Speed & Conditioning</p>
              <p className="text-sm text-gray-600">6:00 PM – 7:00 PM</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-xl font-semibold mb-2">Saturday</h3>
              <p className="text-lg">Athlete Performance</p>
              <p className="text-sm text-gray-600">10:00 AM – 11:00 AM</p>
            </div>
          </div>
          <p className="text-center mt-6 text-sm text-gray-600">
            Small group sessions are capped at 4 athletes. Reserve your spot in advance.
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href="https://calendly.com/your-link"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-8 py-3 rounded-2xl shadow font-semibold"
            >
              Book Your Spot
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center">Athlete Results</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-6 rounded-2xl shadow">
              <p className="italic mb-4">"I’m stronger, faster, and pain-free for the first time in years. GETJUMOVIN helped me train smart again."</p>
              <p className="font-semibold">— Former College Athlete</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl shadow">
              <p className="italic mb-4">"The structure and accountability changed everything. I feel like an athlete again."</p>
              <p className="font-semibold">— Busy Professional</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl shadow">
              <p className="italic mb-4">"After multiple injuries, I didn’t think I’d train hard again. This program rebuilt my confidence."</p>
              <p className="font-semibold">— Injury Comeback Client</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Who This Is For</h2>
        <ul className="list-disc pl-6 text-lg space-y-2">
          <li>Athletes looking to improve performance</li>
          <li>Former athletes getting back into elite shape</li>
          <li>Busy professionals who want structured training</li>
          <li>Individuals recovering from injuries and setbacks</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section className="bg-black text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get Started</h2>
          <p className="mb-6 text-lg">Ready to get moving? Reach out and let’s build your plan.</p>
          <p className="text-lg">📧 GETJUMOVIN@gmail.com</p>
          <p className="text-lg">📞 609-533-9081</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} GETJUMOVIN. All rights reserved.
      </footer>
    </div>
  );
}
