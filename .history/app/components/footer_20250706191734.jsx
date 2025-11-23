import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800 py-12 px-6 md:px-20">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10 border-b border-gray-800 pb-10">
        
        {/* Brand Info */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-wider font-serif">AL RASHEED SONS</h1>
          <p className="text-sm text-gray-400 mt-3 max-w-xs leading-relaxed">
            Premium clothing brand blending tradition with modern elegance. Explore our exclusive collections crafted for style and comfort.
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-3 items-center hover:text-gray-200 transition">
            <Phone size={18} />
            <span className="text-sm text-gray-300">+91 910 XXXXXXX</span>
          </div>
          <div className="flex gap-3 items-center hover:text-gray-200 transition">
            <Mail size={18} />
            <span className="text-sm text-gray-300">alrasheedsons@gmail.com</span>
          </div>
          <div className="flex gap-3 items-center hover:text-gray-200 transition">
            <MapPin size={18} />
            <span className="text-sm text-gray-300">Karachi, Pakistan</span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col md:flex-row md:justify-between items-center pt-8 gap-3">
        <p className="text-xs text-gray-500 tracking-wider">
          © 2025 AL RASHEED SONS. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-xs text-gray-500 hover:text-white transition">Privacy Policy</a>
          <a href="#" className="text-xs text-gray-500 hover:text-white transition">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}
