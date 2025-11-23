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


import {
  collection,
  query,
  orderBy,
  startAfter,
  limit,
  onSnapshot,
  getDocs,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "@/lib/firestore/firebase";

export function useAllOrders({ uid, pageLimit = 10 }) {
  const [orders, setOrders] = useState([]);
  const [lastDoc, setLastDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [endReached, setEndReached] = useState(false);
  const [error, setError] = useState(null);
  const [orderByField, setOrderByField] = useState(null);

  // Detect the correct timestamp field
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

  const fetchPage = (append = false) => {
    if (!uid || endReached || !orderByField) return;

    setLoading(true);
    setError(null);

    const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
    let q = query(ref, orderBy(orderByField, "desc"), limit(pageLimit));

    if (lastDoc) {
      q = query(ref, orderBy(orderByField, "desc"), startAfter(lastDoc), limit(pageLimit));
    }

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        if (snapshot.empty) {
          setEndReached(true);
        }

        const newOrders = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        if (append) {
          setOrders((prev) => [...prev, ...newOrders]);
        } else {
          setOrders(newOrders);
        }

        if (snapshot.docs.length > 0) {
          setLastDoc(snapshot.docs[snapshot.docs.length - 1]);
        }

        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return unsub;
  };

  // Initial load
  useEffect(() => {
    const unsub = fetchPage(false);
    return () => unsub && unsub();
  }, [uid, orderByField]);

  const loadMore = () => fetchPage(true);

  return {
    orders,
    isLoading: loading,
    error,
    loadMore,
    endReached,
  };
}
