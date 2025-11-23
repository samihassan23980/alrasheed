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

// 📌 Single Order Listener
export function useOrder({ id }) {
  const shouldFetch = !!id;

  const { data, error } = useSWRSubscription(
    shouldFetch ? ["orders", id] : null,
    shouldFetch
      ? ([path, id], { next }) => {
          const ref = doc(db, `${path}/${id}`);
          const unsub = onSnapshot(
            ref,
            (snapshot) => next(null, snapshot.data()),
            (err) => next(err, null)
          );
          return () => unsub();
        }
      : null
  );

  if (error) console.log(error?.message);

  return { data, error: error?.message, isLoading: shouldFetch && data === undefined };
}

// 📌 Current User Orders Listener
export function useOrders({ uid }) {
  const shouldFetch = !!uid;

  const { data, error } = useSWRSubscription(
    shouldFetch ? ["orders", uid] : null,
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
                  : snapshot.docs.map((snap) => ({ id: snap.id, ...snap.data() }))
              ),
            (err) => next(err, null)
          );
          return () => unsub();
        }
      : null
  );

  if (error) console.log(error?.message);

  return { data, error: error?.message, isLoading: shouldFetch && data === undefined };
}

// 📌 Paginated All Orders Listener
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
                ? null
                : snapshot.docs.map((snap) => ({ id: snap.id, ...snap.data() })),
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
