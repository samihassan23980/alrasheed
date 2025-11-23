

import { db } from "@/lib/firestore/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";

// Yeh helper function timestamps ko plain numbers mein convert karega
const sanitizeFirestoreTimestamps = (obj) => {
  if (!obj || typeof obj !== "object") return obj;

  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => {
      if (value?.toMillis) {
        return [key, value.toMillis()];
      }
      if (typeof value === "object" && value !== null) {
        return [key, sanitizeFirestoreTimestamps(value)];
      }
      return [key, value];
    })
  );
};

export const getProduct = async ({ id }) => {
  const data = await getDoc(doc(db, `products/${id}`));
  if (data.exists()) {
    return sanitizeFirestoreTimestamps({ id: data.id, ...data.data() });
  } else {
    return null;
  }
};

export const getFeaturedProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), where("isFeatured", "==", true))
  );
  return list.docs.map((snap) =>
    sanitizeFirestoreTimestamps({ id: snap.id, ...snap.data() })
  );
};

export const getProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), orderBy("timestampCreate", "desc"))
  );
  return list.docs.map((snap) =>
    sanitizeFirestoreTimestamps({ id: snap.id, ...snap.data() })
  );
};

export const getProductsByCategory = async ({ categoryId }) => {
  const list = await getDocs(
    query(
      collection(db, "products"),
      orderBy("timestampCreate", "desc"),
      where("categoryId", "==", categoryId)
    )
  );
  return list.docs.map((snap) =>
    sanitizeFirestoreTimestamps({ id: snap.id, ...snap.data() })
  );
};
