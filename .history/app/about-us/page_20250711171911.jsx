import Announcement from "../components/Announcementbar";
import Footer from "../components/footer";
import Header from "../components/header";
import NavBar from "../components/navbar";

export default function AboutUs() {
  return (
    <div className="flex flex-col min-h-screen">
      <Announcement />
      <NavBar />
      <Header />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center">About Saad Lala</h1>

        <p className="mb-5 text-base sm:text-lg leading-relaxed text-gray-700 text-justify">
          Welcome to <strong>Saad Lala</strong>, where tradition meets contemporary style.
          Founded with a passion for quality and craftsmanship, Saad Lala is more than just a clothing brand — 
          it’s a commitment to preserving our rich cultural heritage while embracing modern trends.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">Our Story</h2>
        <p className="mb-5 text-base sm:text-lg leading-relaxed text-gray-700 text-justify">
          Established in the heart of Pakistan’s fashion scene, Saad Lala was born out of a desire to offer elegant,
          timeless attire for men who appreciate both style and substance. Every piece in our collection is
          thoughtfully designed, combining the finest fabrics with impeccable tailoring.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">Our Mission</h2>
        <p className="mb-5 text-base sm:text-lg leading-relaxed text-gray-700 text-justify">
          To redefine eastern wear by blending traditional designs with modern aesthetics, making every outfit a statement
          of pride, elegance, and individuality.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">Why Choose Us?</h2>
        <ul className="list-disc pl-6 space-y-2 text-base sm:text-lg text-gray-700">
          <li>Premium quality fabrics and materials</li>
          <li>Exclusive designs inspired by our rich culture</li>
          <li>Affordable fashion without compromising on quality</li>
          <li>Exceptional customer service and satisfaction</li>
        </ul>

        <p className="text-base sm:text-lg mt-6 leading-relaxed text-gray-700 text-justify">
          Thank you for choosing Saad Lala. We look forward to being a part of your wardrobe and your story.
        </p>
      </main>

      <Footer />
    </div>
  );
}
