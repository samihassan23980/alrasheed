"use client";

import { db } from "@/lib/firestore/firebase";
import {
  collection,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter,
  where,
} from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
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

export function useOrder({ id }) {
  const { data, error } = useSWRSubscription(
    ["orders", id],
    ([path, id], { next }) => {
      const ref = doc(db, `users/${uid}/checkout_session_cod`);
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



export function useAllOrders({ uid, pageLimit = 10, lastSnapDoc }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orderByField, setOrderByField] = useState(null);
  const [lastDoc, setLastDoc] = useState(null);

  // Detect correct field for ordering
  useEffect(() => {
    const detectField = async () => {
      if (!uid) return;
      const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
      const snapshot = await getDocs(query(ref, limit(1)));
      if (snapshot.empty) return;

      const data = snapshot.docs[0].data();
      if (data.timestampCreate instanceof Object) {
        setOrderByField("timestampCreate");
      } else if (data.createdAt instanceof Object) {
        setOrderByField("createdAt");
      } else {
        setError("No valid timestamp field found.");
      }
    };
    detectField();
  }, [uid]);

  // Fetch orders when uid, pageLimit, or lastSnapDoc changes
  useEffect(() => {
    if (!uid || !orderByField) return;

    const fetchOrders = async () => {
      setLoading(true);
      try {
        const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
        let q = query(ref, orderBy(orderByField, "desc"), limit(pageLimit));
        if (lastSnapDoc) {
          q = query(
            ref,
            orderBy(orderByField, "desc"),
            startAfter(lastSnapDoc),
            limit(pageLimit)
          );
        }

        const snapshot = await getDocs(q);
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setOrders(docs);
        setLastDoc(snapshot.docs[snapshot.docs.length - 1] ?? null);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [uid, pageLimit, orderByField, lastSnapDoc]);

  return {
    data: orders,
    isLoading: loading,
    error,
    lastSnapDoc: lastDoc,
  };
}
