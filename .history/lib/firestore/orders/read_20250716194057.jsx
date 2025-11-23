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

"use client";

import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "@/lib/firestore/firebase"; // Make sure your firebase instance is exported from here

export function useSingleCheckoutSession() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoc = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const ref = doc(
          db,
          "users/x7Zc20oVyjaCSOzo7vb3lWMSOZo2/checkout_sessions_cod/cod_GZSQU7lTSeO2rTMWH0A8"
        );
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setData(snap.data());
        } else {
          setError("Document does not exist");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDoc();
  }, []);

  return { data, isLoading, error };
}
