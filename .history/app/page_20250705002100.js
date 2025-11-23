import {
  getFeaturedProducts
} from "@/lib/firestore/products/read_server";
import FeaturedProductSlider from "./components/slider";
import Announcement from "./components/Announcementbar";
import NavBar from "./components/navbar";
import Header from "./components/header";
import Collections from "./components/collections";
import { getCollections } from "@/lib/firestore/collections/read_server";

export const dynamic = 'force-dynamic'

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();  // no []
    const collections = await getCollections();  // no []

  return (
    <main className="w-screen h-screen flex flex-col overflow-x-hidden overflow-y-auto">
      <Announcement />
      <NavBar />
      <Header/>
      <FeaturedProductSlider featuredProducts={featuredProducts} />
      <Collections collections={collections} />
    </main>
  );
}
