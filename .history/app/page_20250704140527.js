import {
  getFeaturedProducts,
  getProducts,
} from "@/lib/firestore/products/read_server";
import Header from "./components/Header";
import FeaturedProductSlider from "./components/slider";
import Announcement from "./components/Announcementbar";
import NavBar from "./components/navbar";

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [featuredProducts, collections, categories, products] =
    await Promise.all([
      getFeaturedProducts(),
    ]);

  return (
    <main className="w-screen h-screen overflow-x-hidden overflow-y-auto">
      <Announcement/>
      <NavBar/>
      <Header />
      <FeaturedProductSlider featuredProducts={featuredProducts} />
    </main>
  );
}