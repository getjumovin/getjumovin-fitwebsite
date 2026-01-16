export default function App() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* HERO */}
      <section className="bg-[#8EC9E6] py-20 px-6 text-center">
        <img
          src="/Final_GetJuMovin_1c-removebg-preview.png"
          alt="GETJUMOVIN logo"
          className="h-32 md:h-40 mx-auto mb-6"
        />
        <h1 className="text-4xl md:text-6xl font-bold">GETJUMOVIN</h1>
        <p className="text-xl font-semibold mt-2">TRAIN LIKE AN ATHLETE</p>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Strength. Speed. Resilience. In-person & online training built for real performance.
        </p>
        <p className="mt-2 text-sm uppercase tracking-wide">
          Serving NJ + Online
        </p>
      </section>

      {/* FREE CONSULT */}
      <section className="py-16 px-6 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-4">Free Consultation</h2>
        <p className="mb-6 text-lg max-w-xl mx-auto">
          Let’s talk goals, injuries, and how to get you training like an athlete again.
        </p>
        <a
          href="https://calendly.com/your-link"
          target="_blank"
          className="inline-block bg-black text-white px-8 py-3 rounded-2xl font-semibold"
        >
          Book Free Consultation
        </a>
      </section>

      {/* PRICING */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Pricing & Packages</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-6 rounded-2xl shadow text-center">
            <h3 className="text-xl font-semibold">1-on-1 Training</h3>
            <p className="text-3xl font-bold my-4">Up to $150</p>
            <p>In-person sessions</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl shadow text-center">
            <h3 className="text-xl font-semibold">Online Program</h3>
            <p className="text-3xl font-bold my-4">$400</p>
            <p>Custom training plan</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl shadow text-center">
            <h3 className="text-xl font-semibold">Live Virtual</h3>
            <p className="text-3xl font-bold my-4">$100</p>
            <p>Per session</p>
          </div>
        </div>
      </section>

      {/* SMALL GROUP */}
      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Small Group Training (3–4 Athletes)
        </h2>
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow text-center">
          <p className="text-lg mb-4">
            $75 per athlete · Reserve your spot for $15
          </p>
          <p className="mb-6">
            Performance-based training focused on strength, speed, and durability.
          </p>
          <a
            href="https://calendly.com/your-link"
            target="_blank"
            className="bg-black text-white px-8 py-3 rounded-2xl font-semibold"
          >
            Book Your Spot
          </a>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Athlete Results</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-6 rounded-2xl shadow">
            <p className="italic">
              “Stronger, faster, and pain-free for the first time in years.”
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl shadow">
            <p className="italic">
              “The structure brought the athlete mindset back.”
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl shadow">
            <p className="italic">
              “Confidence and performance rebuilt after injury.”
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-10 text-center">
        <p>📧 getjumovin@gmail.com</p>
        <p>📞 609-533-9081</p>
        <p className="mt-4 text-sm">
          © {new Date().getFullYear()} GETJUMOVIN
        </p>
      </footer>
    </div>
  );
}
