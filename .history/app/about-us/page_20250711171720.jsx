import Announcement from "../components/Announcementbar";
import Footer from "../components/footer";
import Header from "../components/header";
import NavBar from "../components/navbar";

export default function AboutUs() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Announcement/>
      <NavBar/>
      <Header/>
      <h1 className="text-4xl font-bold mb-6 text-center">About Saad Lala</h1>
      
      <p className="mb-4 text-lg">
        Welcome to <strong>Saad Lala</strong>, where tradition meets contemporary style. 
        Founded with a passion for quality and craftsmanship, Saad Lala is more than just a clothing brand — 
        it’s a commitment to preserving our rich cultural heritage while embracing modern trends.
      </p>
      
      <h2 className="text-2xl font-semibold mt-6 mb-2">Our Story</h2>
      <p className="mb-4">
        Established in the heart of Pakistan’s fashion scene, Saad Lala was born out of a desire to offer elegant, 
        timeless attire for men who appreciate both style and substance. Every piece in our collection is 
        thoughtfully designed, combining the finest fabrics with impeccable tailoring.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Our Mission</h2>
      <p className="mb-4">
        To redefine eastern wear by blending traditional designs with modern aesthetics, making every outfit a statement 
        of pride, elegance, and individuality.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">Why Choose Us?</h2>
      <ul className="list-disc pl-5 space-y-2 mb-4">
        <li>Premium quality fabrics and materials</li>
        <li>Exclusive designs inspired by our rich culture</li>
        <li>Affordable fashion without compromising on quality</li>
        <li>Exceptional customer service and satisfaction</li>
      </ul>

      <p className="text-lg">
        Thank you for choosing Saad Lala. We look forward to being a part of your wardrobe and your story.
      </p>
      <Footer/>
    </div>
  );
}
