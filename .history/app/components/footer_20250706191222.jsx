import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800 py-10 px-5 md:px-20">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 border-b border-gray-800 pb-8">
        
        {/* Brand Section */}
        <div>
          <h1 className="text-2xl font-bold tracking-wide">AL RASHEED SONS</h1>
          <p className="text-sm text-gray-400 mt-2">
            Premium Clothing for Modern Elegance
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-3 items-center">
            <Phone size={18} className="text-white" />
            <span className="text-sm text-gray-300">+91 910 XXXXXXX</span>
          </div>
          <div className="flex gap-3 items-center">
            <Mail size={18} className="text-white" />
            <span className="text-sm text-gray-300">rajendraaverma@gmail.com</span>
          </div>
          <div className="flex gap-3 items-center">
            <MapPin size={18} className="text-white" />
            <span className="text-sm text-gray-300">New Delhi, India</span>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="flex justify-center pt-6">
        <p className="text-xs text-gray-500 tracking-wide">
          © 2024. All rights reserved by Minhaj Anis
        </p>
      </div>
    </footer>
  );
}
