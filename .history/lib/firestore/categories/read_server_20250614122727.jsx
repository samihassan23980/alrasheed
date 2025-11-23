import { db } from "@/lib/firestore/firebase";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";

export const getCategory = async ({ id }) => {
  const snap = await getDoc(doc(db, `categories/${id}`));
  if (snap.exists()) {
    const { id: docId, name, slug, imageBase64, timestampCreate, timestampUpdate } = snap.data();
    return { id: docId, name, slug, imageBase64, timestampCreate, timestampUpdate };
  } else {
    return null;
  }
};

export const getCategories = async () => {
  const list = await getDocs(collection(db, "categories"));
  return list.docs.map((snap) => {
    const { id, name, slug, imageBase64, timestampCreate, timestampUpdate } = snap.data();
    return { id, name, slug, imageBase64, timestampCreate, timestampUpdate };
  });
};
