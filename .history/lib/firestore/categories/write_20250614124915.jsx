import { db } from "@/lib/firestore/firebase";
import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
} from "firebase/firestore";

export const createNewProduct = async ({ data, featureImage, imageList }) => {
  if (!data?.title) {
    throw new Error("Title is required");
  }
  if (!featureImage) {
    throw new Error("Feature Image is required");
  }

  const newId = doc(collection(db, `ids`)).id;

  await setDoc(doc(db, `products/${newId}`), {
    ...data,
    featureImage: featureImage,   // base64 string
    imageList: imageList,         // array of base64 strings
    id: newId,
    timestampCreate: Timestamp.now(),
  });
};

export const updateProduct = async ({ data, featureImage, imageList }) => {
  if (!data?.title) {
    throw new Error("Title is required");
  }
  if (!data?.id) {
    throw new Error("ID is required");
  }

  let featureImageValue = data?.featureImage ?? "";

  if (featureImage) {
    featureImageValue = featureImage;  // base64 string
  }

  let imageListValue = imageList?.length === 0 ? data?.imageList : imageList;

  await setDoc(doc(db, `products/${data?.id}`), {
    ...data,
    featureImage: featureImageValue,
    imageList: imageListValue,
    timestampUpdate: Timestamp.now(),
  });
};

export const deleteProduct = async ({ id }) => {
  if (!id) {
    throw new Error("ID is required");
  }
  await deleteDoc(doc(db, `products/${id}`));
};
