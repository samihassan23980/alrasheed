import { db } from "@/lib/firestore/firebase";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
} from "firebase/firestore";

export const getCollection = async ({ id }) => {
  const data = await getDoc(doc(db, `collections/${id}`));
  if (data.exists()) {
    const collectionData = data.data();
    return {
      id: data.id,
      ...convertTimestamps(collectionData),
    };
  } else {
    return null;
  }
};

export const getCollections = async () => {
  const list = await getDocs((collection(db, "collections"))
  );

  const collections = list.docs.map((snap) => {
    const data = snap.data();
    return {
      id: snap.id,
      ...convertTimestamps(data),
    };
  });

  console.log("Fetched collections:", collections); // debug check

  return collections;
};

// Utility: converts any Firestore Timestamps to millis
function convertTimestamps(obj) {
  const result = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      // Check if value has toMillis method (Firestore Timestamp)
      if (value && typeof value.toMillis === "function") {
        result[key] = value.toMillis();
      } else {
        result[key] = value;
      }
    }
  }
  return result;
}
console.log("Collection data:", data);
console.log("imageBase64:", data.imageBase64);
