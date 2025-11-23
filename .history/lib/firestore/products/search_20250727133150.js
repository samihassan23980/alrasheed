import { db } from "@/lib/firestore/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export async function searchProductsByName(searchTerm) {
  if (!searchTerm) return [];

  const productsRef = collection(db, "products");

  const q = query(
    productsRef,
    where("title", ">=", searchTerm),
    where("title", "<=", searchTerm + "\uf8ff")
  );

  const querySnapshot = await getDocs(q);
  const result = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  console.log("🔍 Search result:", result); // Debug line

  return result;
}
