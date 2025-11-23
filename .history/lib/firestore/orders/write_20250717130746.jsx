import { db } from "@/lib/firestore/firebase";
import { doc, Timestamp, updateDoc } from "firebase/firestore";

export const updateOrderStatus = async ({ uid, status }) => {
  await updateDoc(doc(db, `users/${uid}/checkout_sessions_cod`), {
    status: status,
    timestampStatusUpdate: Timestamp.now(),
  });
};a