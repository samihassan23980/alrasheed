"use client";

import { db } from "@/lib/firestore/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useCategories() {
  let isFirstLoad = true;

  const { data, error } = useSWRSubscription(
    ["categories"],
    ([path], { next }) => {
      const ref = collection(db, path);
      const unsub = onSnapshot(
        ref,
        (snapshot) => {
          isFirstLoad = false;
          next(
            null,
            snapshot.docs.map((snap) => snap.data())
          );
        },
        (err) => {
          isFirstLoad = false;
          next(err, null);
        }
      );
      return () => unsub();
    }
  );

  const isLoading = data === undefined && !error;

  return { data, error: error?.message, isLoading };
}
