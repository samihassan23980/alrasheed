// lib/firestore/products/search.js
import { db } from "@/lib/firestore/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export async function searchProductsByName(searchTerm) {
  if (!searchTerm) return [];

  const productsRef = collection(db, "products");

  const q = query(
    productsRef,
    where("name", ">=", searchTerm),
    where("name", "<=", searchTerm + "\uf8ff")
  );

  const querySnapshot = await getDocs(q);

  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}
