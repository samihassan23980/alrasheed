"use client";

import { db } from "@/lib/firestore/firebase";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useOrders({ uid }) {
  const { data, error } = useSWRSubscription(
    ["orders-user", uid],
    ([, uid], { next }) => {
      if (!uid) return;

      const ref = collection(db, "orders");
      const q = query(
        ref,
        where("uid", "==", uid),
        orderBy("timestampCreate", "desc")
      );

      const unsub = onSnapshot(
        q,
        (snapshot) =>
          next(null, snapshot.docs.map((snap) => ({
            id: snap.id,
            ...snap.data(),
          }))),
        (err) => next(err, null)
      );
      return () => unsub();
    }
  );

  return {
    data,
    error: error?.message,
    isLoading: data === undefined,
  };
}
import { db } from "@/lib/firestore/firebase";
import { collectionGroup, limit, onSnapshot, orderBy, query, startAfter } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useAllOrders({ pageLimit, lastSnapDoc }) {
  const { data, error } = useSWRSubscription(
    ["all-orders", pageLimit, lastSnapDoc],
    ([, pageLimit, lastSnapDoc], { next }) => {
      const ref = collectionGroup(db, "checkout_sessions_cod");
      let q = query(
        ref,
        orderBy("timestampCreate", "desc"),
        limit(pageLimit ?? 10)
      );

      if (lastSnapDoc) {
        q = query(q, startAfter(lastSnapDoc), orderBy("timestampCreate", "desc"), limit(pageLimit ?? 10));
      }

      const unsub = onSnapshot(
        q,
        (snapshot) => {
          console.log("🔥 Total fetched admin orders:", snapshot.size);
          next(null, {
            list: snapshot.docs.map((snap) => ({
              id: snap.id,
              ...snap.data(),
            })),
            lastSnapDoc:
              snapshot.docs.length === 0
                ? null
                : snapshot.docs[snapshot.docs.length - 1],
          });
        },
        (err) => next(err, null)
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
