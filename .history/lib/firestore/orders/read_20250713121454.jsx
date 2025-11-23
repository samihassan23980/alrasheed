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

export function useOrders({ uid }) {
  const shouldFetch = !!uid;

  const { data, error } = useSWRSubscription(
    shouldFetch ? ["orders", uid] : null, // ⬅️ stop subscription if no uid
    shouldFetch
      ? ([path, uid], { next }) => {
          const ref = query(
            collection(db, path),
            where("uid", "==", uid),
            orderBy("timestampCreate", "desc")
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
      : null
  );

  if (error) {
    console.log(error?.message);
  }

  return { data, error: error?.message, isLoading: shouldFetch && data === undefined };
}
