import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "@/lib/firestore/firebase";

export function useOrders({ uid }) {
  const { data, error } = useSWRSubscription(
    ["orders-user", uid],
    ([, uid], { next }) => {
      if (!uid) return () => {};

      const ref = collection(db, "orders");

      const q = query(
        ref,
        where("uid", "==", uid),
        orderBy("timestampCreate", "desc")
      );

      const unsub = onSnapshot(
        q,
        (snapshot) => {
          next(
            null,
            snapshot.docs.map((snap) => ({ id: snap.id, ...snap.data() }))
          );
        },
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
