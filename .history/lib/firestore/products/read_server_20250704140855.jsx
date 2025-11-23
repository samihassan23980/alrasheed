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

// 🔧 Utility to serialize Firestore Timestamps
const serializeProduct = (doc) => {
  const data = doc.data();
  return {
    ...data,
    id: doc.id,
    timestampCreate: data.timestampCreate?.toDate().toISOString() || null,
    timestampUpdate: data.timestampUpdate?.toDate().toISOString() || null,
  };
};

export const getProduct = async ({ id }) => {
  const docSnap = await getDoc(doc(db, `products/${id}`));
  if (docSnap.exists()) {
    return serializeProduct(docSnap);
  } else {
    return null;
  }
};

export const getFeaturedProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), where("isFeatured", "==", true))
  );
  return list.docs.map(serializeProduct);
};

export const getProducts = async () => {
  const list = await getDocs(
    query(collection(db, "products"), orderBy("timestampCreate", "desc"))
  );
  return list.docs.map(serializeProduct);
};

export const getProductsByCategory = async ({ categoryId }) => {
  const list = await getDocs(
    query(
      collection(db, "products"),
      orderBy("timestampCreate", "desc"),
      where("categoryId", "==", categoryId)
    )
  );
  return list.docs.map(serializeProduct);
};
