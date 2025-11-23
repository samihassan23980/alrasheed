import { db } from "@/lib/firestore/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

export const getCollection = async ({ id }) => {
  const data = await getDoc(doc(db, `collections/${id}`));
  if (data.exists()) {
    return data.data();
  } else {
    return null;
  }
};

export const getCollections = async () => {
  const list = await getDocs(
    query (collection(db, "collections"), where("isFeatured", "==", true)));
  const collections = list.docs.map((snap) => ({
    id: snap.id,
    ...snap.data(),
  }));

  console.log("Fetched collections:", collections); // debug check

  return collections;
};
