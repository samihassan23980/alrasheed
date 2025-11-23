"use client";
import { useState } from "react";
import { searchProductsByName } from "@/lib/firestore/products/search";

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.length >= 2) {
      setLoading(true);
      const res = await searchProductsByName(term.toLowerCase());
      setResults(res);
      setLoading(false);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={handleSearch}
        className="w-full border rounded p-2"
      />

      {loading && <p className="mt-2">Loading...</p>}

      {!loading && results.length === 0 && searchTerm.length >= 2 && (
        <p className="mt-2">No results found</p>
      )}

      <ul className="mt-4 space-y-3">
        {results.map((product) => (
          <li key={product.id} className="border p-3 rounded">
            <p className="font-bold">{product.title}</p>
            <p>{product.shortDescription}</p>
            <p>Rs. {product.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
