"use client";

import { db } from "../firebase"; // Adjust path if needed
import { collection, getDocs } from "firebase/firestore";

export async function searchProductsByName(name) {
  if (!name) return [];

  const productsRef = collection(db, "products");
  const snapshot = await getDocs(productsRef);

  const allProducts = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  console.log("🛒 All Products from Firestore:", allProducts);

  const filtered = allProducts.filter((product) =>
    product.title?.toLowerCase().includes(name.toLowerCase())
  );

  console.log("🔍 Filtered Results:", filtered);

  return filtered;
}
