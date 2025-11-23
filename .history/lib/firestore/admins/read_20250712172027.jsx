"use client";

import { db } from "@/lib/firestore/firebase";
import { collection, doc, getDoc, onSnapshot } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

// Realtime All Admins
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

// Realtime Single Admin By Email
export function useAdmin({ email }) {
  const { data, error } = useSWRSubscription(
    ["admins", email],
    ([path, email], { next }) => {
      const ref = doc(db, `admins/${email}`);
      const unsub = onSnapshot(
        ref,
        (snapshot) => next(null, snapshot.exists() ? snapshot.data() : null),
        (err) => next(err, null)
      );
      return () => unsub();
    }
  );

  return { data, error: error?.message, isLoading: data === undefined };
}






import { db } from "@/lib/firestore/firebase";
import { getDoc, doc } from "firebase/firestore";

export const getAdminByEmail = async (email) => {
  const safeEmail = email.toLowerCase().trim();
  const ref = doc(db, `admins/${safeEmail}`);
  const snap = await getDoc(ref);

  console.log("🔥 Firestore Admin Doc Snap Exists:", snap.exists());

  if (!snap.exists()) return null;
  return snap.data();
};
