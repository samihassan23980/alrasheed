import { db } from "@/lib/firestore/firebase";
import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

// CREATE CATEGORY (with imageBase64 directly stored in Firestore)
export const createNewCategory = async ({ data, imageBase64 }) => {
  if (!imageBase64) {
    throw new Error("Image is Required");
  }
  if (!data?.name) {
    throw new Error("Name is required");
  }
  if (!data?.slug) {
    throw new Error("Slug is required");
  }

  const newId = doc(collection(db, `ids`)).id;

  await setDoc(doc(db, `categories/${newId}`), {
    ...data,
    id: newId,
    imageBase64: imageBase64,
    timestampCreate: Timestamp.now(),
  });
};

// UPDATE CATEGORY
export const updateCategory = async ({ data, imageBase64 }) => {
  if (!data?.name) {
    throw new Error("Name is required");
  }
  if (!data?.slug) {
    throw new Error("Slug is required");
  }
  if (!data?.id) {
    throw new Error("ID is required");
  }

  const id = data.id;

  const updateData = {
    ...data,
    timestampUpdate: Timestamp.now(),
  };

  if (imageBase64) {
    updateData.imageBase64 = imageBase64;
  }

  await updateDoc(doc(db, `categories/${id}`), updateData);
};

// DELETE CATEGORY
export const deleteCategory = async ({ id }) => {
  if (!id) {
    throw new Error("ID is required");
  }
  await deleteDoc(doc(db, `categories/${id}`));
};
