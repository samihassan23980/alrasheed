"use client";

import { useState, useEffect } from "react";
import { getFeaturedProducts } from "@/lib/firestore/products/read";
import Header from "./components/Header";
import FeaturedProductSlider from "./components/slider";
import Announcement from "./components/Announcementbar";
import NavBar from "./components/navbar";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      const products = await getFeaturedProducts();
      setFeaturedProducts(products);
      setLoading(false);
    };

    fetchFeatured();
  }, []);

  return (
    <main className="w-screen h-screen overflow-x-hidden overflow-y-auto">
      <Announcement />
      <NavBar />
      <Header />
      {loading ? (
        <div className="text-center py-10 text-gray-500">Loading featured products…</div>
      ) : (
        <FeaturedProductSlider featuredProducts={featuredProducts} />
      )}
    </main>
  );
}
