import {
  getFeaturedProducts
} from "@/lib/firestore/products/read_server";
import FeaturedProductSlider from "./components/slider";
import Announcement from "./components/Announcementbar";
import NavBar from "./components/navbar";

export const dynamic = 'force-dynamic'

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();  // no []

  return (
    <main className="w-screen h-screen overflow-x-hidden overflow-y-auto">
      <Announcement />
      <NavBar />
      <He
      <FeaturedProductSlider featuredProducts={featuredProducts} />
    </main>
  );
}
