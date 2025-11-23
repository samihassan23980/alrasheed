"use client";

import { db } from "@/lib/firestore/firebase";
import { collection, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useOrders({ uid }) {
  const shouldFetch = !!uid;

  const { data, error } = useSWRSubscription(
    shouldFetch ? ["users", uid, "checkout_sessions_cod"] : null,
    shouldFetch
      ? ([usersPath, uid, sessionPath], { next }) => {
          const ref = query(
            collection(db, `${usersPath}/${uid}/${sessionPath}`),
            orderBy("createdAt", "desc")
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

import { collection, query, onSnapshot, orderBy, startAfter, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import useSWRSubscription from "swr/subscription";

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
