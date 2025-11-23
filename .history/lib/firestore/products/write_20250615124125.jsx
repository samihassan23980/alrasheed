import { db } from "@/lib/firestore/firebase";
import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
} from "firebase/firestore";

// Convert file to Base64
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const createNewProduct = async ({ data, featureImage, imageList }) => {
  if (!data?.title) {
    throw new Error("Title is required");
  }
  if (!featureImage) {
    throw new Error("Feature Image is required");
  }

  // Convert feature image to base64
  const featureImageBase64 = await fileToBase64(featureImage);

  // Convert image list to base64
  const imageBase64List = [];
  for (let i = 0; i < imageList?.length; i++) {
    const image = imageList[i];
    const base64 = await fileToBase64(image);
    imageBase64List.push(base64);
  }

  const newId = doc(collection(db, `ids`)).id;

  await setDoc(doc(db, `products/${newId}`), {
    ...data,
    featureImageBase64: featureImageBase64,
    imageBase64List: imageBase64List,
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

  let featureImageBase64 = data?.featureImageBase64 ?? "";

  // If new feature image provided, convert to base64
  if (featureImage) {
    featureImageBase64 = await fileToBase64(featureImage);
  }

  // If new image list provided, convert all to base64
  let imageBase64List =
    imageList?.length === 0 ? data?.imageBase64List : [];

  for (let i = 0; i < imageList?.length; i++) {
    const image = imageList[i];
    const base64 = await fileToBase64(image);
    imageBase64List.push(base64);
  }

  await setDoc(doc(db, `products/${data?.id}`), {
    ...data,
    featureImageBase64: featureImageBase64,
    imageBase64List: imageBase64List,
    timestampUpdate: Timestamp.now(),
  });
};

export const deleteProduct = async ({ id }) => {
  if (!id) {
    throw new Error("ID is required");
  }
  await deleteDoc(doc(db, `products/${id}`));
};
