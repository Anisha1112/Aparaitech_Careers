import React from "react";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import ALogo from "../assets/ALogo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = "917757006693";

  return (
    <footer className="relative text-white overflow-hidden">

      {/* 🌌 BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-purple-900 to-indigo-900"></div>

      {/* ✨ GLOW BLOBS */}
      <div className="absolute w-96 h-96 bg-purple-500 blur-[150px] opacity-30 top-0 left-0 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-blue-500 blur-[150px] opacity-30 bottom-0 right-0 animate-pulse"></div>

      {/* 🔥 TOP GRADIENT LINE */}
      <div className="h-1 w-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* 🏢 COMPANY SECTION */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <img src={ALogo} alt="logo" className="h-12" />
              <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-pink-500 text-transparent bg-clip-text">
                Aparaitech
              </h2>
            </div>

            <p className="text-gray-300 leading-relaxed max-w-md">
              We craft AI-powered software, scalable web apps, and modern mobile
              solutions that transform ideas into powerful digital products.
            </p>

            <p className="text-sm text-gray-400 italic">
              "Innovate. Build. Scale. 🚀"
            </p>

            {/* 🔥 WHATSAPP BUTTON */}
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full 
              bg-gradient-to-r from-green-400 to-green-600 
              hover:scale-110 transition-all duration-300 shadow-xl"
            >
              <MessageCircle size={20} />
              Chat with Us
            </a>
          </div>

          {/* 📍 CONTACT CARD */}
          <div className="relative group">

            {/* Neon Border Glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-pink-500 to-purple-500 blur opacity-30 group-hover:opacity-60 transition"></div>

            <div className="relative p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">

              <h3 className="text-2xl font-semibold mb-6 text-yellow-400">
                Contact & Location
              </h3>

              {/* CONTACT ITEMS */}
              <div className="flex flex-col gap-4 text-gray-300 text-sm">

                <div className="flex items-center gap-3 hover:text-yellow-400 transition">
                  <MapPin className="text-yellow-400" size={18} />
                  Baramati, Maharashtra, India
                </div>

                <a
                  href="mailto:hagareanisha@gmail.com"
                  className="flex items-center gap-3 hover:text-yellow-400 transition"
                >
                  <Mail className="text-yellow-400" size={18} />
                  hagareanisha@gmail.com
                </a>

                <a
                  href="tel:+917757006693"
                  className="flex items-center gap-3 hover:text-yellow-400 transition"
                >
                  <Phone className="text-yellow-400" size={18} />
                  +91 7757006693
                </a>
              </div>

              {/* 🗺️ MAP */}
              <div className="mt-6 rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-500">
                <iframe
                  title="Baramati Map"
                  src="https://www.google.com/maps?q=Baramati,Maharashtra&output=embed"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  loading="lazy"
                  className="rounded-xl"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* 🔥 DIVIDER */}
        <div className="border-t border-white/20 my-10"></div>

        {/* ⚡ BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm gap-3">
          <p>© {currentYear} Aparaitech Technologies</p>
          <p className="text-xs text-gray-500">
            Designed with ❤️ for Future Tech
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;