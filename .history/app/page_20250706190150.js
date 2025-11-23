import {
  getFeaturedProducts,
  getProducts
} from "@/lib/firestore/products/read_server";
import FeaturedProductSlider from "./components/slider";
import Announcement from "./components/Announcementbar";
import NavBar from "./components/navbar";
import Header from "./components/header";
import Collections from "./components/collections";
import { getCollections } from "@/lib/firestore/collections/read_server";
import Categories from "./components/categories";
import { getCategories } from "@/lib/firestore/categories/read_server";
import ProductsGridView from "./components/products";
import CustomerReviews from "./components/customerReview";

export const dynamic = 'force-dynamic'

export default async function Home() {
  const [featuredProducts,collections,categories,products] = await Promise.all([
    
  ])
  const featuredProducts = await getFeaturedProducts();  // no []
    const collections = await getCollections();  // no []
    const categories = await getCategories();  // no []
        const products = await getProducts();  // no []


  return (
    <main className="w-screen h-screen overflow-x-hidden overflow-y-auto">
      <Announcement />
      <NavBar />
      <Header/>
      <FeaturedProductSlider featuredProducts={featuredProducts} />
      <Collections collections={collections} />
      <Categories categories={categories}/>
      <ProductsGridView products={products}/>
      <CustomerReviews />
    </main>
  );
}
