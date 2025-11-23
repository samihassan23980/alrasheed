"use client";

import { useState } from "react";
// import MyRating from "@/app/components/MyRating";
// import { getProductReviewCounts } from "@/lib/firestore/products/count/read";
import { getCategory } from "@/lib/firestore/categories/read_server";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function Details({ product }) {
  const [selectedSize, setSelectedSize] = useState("");
  const sizeOptions = ["S", "M", "L", "XL"];

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="flex gap-3">
        <Category categoryId={product?.categoryId} />
      </div>
      <h1 className="font-semibold text-xl md:text-4xl">{product?.title}</h1>
      <h2 className="text-gray-600 text-sm line-clamp-3 md:line-clamp-4">
        {product?.shortDescription}
      </h2>
      <h3 className="text-green-500 font-bold text-lg">
        Rs {product?.salePrice}{" "}
        <span className="line-through text-gray-700 text-sm">
          Rs {product?.price}
        </span>
      </h3>

      {/* Size Selection */}
      <div className="flex items-center gap-3">
        <h4 className="text-sm font-semibold">Size:</h4>
        <div className="flex gap-2">
          {sizeOptions.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`border rounded px-3 py-1 text-sm ${
                selectedSize === size
                  ? "bg-black text-white"
                  : "text-gray-700 bg-white"
              }`}
            >
              {size}
            </button>
            ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Link href={`/checkout?type=buynow&productId=${product?.id}`}>
          <button className="bg-black text-white rounded-lg px-4 py-1.5">
            Buy Now
          </button>
        </Link>
        <button className="bg-black text-white rounded-lg px-4 py-1.5">
          Add To Cart
        </button>
      </div>

      {/* {product?.stock <= (product?.orders ?? 0) && (
        <div className="flex">
          <h3 className="text-red-500 py-1 rounded-lg text-sm font-semibold">
            Out Of Stock
          </h3>
        </div>
      )} */}

      <div className="flex flex-col gap-2 py-2">
        <div
          className="text-gray-600"
          dangerouslySetInnerHTML={{ __html: product?.description ?? "" }}
        ></div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategory } from "@/lib/firestore/categories/read_client"; // client-safe version banana padega

export default function Category({ categoryId }) {
  const [category, setCategory] = useState(null);

  useEffect(() => {
    async function fetchCategory() {
      const data = await getCategory({ id: categoryId });
      setCategory(data);
    }
    if (categoryId) fetchCategory();
  }, [categoryId]);

  if (!category) return null;

  return (
    <Link href={`/categories/${categoryId}`}>
      <div className="flex items-center gap-1 border px-3 py-1 rounded-full">
        <img className="h-4" src={category?.imageBase64} alt="" />
        <h4 className="text-xs font-semibold">{category?.name}</h4>
      </div>
    </Link>
  );
}

// async function RatingReview({ product }) {
//   const counts = await getProductReviewCounts({ productId: product?.id });
//   return (
//     <div className="flex gap-3 items-center">
//       <MyRating value={counts?.averageRating ?? 0} />
//       <h1 className="text-sm text-gray-400">
//         <span>{counts?.averageRating?.toFixed(1)}</span> ({counts?.totalReviews}
//         )
//       </h1>
//     </div>
//   );
// }
