import { db } from "@/lib/firestore/firebase";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

// Create new category
export const createNewCategory = async ({ data, imageBase64 }) => {
  if (!imageBase64) {
    throw new Error("Image is required");
  }

  await addDoc(collection(db, "categories"), {
    name: data.name,
    slug: data.slug,
    imageBase64: imageBase64,
    timestampCreate: serverTimestamp(),
    timestampUpdate: serverTimestamp(),
  });
};

// Update existing category
export const updateCategory = async ({ data, imageBase64 }) => {
  const docRef = doc(db, `categories/${data.id}`);

  const payload = {
    name: data.name,
    slug: data.slug,
    timestampUpdate: serverTimestamp(),
  };

  if (imageBase64) {
    payload.imageBase64 = imageBase64;
  }

  await updateDoc(docRef, payload);
};
