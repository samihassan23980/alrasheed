import { db } from "@/lib/firestore/firebase";
import {
  collection,
  deleteDoc,
  deleteField,
  doc,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

export const createNewCategory = async ({ data, imageBase64 }) => {
  if (!data?.name) throw new Error("Name is required");
  if (!data?.slug) throw new Error("Slug is required");
  if (!imageBase64) throw new Error("Image is required");

  const newId = doc(collection(db, "ids")).id;

  await setDoc(doc(db, `categories/${newId}`), {
    ...data,
    id: newId,
    imageBase64,
    timestampCreate: Timestamp.now(),
    timestampUpdate: Timestamp.now(),
  });
};

export const updateCategory = async ({ data, imageBase64 }) => {
  if (!data?.id) throw new Error("ID is required");
  if (!data?.name) throw new Error("Name is required");
  if (!data?.slug) throw new Error("Slug is required");

  const updateData = {
    ...data,
    timestampUpdate: Timestamp.now(),
  };

  if (imageBase64 !== null) {
    updateData.imageBase64 = imageBase64;
  }

  await updateDoc(doc(db, `categories/${data.id}`), updateData);
};

export const deleteCategory = async ({ id }) => {
  if (!id) throw new Error("ID is required");
  await deleteDoc(doc(db, `categories/${id}`));
};
