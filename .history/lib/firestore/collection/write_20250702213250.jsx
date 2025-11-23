import { db } from "@/lib/firestore/firebase";
import {n
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

// File to base64 conversion helper
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
  });

export const createNewCollection = async ({ data, image }) => {
  if (!image) throw new Error("Image is Required");
  if (!data?.title) throw new Error("Title is required");
  if (!data?.products || data?.products?.length === 0) throw new Error("Products are required");


  const newId = doc(collection(db, `ids`)).id;
  const base64Image = await fileToBase64(image);

  await setDoc(doc(db, `collections/${newId}`), {
    ...data,
    id: newId,
    imageURL: base64Image,
    timestampCreate: Timestamp.now(),
  });
};

export const updateCollection = async ({ data, image }) => {
  if (!data?.title) throw new Error("Title is required");
  if (!data?.products || data?.products?.length === 0) throw new Error("Products are required");
  if (!data?.id) throw new Error("ID is required");

  const id = data?.id;
  let imageURL = data?.imageURL;

  if (image) {
    imageURL = await fileToBase64(image);
  }

  await updateDoc(doc(db, `collections/${id}`), {
    ...data,
    imageURL: imageURL,
    timestampUpdate: Timestamp.now(),
  });
};

export const deleteCollection = async ({ id }) => {
  if (!id) throw new Error("ID is required");
  await deleteDoc(doc(db, `collections/${id}`));
};
