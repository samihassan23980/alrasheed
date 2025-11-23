import { db } from "@/lib/firestore/firebase";
import {
  collection,
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

// Utility: Convert File to Base64
export const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    if (!(file instanceof Blob)) {
      return reject(new Error("Provided input is not a Blob/File"));
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

// ✅ Create Category — save Base64 directly in Firestore
export const createNewCategory = async ({ data, image }) => {
  if (!image) throw new Error("Image is required");
  if (!data?.name) throw new Error("Name is required");
  if (!data?.slug) throw new Error("Slug is required");

  const newId = doc(collection(db, `ids`)).id;
  const imageBase64 = await fileToBase64(image);

  await setDoc(doc(db, `categories/${newId}`), {
    ...data,
    id: newId,
    imageBase64, // 📌 store base64 image string
    timestampCreate: Timestamp.now(),
  });
};

// ✅ Update Category — optionally replace image
export const updateCategory = async ({ data, image }) => {
  if (!data?.name) throw new Error("Name is required");
  if (!data?.slug) throw new Error("Slug is required");
  if (!data?.id) throw new Error("ID is required");

  const id = data.id;

  let imageBase64 = data.imageBase64;

  if (image) {
    imageBase64 = await fileToBase64(image);
  }

  await updateDoc(doc(db, `categories/${id}`), {
    ...data,
    imageBase64,
    timestampUpdate: Timestamp.now(),
  });
};

// ✅ Delete Category
export const deleteCategory = async ({ id }) => {
  if (!id) throw new Error("ID is required");
  await deleteDoc(doc(db, `categories/${id}`));
};
