"use client";

import { useEffect, useState } from "react";
import { getProductReviewCounts } from "@/lib/firestore/products/count/read";
import MyRating from "./MyRating";

export default function RatingReview({ product }) {
  const [counts, setCounts] = useState({ averageRating: 0, totalReviews: 0 });

  useEffect(() => {
    async function fetchCounts() {
      const data = await getProductReviewCounts({ productId: product?.id });
      if (data) setCounts(data);
    }
    if (product?.id) fetchCounts();
  }, [product?.id]);

  return (
    <div className="flex justify-center gap-1 mt-1 items-center">
      <MyRating value={counts?.averageRating ?? 0} />
      <h1 className="text-xs text-gray-400">
        <span>{counts?.averageRating?.toFixed(1)}</span> ({counts?.totalReviews})
      </h1>
    </div>
  );
}
