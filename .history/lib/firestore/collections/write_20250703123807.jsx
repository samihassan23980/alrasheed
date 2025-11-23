import { db } from "@/lib/firestore/firebase";
import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

// Create New Collection — image as base64
export const createNewCollection = async ({ data, imageBase64 }) => {
  if (!imageBase64) throw new Error("Image is required");
  if (!data?.title) throw new Error("Title is required");
  if (!data?.products || data?.products?.length === 0)
    throw new Error("Products are required");

  const newId = doc(collection(db, "ids")).id;

  await setDoc(doc(db, `collections/${newId}`), {
    ...data,
    id: newId,
    imageBase64: imageBase64,
    timestampCreate: Timestamp.now(),
  });
};

// Update Collection
export const updateCollection = async ({ data, imageBase64 }) => {
  if (!data?.title) throw new Error("Title is required");
  if (!data?.products || data?.products?.length === 0)
    throw new Error("Products are required");
  if (!data?.id) throw new Error("ID is required");

  const id = data.id;

  await updateDoc(doc(db, `collections/${id}`), {
    ...data,
    ...(imageBase64 && { imageBase64: imageBase64 }),
    timestampUpdate: Timestamp.now(),
  });
};

// Delete Collection
export const deleteCollection = async ({ id }) => {
  if (!id) throw new Error("ID is required");
  await deleteDoc(doc(db, `collections/${id}`));
};
