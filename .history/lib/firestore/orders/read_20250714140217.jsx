"use client";

import { db } from "@/lib/firestore/firebase";
import {
  collection,
  collectionGroup,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter
} from "firebase/firestore";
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
        limit(pageLimit ?? 10),
        orderBy("timestampCreate", "desc")
      );

      if (lastSnapDoc) {
        q = query(q, startAfter(lastSnapDoc));
      }

      console.log("📦 Query built with limit:", pageLimit, "and lastSnapDoc:", lastSnapDoc);
      console.log("📑 Final Query:", q);

      const unsub = onSnapshot(
        q,
        (snapshot) => {
          console.log("✅ Snapshot size:", snapshot.size);
          if (snapshot.empty) {
            console.log("⚠️ No orders found.");
          } else {
            console.log(
              "📃 Orders fetched:",
              snapshot.docs.map((d) => d.data())
            );
          }

          next(null, {
            list:
              snapshot.docs.length === 0
                ? null
                : snapshot.docs.map((snap) => snap.data()),
            lastSnapDoc:
              snapshot.docs.length === 0
                ? null
                : snapshot.docs[snapshot.docs.length - 1],
          });
        },
        (err) => {
          console.error("🔥 Error fetching orders:", err);
          next(err, null);
        }
      );

      return () => {
        console.log("🛑 Unsubscribing orders listener");
        unsub();
      };
    }
  );

  return {
    data: data?.list,
    lastSnapDoc: data?.lastSnapDoc,
    error: error?.message,
    isLoading: data === undefined,
  };
}
