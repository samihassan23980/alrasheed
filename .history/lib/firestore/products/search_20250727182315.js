import { collection, query } from "firebase/firestore";
import { db } from "../firebase";

export async function searchProductsByName(searchTerm) {
  if (!searchTerm) return [];

  const normalizedTerm = searchTerm.trim().toLowerCase();
  console.log("🔍 Normalized term:", normalizedTerm);

  const productsRef = collection(db, "products");
  const q = query(
    productsRef,
    where("title_lowercase", ">=", normalizedTerm),
    where("title_lowercase", "<=", normalizedTerm + "\uf8ff")
  );

  const querySnapshot = await getDocs(q);
  console.log("📦 Firestore result:", querySnapshot.size);

  const result = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  console.log("🔍 Search result:", result);
  return result;
}
