"use client";

import { db } from "@/lib/firestore/firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
} from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

// Get all admins
export function useAdmins() {
  const { data, error } = useSWRSubscription(["admins"], ([path], { next }) => {
    const ref = collection(db, path);
    const unsub = onSnapshot(
      ref,
      (snapshot) =>
        next(
          null,
          snapshot.docs.length === 0
            ? null
            : snapshot.docs.map((snap) => snap.data())
        ),
      (err) => next(err, null)
    );
    return () => unsub();
  });

  return { data, error: error?.message, isLoading: data === undefined };
}

// Get single admin by email
export function useAdmin({ email }) {
  const { data, error } = useSWRSubscription(
    ["admins", email],
    ([path, email], { next }) => {
      if (!email) {
        next(null, null);
        return () => {};
      }

      const q = query(
        collection(db, path),
        where("email", "==", email.trim().toLowerCase())
      );
      const unsub = onSnapshot(
        q,
        (snapshot) =>
          next(null, snapshot.empty ? null : snapshot.docs[0].data()),
        (err) => next(err, null)
      );
      return () => unsub();
    }
  );

  return { data, error: error?.message, isLoading: data === undefined };
}
