import { db } from "@/lib/firestore/firebase";
import { collection, doc, getDoc, getDocs } from "firebase/firestore";

// Get single category by ID
export const getCategory = async ({ id }) => {
  const data = await getDoc(doc(db, "categories", id));
  if (data.exists()) {
    const categoryData = data.data();
    return {
      id: data.id,
      ...convertTimestamps(categoryData),
    };
  } else {
    return null;
  }
};

// Get all categories
export const getCategories = async () => {
  const list = await getDocs(collection(db, "categories"));

  const categories = list.docs.map((snap) => {
    const data = snap.data();
    return {
      id: snap.id,
      ...convertTimestamps(data),
    };
  });

  console.log("Fetched categories:", categories);
  return categories;
};

// Utility: converts Firestore Timestamps to millis
function convertTimestamps(obj) {
  const result = {};
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key];
      if (value && typeof value.toMillis === "function") {
        result[key] = value.toMillis();
      } else {
        result[key] = value;
      }
    }
  }
  return result;
}
