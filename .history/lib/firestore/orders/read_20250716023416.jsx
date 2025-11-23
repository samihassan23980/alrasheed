"use client";

import { db } from "@/lib/firestore/firebase";
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter,
  where,
} from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useOrder({ id }) {
  const { data, error } = useSWRSubscription(
    ["orders", id],
    ([path, id], { next }) => {
      const ref = doc(db, `orders/${id}`);
      const unsub = onSnapshot(
        ref,
        (snapshot) => next(null, snapshot.data()),
        (err) => next(err, null)
      );
      return () => unsub();
    }
  );

  if (error) {
    console.log(error?.message);
  }

  return { data, error: error?.message, isLoading: data === undefined };
}

export function useOrders({ uid }) {
  const { data, error } = useSWRSubscription(
    ["orders", uid],
    ([, uid], { next }) => {
      if (!uid) return () => {};

      // ✅ Correct collection path for this user's orders
      const ref = query(
        collection(db, `users/${uid}/checkout_sessions_cod`),
        orderBy("createdAt", "desc") // confirm karo ke ye field hai
      );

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
    }
  );

  if (error) {
    console.log(error?.message);
  }

  return { data, error: error?.message, isLoading: data === undefined };
}
import {
  collection,
  query,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
} from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "@/lib/firestore/firebase";

export function useAllOrders({ uid, pageLimit, lastSnapDoc }) {
  // Pehle check karlo ke uid hai ya nahi
  if (!uid) {
    console.warn("⚠️ useAllOrders: UID is missing.");
    return {
      data: null,
      lastSnapDoc: null,
      error: null,
      isLoading: true,
    };
  }

  const { data, error } = useSWRSubscription(
    ["orders", uid, pageLimit, lastSnapDoc],
    ([, uid, pageLimit, lastSnapDoc], { next }) => {
      console.log("👤 UID:", uid);
      const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
      console.log("📦 Collection Path:", `users/${uid}/checkout_sessions_cod`);

      let q = query(
        ref,
        orderBy("timestampCreate", "desc"),
        limit(pageLimit ?? 10)
      );

      if (lastSnapDoc) {
        q = query(q, startAfter(lastSnapDoc));
      }

      const unsub = onSnapshot(
        q,
        (snapshot) => {
          console.log("📊 Snapshot size:", snapshot.size);
          snapshot.docs.forEach((doc) =>
            console.log("🔥 Doc data:", doc.data())
          );

          next(null, {
            list:
              snapshot.docs.length === 0
                ? null
                : snapshot.docs.map((snap) => ({
                    id: snap.id,
                    ...snap.data(),
                  })),
            lastSnapDoc:
              snapshot.docs.length === 0
                ? null
                : snapshot.docs[snapshot.docs.length - 1],
          });
        },
        (err) => {
          console.error("❌ Firestore Error:", err);
          next(err, null);
        }
      );

      return () => unsub();
    }
  );

  return {
    data: data?.list,
    lastSnapDoc: data?.lastSnapDoc,
    error: error?.message,
    isLoading: data === undefined,
  };
}
