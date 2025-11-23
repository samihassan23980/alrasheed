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

export function useAdmin({ email }) {
  const { data, error } = useSWRSubscription(
    email ? ["admins", email] : null,
    email
      ? ([path, email], { next }) => {
          console.log("📢 Listening to admin:", email);  // check log
          const ref = doc(db, `admins/${email}`);
          const unsub = onSnapshot(
            ref,
            (snapshot) => {
              console.log("🔥 Admin Snapshot:", snapshot.exists(), snapshot.data());
              next(null, snapshot.exists() ? snapshot.data() : null);
            },
            (err) => {
              console.error("❌ Error listening to admin:", err);
              next(err, null);
            }
          );
          return () => unsub();
        }
      : null
  );

  return { data, error: error?.message, isLoading: email && data === undefined };
}



export const getAdminByEmail = async (email) => {
  const safeEmail = email.toLowerCase().trim();
  const ref = doc(db, `admins/${safeEmail}`);
  const snap = await getDoc(ref);

  console.log("🔥 Firestore Admin Doc Snap Exists:", snap.exists());

  if (!snap.exists()) return null;
  return snap.data();
};
