"use client";

import { db } from "@/lib/firestore/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useCategories() {
  const { data, error } = useSWRSubscription(
    ["categories"],
    ([path], { next }) => {
      const ref = collection(db, path);
      const unsub = onSnapshot(
        ref,
        (snapshot) =>
          next(
            null,
            snapshot.docs.length === 0
              ? []
              : snapshot.docs.map((snap) => {
                  const {
                    id,
                    name,
                    slug,
                    imageBase64,
                    timestampCreate,
                    timestampUpdate,
                  } = snap.data();
                  return {
                    id,
                    name,
                    slug,
                    imageBase64,
                    timestampCreate,
                    timestampUpdate,
                  };
                })
          ),
        (err) => next(err, null)
      );
      return () => unsub();
    }
  );

  return { data, error: error?.message, isLoading: data === undefined };
}
