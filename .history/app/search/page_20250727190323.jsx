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
      <div className="flex flex-col space-y-6">
        <Announcement />
        <NavBar/>
        <Header />
      </div>
    <section className="p-4 sm:p-6 md:p-10 max-w-[1300px] h-screen mx-auto">
      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search for a product..."
        className="border border-gray-300 rounded px-4 py-2 w-full mb-4 text-sm sm:text-base focus:outline-none focus:border-black"
      />

      {loading && (
        <p className="text-center text-gray-500 text-sm sm:text-base">
          Loading...
        </p>
      )}

      {!loading && searchTerm.length > 1 && results.length === 0 && (
        <p className="text-center text-red-500 font-medium text-sm sm:text-base">
          No results found
        </p>
      )}

      {results.length > 0 && <ProductsGridView products={results} />}
    </section>
    <Footer/>
    </>
  );
}
