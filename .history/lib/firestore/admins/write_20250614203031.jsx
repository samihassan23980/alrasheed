import { db } from "@/lib/firestore/firebase";
import {
  deleteDoc,
  doc,
  setDoc,
  Timestamp,
  updateDoc,
} from "firebase/firestore";

// Create New Admin
export const createNewAdmin = async ({ data, imageBase64 }) => {
  if (!imageBase64) throw new Error("Image is Required");
  if (!data?.name) throw new Error("Name is required");
  if (!data?.email) throw new Error("Email is required");

  const newId = data.email;

  await setDoc(doc(db, `admins/${newId}`), {
    ...data,
    id: newId,
    imageBase64, // directly storing base64 string in Firestore
    timestampCreate: Timestamp.now(),
  });
};

// Update Existing Admin
export const updateAdmin = async ({ data, imageBase64 }) => {
  if (!data?.name) throw new Error("Name is required");
  if (!data?.id) throw new Error("ID is required");
  if (!data?.email) throw new Error("Email is required");

  const id = data.id;

  if (id === data.email) {
    await updateDoc(doc(db, `admins/${id}`), {
      ...data,
      ...(imageBase64 && { imageBase64 }), // only update if new image provided
      timestampUpdate: Timestamp.now(),
    });
  } else {
    // if email changed → delete old doc and create new
    const newId = data.email;
    await deleteDoc(doc(db, `admins/${id}`));

    await setDoc(doc(db, `admins/${newId}`), {
      ...data,
      id: newId,
      imageBase64: imageBase64 || data.imageBase64, // use new image or keep old one
      timestampUpdate: Timestamp.now(),
    });
  }
};

// Delete Admin
export const deleteAdmin = async ({ id }) => {
  if (!id) throw new Error("ID is required");
  await deleteDoc(doc(db, `admins/${id}`));
};
