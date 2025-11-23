import { db } from "@/lib/firestore/firebase";
import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

export const createNewCategory = async ({ data, image }) => {
  if (!image) throw new Error("Image is Required");
  if (!data?.name) throw new Error("Name is required");
  if (!data?.slug) throw new Error("Slug is required");

  const newId = doc(collection(db, `ids`)).id;

  await setDoc(doc(db, `categories/${newId}`), {
    ...data,
    id: newId,
    imageURL: image,
    timestampCreate: Timestamp.now(),
  });
};

export const updateCategory = async ({ data, image }) => {
  if (!data?.name) throw new Error("Name is required");
  if (!data?.slug) throw new Error("Slug is required");
  if (!data?.id) throw new Error("ID is required");

  const id = data?.id;
  let imageURL = data?.imageURL;

  if (image) {
    imageURL = image;
  }

  await updateDoc(doc(db, `categories/${id}`), {
    ...data,
    imageURL: imageURL,
    timestampUpdate: Timestamp.now(),
  });
};
