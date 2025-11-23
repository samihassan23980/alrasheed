"use client";

import { db } from "@/lib/firestore/firebase";
import { collection, collectionGroup, limit, onSnapshot, orderBy, query } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useOrders({ uid }) {
  const { data, error } = useSWRSubscription(
    ["orders-user", uid],
    ([, uid], { next }) => {
      if (!uid) return;

      const ref = collection(db, "orders");
      const q = query(
        ref,
        where("uid", "==", uid),
        orderBy("timestampCreate", "desc")
      );

      const unsub = onSnapshot(
        q,
        (snapshot) =>
          next(null, snapshot.docs.map((snap) => ({
            id: snap.id,
            ...snap.data(),
          }))),
        (err) => next(err, null)
      );
      return () => unsub();
    }
  );

  return {
    data,
    error: error?.message,
    isLoading: data === undefined,
  };
}

import { db } from "@/lib/firestore/firebase";
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter
} from "firebase/firestore";
import useSWRSubscription from "swr/subscription";

export function useAllOrders({ uid, pageLimit, lastSnapDoc }) {
  const { data, error } = useSWRSubscription(
    ["orders", uid, pageLimit, lastSnapDoc],
    ([, uid, pageLimit, lastSnapDoc], { next }) => {
      if (!uid) return;

      // collection ref at: /users/{uid}/checkout_sessions_cod
      const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
      let q = query(ref, orderBy("timestampCreate", "desc"), limit(pageLimit ?? 10));

      if (lastSnapDoc) {
        q = query(q, startAfter(lastSnapDoc));
      }

      const unsub = onSnapshot(
        q,
        (snapshot) =>
          next(null, {
            list: snapshot.docs.map((snap) => ({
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

export function useAllOrders({ uid, pageLimit, lastSnapDoc }) {
  const { data, error } = useSWRSubscription(
    ["orders", uid, pageLimit, lastSnapDoc],
    ([, uid, pageLimit, lastSnapDoc], { next }) => {
      if (!uid) return;

      // collection ref at: /users/{uid}/checkout_sessions_cod
      const ref = collection(db, `users/${uid}/checkout_sessions_cod`);
      let q = query(ref, orderBy("timestampCreate", "desc"), limit(pageLimit ?? 10));

      if (lastSnapDoc) {
        q = query(q, startAfter(lastSnapDoc));
      }

      const unsub = onSnapshot(
        q,
        (snapshot) =>
          next(null, {
            list: snapshot.docs.map((snap) => ({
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

