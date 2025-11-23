"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useReviews } from "@/lib/firestore/reviews/read";
import { deleteReview } from "@/lib/firestore/reviews/write";
import { useUser } from "@/lib/firestore/user/read";
import { Rating } from "@mui/material";
import { Avatar, Button, Spinner } from "@nextui-org/react";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Reviews({ productId }) {
  const { data: reviews, error, isLoading: loadingReviews } = useReviews({ productId });
  const [deleting, setDeleting] = useState(null); // null or uid of the one being deleted
  const { user } = useAuth();
  const { data: userData } = useUser({ uid: user?.uid });

  const handleDelete = async (uid) => {
    const confirmDelete = confirm("Are you sure you want to delete your review?");
    if (!confirmDelete) return;

    setDeleting(uid);
    try {
      if (!user) throw new Error("Please log in first.");
      await deleteReview({ uid, productId });
      toast.success("Review deleted successfully.");
    } catch (error) {
      toast.error(error?.message || "Failed to delete review.");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 rounded-2xl border border-gray-200 shadow-sm bg-white space-y-6">
      <h2 className="text-xl font-bold text-gray-800">Customer Reviews</h2>

      {loadingReviews && (
        <div className="flex justify-center">
          <Spinner color="default" size="lg" />
        </div>
      )}

      {error && (
        <p className="text-red-500 text-sm text-center">
          Failed to load reviews. Please try again later.
        </p>
      )}

      {!loadingReviews && reviews?.length === 0 && (
        <p className="text-gray-500 text-center">No reviews yet.</p>
      )}

      <div className="space-y-5">
       {} console.log("📦 All reviews data:", reviews);} // Add this before `.map()`

        {reviews?.map((item) => {
           console.log("🧾 Review item:", item) // ⬅️ Yeh line lagao yahan
         return(
          <div
            key={`${item.uid}_${item.productId}`}
            className="flex gap-4 p-4 border rounded-xl shadow-sm bg-gray-50"
          >
            <Avatar src={item.photoURL || ""} radius="full" size="md" />

            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-800">{item.displayName || "Anonymous"}</h3>
                  <Rating value={item.rating} readOnly size="small" />
                </div>

                {user?.uid === item.uid && (
                  <Button
                    isIconOnly
                    size="sm"
                    color="danger"
                    variant="flat"
                    onClick={() => handleDelete(item.uid)}
                    isDisabled={deleting === item.uid}
                    isLoading={deleting === item.uid}
                    title="Delete review"
                  >
                    <Trash2 size={16} />
                  </Button>
                )}
              </div>

              <p className="text-sm text-gray-700 mt-2 whitespace-pre-line">
                {item.message}
              </p>
            </div>
          </div>
        )})}
      </div>
    </div>
  );
}
