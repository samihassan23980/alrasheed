"use client";

import { db } from "@/lib/firestore/firebase";
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  Query,
  query,
  startAfter,
  where,
} from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { getFeaturedProducts } from "./read_server";

// ✅ All Products with optional pagination
export function useProducts({ pageLimit = 10, lastSnapDoc } = {}) {
  const { data, error } = useSWRSubscription(
    ["products", pageLimit, lastSnapDoc?.id ?? null],
    ([path, pageLimit, lastSnapId], { next }) => {
      const ref = collection(db, path);
      const safeLimit = Number.isInteger(pageLimit) && pageLimit > 0 ? pageLimit : 10;

      let q = query(ref, limit(safeLimit));

      // ✅ Only apply startAfter if valid DocumentSnapshot
      if (lastSnapDoc && lastSnapDoc.exists && lastSnapDoc.exists()) {
        q = query(ref, startAfter(lastSnapDoc), limit(safeLimit));
      }

      const unsub = onSnapshot(
        q,
        (snapshot) =>
          next(null, {
            list:
              snapshot.empty
                ? null
                : snapshot.docs.map((snap) => ({ id: snap.id, ...snap.data() })),
            lastSnapDoc: snapshot.empty ? null : snapshot.docs[snapshot.docs.length - 1],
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

// ✅ Single Product by ID
export function useProduct({ productId } = {}) {
  const { data, error } = useSWRSubscription(
    ["product", productId],
    ([_, productId], { next }) => {
      if (!productId) {
        next(null, null);
        return () => {};
      }

      const ref = doc(db, `products/${productId}`);

      const unsub = onSnapshot(
        ref,
        (snapshot) =>
          next(
            null,
            snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null
          ),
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

// ✅ Multiple products by IDs list
export function useProductsByIds({ idsList = [] } = {}) {
  const { data, error } = useSWRSubscription(
    ["products-by-ids", idsList.join(",")],
    ([_, idsString], { next }) => {
      if (!idsList || idsList.length === 0) {
        next(null, []);
        return () => {};
      }

      // 🔍 Firestore limit: `where("in")` accepts max 10 values
      if (idsList.length > 10) {
        console.warn("⚠️ Firestore 'in' query supports a max of 10 values.");
        next(null, []);
        return () => {};
      }

      const ref = collection(db, "products");
      const q = query(ref, where("id", "in", idsList));

      const unsub = onSnapshot(
        q,
        (snapshot) =>
          next(
            null,
            snapshot.empty
              ? []
              : snapshot.docs.map((snap) => ({ id: snap.id, ...snap.data() }))
          ),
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

export const getFeaturedProducts = async ()=> {
  const list = await getDoc(query(collection(`products`), where("isFeatured", "==", true))
)
return list.docs.map((snap)=> snap.data())
}