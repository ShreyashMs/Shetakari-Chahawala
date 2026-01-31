import { useRef } from "react";
import "./App.css";

function App() {
  const formRef = useRef(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FFF8EF] text-[#3D2B1F]">

      {/* HEADER */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between px-6 md:px-10 py-5 bg-[#FFF1DC] shadow-sm gap-4">
        <div className="flex items-center gap-3">
          <img
            src="/logo.jpeg"
            alt="Shetkari Chahawala"
            className="w-10 h-10 rounded-full object-cover"
          />
          <h2 className="text-xl font-bold">Shetkari Chahawala</h2>
        </div>

        <nav className="overflow-x-auto">
          <div className="flex gap-6 font-medium text-sm md:text-base whitespace-nowrap">
            <span className="text-[#D63031] cursor-pointer">Home</span>
            <span className="cursor-pointer hover:text-[#D63031]">Franchise</span>
            <span className="cursor-pointer hover:text-[#D63031]">Locations</span>
            <span className="cursor-pointer hover:text-[#D63031]">Products</span>
            <span className="cursor-pointer hover:text-[#D63031]">Feedback</span>
            <span className="cursor-pointer hover:text-[#D63031]">About Us</span>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section
        className="h-[420px] md:h-[520px] flex items-center px-6 md:px-16 text-center md:text-left"
        style={{
          backgroundImage:
            "linear-gradient(rgba(61,43,31,0.6), rgba(61,43,31,0.6)), url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-xl mx-auto md:mx-0">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Where Every Sip Tells a Farmer’s Story.
          </h1>
          <p className="text-[#E6B182] mb-6">
            Taste the tradition, share the joy.
          </p>
          <button
            onClick={scrollToForm}
            className="flex items-center justify-center rounded-full bg-[#D63031] hover:bg-red-700 transition shadow-md"
          >
            <img
              src="lable.png"
              alt="शेतकरी चहावाला"
              className="h-auto max-w-full object-contain filter brightness-0 invert"
            />
          </button>


        </div>
      </section>

      {/* OUR CRAFT */}
      <section className="px-6 md:px-16 py-14 bg-[#FFF8EF]">
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-12 text-[#3D2B1F]">
          OUR CRAFT
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center">
          <CraftItem
            title="Authentic Taste"
            icon="☕"
            description="Savor the rich flavors brewed from the finest ingredients."
          />
          <CraftItem
            title="Natural Ingredients"
            icon="🌿"
            description="Only fresh, natural, and high-quality ingredients go into every cup."
          />
          <CraftItem
            title="Stories & Warmth"
            icon="❤️"
            description="Every sip carries a farmer’s story and brings friends closer."
          />
        </div>
      </section>


      {/* POPULAR BLENDS */}
      <section className="px-6 md:px-16 py-14 bg-[#FFF1DC]">
        <h2 className="text-center text-xl font-semibold mb-10">
          POPULAR BLENDS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          <TeaCard name="Masala Chai" price="₹15" pic="/chai-1.jpg" />
          <TeaCard name="Gulacha Chai" price="₹10" pic="/chai-2.jpg" />
          <TeaCard name="Ukadlela Chaha" price="₹20" pic="/chai-3.jpg" />
        </div>
      </section>

      {/* CONTACT FORM */}
      <section
        ref={formRef}
        className="px-6 md:px-16 py-16 bg-[#FFF8EF]"
      >
        <h2 className="text-center text-2xl md:text-3xl font-bold mb-12 text-[#3D2B1F]">
          Contact Us
        </h2>

        <form className="max-w-xl mx-auto bg-[#FFF1DC] p-8 md:p-10 rounded-3xl shadow-lg space-y-6 border-2 border-[#F9A825]">

          <div>
            <label className="block mb-2 font-medium text-[#3D2B1F]">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-5 py-3 rounded-xl border border-[#D63031] focus:border-[#D63031] bg-[#FFF8EF] text-[#3D2B1F] placeholder-[#A17453] focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-[#3D2B1F]">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 py-3 rounded-xl border border-[#D63031] focus:border-[#D63031] bg-[#FFF8EF] text-[#3D2B1F] placeholder-[#A17453] focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-[#3D2B1F]">Phone Number</label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full px-5 py-3 rounded-xl border border-[#D63031] focus:border-[#D63031] bg-[#FFF8EF] text-[#3D2B1F] placeholder-[#A17453] focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-[#3D2B1F]">Message</label>
            <textarea
              rows="5"
              placeholder="Write your message"
              className="w-full px-5 py-3 rounded-xl border border-[#D63031] focus:border-[#D63031] bg-[#FFF8EF] text-[#3D2B1F] placeholder-[#A17453] focus:outline-none resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#D63031] text-white font-semibold text-lg hover:bg-red-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>


      {/* FOOTER */}
      <footer className="px-6 md:px-16 py-6 bg-[#3D2B1F] text-white flex flex-col md:flex-row gap-4 justify-between items-center text-sm">
        <span>Follow Our Journey</span>
        <span> <a href="https://www.instagram.com/shetkari_chahawala_hiwarkhed_/?hl=en">© Shetkari Chahawala</a></span>
      </footer>
    </div>
  );
}

/* COMPONENTS */

function CraftItem({ title, icon, description }) {
  return (
    <div className="flex flex-col items-center gap-4 group">
      <div className="w-20 h-20 rounded-full bg-[#F9A825] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <p className="font-semibold text-[#3D2B1F]">{title}</p>
      <p className="text-[#A17453] text-sm max-w-xs">{description}</p>
    </div>
  );
}


function TeaCard({ name, price, pic }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 text-center border-2 border-[#D63031]
      hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      <div className="w-full h-40 bg-[#FFF4E6] rounded-xl mb-4 flex items-center justify-center">
        <img
          src={pic}
          alt={name}
          className="w-32 h-32 object-contain rounded-full border-4 border-[#F9A825]"
        />
      </div>

      <h3 className="font-semibold text-lg mb-2">{name}</h3>

      <span className="inline-block px-5 py-1.5 rounded-full bg-[#F9A825] font-bold text-sm">
        {price}
      </span>
    </div>
  );
}


export default App;
