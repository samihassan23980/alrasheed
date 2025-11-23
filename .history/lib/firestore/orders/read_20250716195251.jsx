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
import { useEffect, useState } from "react";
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
  onSnapshot,
  orderBy,
  query,
  startAfter,
  limit,
} from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import { db } from "@/lib/firestore/firebase";

export function useAllOrders({ uid, pageLimit = 10 }) {
  const [orders, setOrders] = useState([]);
  const [lastDoc, setLastDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [endReached, setEndReached] = useState(false);
  const [error, setError] = useState(null);

  const unsubRef = useRef(null); // ✅ prevent multiple listeners

  const fetchPage = (append = false) => {
    if (!uid || endReached) {
      console.log("⛔ No UID or end reached.");
      return;
    }

    setLoading(true);
    setError(null);

    const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
    let q = query(ref, orderBy("timestampCreate", "desc"), limit(pageLimit));

    if (lastDoc) {
      console.log("⏩ Paginating after:", lastDoc.id);
      q = query(q, startAfter(lastDoc));
    }

    console.log("🔥 Setting up Firestore listener...");

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        console.log("📡 Snapshot received:", snapshot.docs.length);

        if (snapshot.empty) {
          console.log("📭 No more orders.");
          setEndReached(true);
        }

        const newOrders = snapshot.docs.map((doc) => {
          const data = doc.data();
          console.log("🧾 Order:", doc.id, data);
          return { id: doc.id, ...data };
        });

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
        console.error("❌ Firestore error:", err.message);
        setError(err.message);
        setLoading(false);
      }
    );

    return unsub;
  };

  useEffect(() => {
    if (unsubRef.current) unsubRef.current(); // remove old listener
    unsubRef.current = fetchPage(false);

    return () => {
      if (unsubRef.current) unsubRef.current();
    };
  }, [uid]);

  const loadMore = () => fetchPage(true);

  return {
    orders,
    isLoading: loading,
    error,
    loadMore,
    endReached,
  };
}
