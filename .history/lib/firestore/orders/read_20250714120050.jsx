"use client";

import { db } from "@/lib/firestore/firebase";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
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

