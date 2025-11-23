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

// ✅ Recursively convert Firestore Timestamps to millis
const sanitizeFirestoreTimestamps = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map(sanitizeFirestoreTimestamps);
  }

  if (obj && typeof obj === "object") {
    if (
      typeof obj.seconds === "number" &&
      typeof obj.nanoseconds === "number"
    ) {
      return new Date(obj.seconds * 1000).getTime();
    }

    return Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [
        key,
        sanitizeFirestoreTimestamps(value),
      ])
    );
  }

  return obj;
};

// ✅ Get single product by id
export const getProduct = async ({ id }) => {
  const data = await getDoc(doc(db, `products/${id}`));
  if (data.exists()) {
    return sanitizeFirestoreTimestamps({ id: data.id, ...data.data() });
  } else {
    return null;
  }
};

// ✅ Get all featured products
export const getFeaturedProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), where("isFeatured", "==", true))
  );
  return list.docs.map((docSnap) =>
    sanitizeFirestoreTimestamps({ id: docSnap.id, ...docSnap.data() })
  );
};

// ✅ Get all products ordered by create timestamp
export const getProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), orderBy("timestampCreate", "desc"))
  );
  return list.docs.map((docSnap) =>
    sanitizeFirestoreTimestamps({ id: docSnap.id, ...docSnap.data() })
  );
};

// ✅ Get products by category id
export const getProductsByCategory = async ({ categoryId }) => {
  const list = await getDocs(
    query(
      collection(db, "products"),
      where("categoryId", "==", categoryId),
      orderBy("timestampCreate", "desc")
    )
  );
  return list.docs.map((docSnap) =>
    sanitizeFirestoreTimestamps({ id: docSnap.id, ...docSnap.data() })
  );
};
