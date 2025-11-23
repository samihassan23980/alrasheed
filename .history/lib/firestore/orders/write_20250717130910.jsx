import { db } from "@/lib/firestore/firebase";
import { doc, Timestamp, updateDoc } from "firebase/firestore";

export const updateOrderStatus = async ({ uid, orderId, status }) => {
  if (!uid || !orderId) {
    console.error("UID or Order ID is missing.");
    return;
  }

  const orderRef = doc(db, `users/${uid}/checkout_sessions_cod/${orderId}`);
  await updateDoc(orderRef, {
    status,
    timestampStatusUpdate: Timestamp.now(),
  });
};
