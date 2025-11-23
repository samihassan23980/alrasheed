"use client";

import { useState } from "react";
import { searchProductsByName } from "@/lib/firestore/products/search";
import ProductsGridView from "../components/products";
import Announcement from "../components/Announcementbar";
import Header from "../components/header";
import Footer from "../components/footer";
import NavBar from "../components/navbar";

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    const res = await searchProductsByName(term);
    setResults(res);
    setLoading(false);
  };

  return (
    <>
      <Announcement />
      <NavBar />
      <Header />

      <main className="max-w-screen-xl mx-auto px-4 -mt-1.5 sm:px-6 lg:px-8 py-10 min-h-screen">
        <div className="mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search for products..."
            className="w-full max-w-xl mx-auto block border border-gray-300 rounded-full shadow-sm px-6 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-black transition-all duration-200"
          />
        </div>

        {loading && (
          <div className="text-center text-gray-500 text-sm sm:text-base">
            Searching...
          </div>
        )}

        {!loading && searchTerm.length > 1 && results.length === 0 && (
          <div className="text-center text-red-600 font-medium text-sm sm:text-base">
            No results found for "<span className="font-semibold">{searchTerm}</span>"
          </div>
        )}

        {!loading && results.length > 0 && (
          <div className="mt-3">
            <h2 className="text-lg sm:text-xl text-center font-semibold mb-4">
              Showing results for "<span className="font-semibold">{searchTerm}</span>"
            </h2>
            <ProductsGridView products={results} />
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
