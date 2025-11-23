import { db } from "@/lib/firestore/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

// Get a single collection by id
export const getCollection = async ({ id }) => {
  const docRef = doc(db, "collections", id);
  const data = await getDoc(docRef);
  if (data.exists()) {
    return { id: data.id, ...data.data() };
  } else {
    return null;
  }
};

// Get all collections
export const getCollections = async () => {
  const list = await getDocs(collection(db, "collections"));
  return list.docs.map((snap) => ({ id: snap.id, ...snap.data() }));
};
