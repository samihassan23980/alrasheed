"use client";

import { db } from "@/lib/firestore/firebase";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

import { collection, query, onSnapshot, orderBy, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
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
export function useAllOrders({ pageLimit, lastSnapDoc }) {
  const { data, error } = useSWRSubscription(
    ["orders", pageLimit, lastSnapDoc],
    ([path, pageLimit, lastSnapDoc], { next }) => {
      const ref = collection(db, path);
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
        (snapshot) =>
          next(null, {
            list:
              snapshot.docs.length === 0
                ? []
                : snapshot.docs.map((snap) => ({
                    id: snap.id,
                    ...snap.data(),
                  })),
            lastSnapDoc:
              snapshot.docs.length === 0
                ? null
                : snapshot.docs[snapshot.docs.length - 1],
          }),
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
