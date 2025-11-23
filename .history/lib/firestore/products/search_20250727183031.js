"use client"

import { db } from "../firebase"; // adjust path
import {
  collection,
  getDocs,
  orderBy,
  query,
  startAt,
  endAt,
} from "firebase/firestore";

export async function searchProductsByName(name) {
  if (!name) return [];

  const productsRef = collection(db, "products");

  const q = query(
    productsRef,
    orderBy("title"), // <- this was 'name' before
    startAt(name),
    endAt(name + "\uf8ff")
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
