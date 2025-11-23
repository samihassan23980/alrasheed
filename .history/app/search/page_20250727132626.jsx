"use client";
import { useState } from "react";
import { searchProductsByName } from "@/lib/firestore/products/search";

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.length >= 1) {
      const res = await searchProductsByName(term);
      setResults(res);
    } else {
      setResults([]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <input
        type="text"
        placeholder="Search for products..."
        value={searchTerm}
        onChange={handleSearch}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4"
      />

      {results.length > 0 ? (
        <ul className="space-y-2">
          {results.map((item) => (
            <li
              key={item.id}
              className="border p-3 rounded shadow hover:bg-gray-50"
            >
              <h3 className="font-semibold text-lg">{item.name}</h3>
              {/* Add more product info if needed */}
            </li>
          ))}
        </ul>
      ) : (
        searchTerm && <p>No results found.</p>
      )}
    </div>
  );
}
