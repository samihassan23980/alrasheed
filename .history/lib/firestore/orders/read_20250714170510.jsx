import { doc, onSnapshot } from "firebase/firestore";
import useSWRSubscription from "swr/subscription";
import { db } from "@/lib/firestore/firebase";

export function useOrders({ uid, codId }) {
  const { data, error } = useSWRSubscription(
    ["order-user", uid, codId],
    ([, uid, codId], { next }) => {
      if (!uid || !codId) return () => {};

      const ref = doc(db, `users/${uid}/checkout_sessions_cod/${codId}`);

      const unsub = onSnapshot(
        ref,
        (snapshot) => {
          if (snapshot.exists()) {
            next(null, { id: snapshot.id, ...snapshot.data() });
          } else {
            next(null, null); // Document doesn't exist
          }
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
