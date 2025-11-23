import { Mail, Phone, Instagram, Facebook } from "lucide-react";
import Announcement from "../components/Announcementbar";
import NavBar from "../components/navbar";
import Header from "../components/header";
import Footer from "../components/footer";

export default function ContactUs() {
  return (
    <div className="flex flex-col min-h-screen">
      <Announcement />
      <NavBar />
      <Header />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">Contact Us</h1>

        <div className="space-y-6 text-lg text-gray-700">
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6 text-blue-600" />
            <span>Email: <a href="mailto:support@saadlala.com" className="text-blue-600 hover:underline">support@saadlala.com</a></span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-6 h-6 text-green-600" />
            <span>WhatsApp: <a href="https://wa.me/923001234567" target="_blank" className="text-green-600 hover:underline">+92 300 1234567</a></span>
          </div>

          <div className="flex items-center gap-3">
            <Instagram className="w-6 h-6 text-pink-500" />
            <span>Instagram: <a href="https://instagram.com/saadlalaofficial" target="_blank" className="text-pink-500 hover:underline">@saadlalaofficial</a></span>
          </div>

          <div className="flex items-center gap-3">
            <Facebook className="w-6 h-6 text-blue-700" />
            <span>Facebook: <a href="https://facebook.com/saadlalaofficial" target="_blank" className="text-blue-700 hover:underline">@saadlalaofficial</a></span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
import { Mail, Phone, Instagram, Facebook } from "lucide-react";
import Announcement from "../components/Announcementbar";
import NavBar from "../components/navbar";
import Header from "../components/header";
import Footer from "../components/footer";

export default function ContactUs() {
  return (
    <div className="flex flex-col min-h-screen">
      <Announcement />
      <NavBar />
      <Header />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">Contact Us</h1>

        {/* Intro Section */}
        <p className="text-lg text-gray-700 mb-8 text-center leading-relaxed">
          Have a question, feedback, or want to collaborate? We'd love to hear from you!
          Feel free to reach out to the <strong>Saad Lala</strong> team through the details below.
          We're always here to assist you.
        </p>

        {/* Contact Details */}
        <div className="space-y-6 text-lg text-gray-700">
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6 text-blue-600" />
            <span>Email: <a href="mailto:support@saadlala.com" className="text-blue-600 hover:underline">support@saadlala.com</a></span>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="w-6 h-6 text-green-600" />
            <span>WhatsApp: <a href="https://wa.me/923001234567" target="_blank" className="text-green-600 hover:underline">+92 300 1234567</a></span>
          </div>

          <div className="flex items-center gap-3">
            <Instagram className="w-6 h-6 text-pink-500" />
            <span>Instagram: <a href="https://instagram.com/saadlalaofficial" target="_blank" className="text-pink-500 hover:underline">@saadlalaofficial</a></span>
          </div>

          <div className="flex items-center gap-3">
            <Facebook className="w-6 h-6 text-blue-700" />
            <span>Facebook: <a href="https://facebook.com/saadlalaofficial" target="_blank" className="text-blue-700 hover:underline">@saadlalaofficial</a></span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
