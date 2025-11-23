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
  if (!data?.name) throw new Error("Name is required");
  if (!data?.email) throw new Error("Email is required");

  const newId = data.email.toLowerCase().trim();

  await setDoc(doc(db, `admins/${newId}`), {
    ...data,
    email: newId, // optional: stored in lowercase
    id: newId,
    imageBase64: imageBase64 || "",
    timestampCreate: Timestamp.now(),
  });
};

// Update Existing Admin
export const updateAdmin = async ({ data, imageBase64 }) => {
  if (!data?.name) throw new Error("Name is required");
  if (!data?.id) throw new Error("ID is required");
  if (!data?.email) throw new Error("Email is required");

  const id = data.id.toLowerCase().trim();
  const newId = data.email.toLowerCase().trim();

  if (id === newId) {
    await updateDoc(doc(db, `admins/${id}`), {
      ...data,
      email: newId,
      id: newId,
      ...(imageBase64 !== undefined && { imageBase64 }),
      timestampUpdate: Timestamp.now(),
    });
  } else {
    await deleteDoc(doc(db, `admins/${id}`));

    await setDoc(doc(db, `admins/${newId}`), {
      ...data,
      email: newId,
      id: newId,
      imageBase64: imageBase64 !== undefined ? imageBase64 : data.imageBase64,
      timestampUpdate: Timestamp.now(),
    });
  }
};

// Delete Admin
export const deleteAdmin = async ({ id }) => {
  if (!id) throw new Error("ID is required");
  const safeId = id.toLowerCase().trim();
  await deleteDoc(doc(db, `admins/${safeId}`));
};
