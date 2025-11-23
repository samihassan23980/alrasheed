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
  const [orderByField, setOrderByField] = useState("timestampCreate");

  // 🔍 STEP 1: Detect which field exists
  useEffect(() => {
    const detectField = async () => {
      if (!uid) return;
      console.log("🔍 Checking for timestamp field for UID:", uid);

      const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
      const snapshot = await getDocs(query(ref, limit(1)));

      if (snapshot.empty) {
        console.warn("❌ No documents found in Firestore!");
        return;
      }

      const data = snapshot.docs[0].data();
      console.log("🧾 Sample document data:", data);

      if (data.timestampCreate instanceof Object) {
        console.log("✅ Found timestampCreate field");
        setOrderByField("timestampCreate");
      } else if (data.createdAt instanceof Object) {
        console.log("✅ Found createdAt field");
        setOrderByField("createdAt");
      } else {
        console.error("❌ No valid timestamp field found");
        setError("No timestamp field found in orders.");
      }
    };

    detectField();
  }, [uid]);

  // 🔁 STEP 2: Fetch page (with logs)
  const fetchPage = (append = false) => {
    if (!uid || endReached || !orderByField) {
      console.log("⚠️ Skipping fetchPage. Conditions not met:", {
        uid,
        endReached,
        orderByField,
      });
      return;
    }

    console.log("📦 Fetching orders for:", uid);
    console.log("📤 Ordering by:", orderByField);

    setLoading(true);
    setError(null);

    const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
    let q = query(ref, orderBy(orderByField, "desc"), limit(pageLimit));

    if (lastDoc) {
      q = query(ref, orderBy(orderByField, "desc"), startAfter(lastDoc), limit(pageLimit));
      console.log("⏭ Paginating after last doc");
    }

    const unsub = onSnapshot(
      q,
      (snapshot) => {
        console.log("📡 Snapshot received:", snapshot.size);
        if (snapshot.empty) {
          console.log("📭 No more orders.");
          setEndReached(true);
        }

        const newOrders = snapshot.docs.map((doc) => {
          console.log("📦 Order:", doc.id, doc.data());
          return {
            id: doc.id,
            ...doc.data(),
          };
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
        console.error("🔥 Firestore Error:", err.message);
        setError(err.message);
        setLoading(false);
      }
    );

    return unsub;
  };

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
