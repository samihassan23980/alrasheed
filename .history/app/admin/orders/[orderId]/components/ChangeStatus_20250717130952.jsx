"use client";

import { updateOrderStatus } from "@/lib/firestore/orders/write";
import { useAuth } from "@/contexts/AuthContext"; // get user.uid
import toast from "react-hot-toast";

export default function ChangeOrderStatus({ order }) {
  const { user } = useAuth(); // get uid from context

  const handleChangeStatus = async (status) => {
    try {
      if (!status) {
        toast.error("Please select a status");
        return;
      }

      if (!user?.uid || !order?.id) {
        toast.error("Missing UID or Order ID");
        return;
      }

      await toast.promise(
        updateOrderStatus({ uid: user.uid, orderId: order.id, status }),
        {
          loading: "Updating...",
          success: "Successfully Updated",
          error: (e) => e?.message || "Failed to update",
        }
      );
    } catch (error) {
      toast.error(error?.message || "Something went wrong");
    }
  };

  return (
    <select
      value={order?.status || ""}
      onChange={(e) => handleChangeStatus(e.target.value)}
      name="change-order-status"
      id="change-order-status"
      className="px-4 py-2 border rounded-lg bg-white"
    >
      <option value="">Update Status</option>
      <option value="pending">Pending</option>
      <option value="packed">Packed</option>
      <option value="picked up">Picked Up</option>
      <option value="in transit">In Transit</option>
      <option value="out for delivery">Out For Delivery</option>
      <option value="delivered">Delivered</option>
      <option value="cancelled">Cancelled</option>
    </select>
  );
}
