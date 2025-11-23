"use client";

import { useAuth } from "@/contexts/AuthContext";
import { addReview } from "@/lib/firestore/reviews/write";
import { useUser } from "@/lib/firestore/user/read";
import { Rating } from "@mui/material";
import { Button, Textarea } from "@nextui-org/react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AddReview({ productId }) {
  const [isLoading, setIsLoading] = useState(false);
  const [rating, setRating] = useState(4);
  const [message, setMessage] = useState("");
  const { user } = useAuth();
  const { data: userData } = useUser({ uid: user?.uid });
console.log("🧠 Full userData:", userData);


const handleSubmit = async () => {
  if (!user) {
    return toast.error("Please log in first");
  }

  if (!userData) {
    console.log("⛔ userData is not loaded yet");
    return toast.error("User profile not loaded yet. Please wait...");
  }

  if (!message.trim()) {
    return toast.error("Review message cannot be empty");
  }

  console.log("📤 Submitting review with:", {
    displayName: userData.displayName,
    photoURL: userData.photoURL,
  });

  setIsLoading(true);
  try {
    await addReview({
      displayName: userData.displayName || "Anonymous",
      message,
      photoURL: userData.photoURL || "",
      productId,
      rating,
      uid: user.uid,
    });
    setMessage("");
    toast.success("Review submitted successfully!");
  } catch (error) {
    toast.error(error?.message || "Something went wrong");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="w-full max-w-2xl mx-auto p-6 rounded-2xl border border-gray-200 shadow-sm bg-white space-y-5">
      <h2 className="text-xl font-bold text-gray-800">
        Share Your Thoughts
      </h2>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Your Rating
        </label>
        <Rating
          value={rating}
          onChange={(_, newValue) => setRating(newValue)}
          size="large"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 mb-1 block">
          Your Review
        </label>
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What did you like or dislike?"
          minRows={4}
          radius="lg"
          className="bg-gray-50 rounded-lg"
        />
      </div>

      <Button
        color="primary"
        onClick={handleSubmit}
        isLoading={isLoading}
        isDisabled={isLoading}
        className="w-full bg-black text-white rounded-lg font-semibold"
      >
        Submit Review
      </Button>
    </div>
  );
}
