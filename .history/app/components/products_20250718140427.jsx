"use client";

import { Suspense, useState } from "react";
import AuthContextProvider from "@/contexts/AuthContext";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";
import { getProductReviewCounts } from "@/lib/firestore/products/count/read";
import MyRating from "./MyRating";

export default function ProductsGridView({ products }) {
  const [showAll, setShowAll] = useState(false);

  // Agar showAll false hai to sirf pehle 4 products
  const visibleProducts = showAll ? products : products.slice(0, 4);

  return (
    <section className="w-full flex justify-center">
      <div className="flex flex-col gap-5 w-full max-w-[1300px] p-4 md:p-10">
        <h1 className="text-center font-semibold text-lg">Products</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {visibleProducts?.map((item) => {
            return <ProductCard product={item} key={item?.id} />;
          })}
        </div>

        {/* See More Button */}
        {!showAll && products.length > 4 && (
          <div className="flex justify-center mt-1.5">
            <button
              onClick={() => setShowAll(true)}
              className="bg-transparent border text-gray-500 px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              See More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductCard({ product }) {
  return (
    <div className="flex flex-col shadow rounded-xl bg-white overflow-hidden transition transform hover:scale-[1.03] duration-300 ease-in-out">
      <div className="w-full h-[250px] flex items-center justify-center bg-[#f8f8f8] overflow-hidden">
        <img
          src={product?.featureImageBase64}
          className="h-full w-auto object-contain rounded-lg mt-1.5"
          alt={product?.title}
        />
      </div>


      <div className="flex flex-col gap-1 p-3">
        <Link href={`/products/${product?.id}`}>
          <h1 className="font-semibold text-[14px] text-gray-800 line-clamp-1 text-center">
            {product?.title}
          </h1>
        </Link>

        <h2 className="text-green-500 text-[13px] font-semibold text-center">
          Rs {product?.salePrice}{" "}
          <span className="line-through text-xs text-gray-600">
            Rs {product?.price}
          </span>
        </h2>
                  <p className="text-xs text-gray-500 line-clamp-2">
            {product?.shortDescription}
          </p>
          <Suspense>
            <RatingReview product={product} />
          </Suspense>
        <div className="flex justify-center gap-3 items-center w-full">
          <Link
            href={`/checkout?type=buynow&productId=${product?.id}`}
            className="mt-2"
          >
            <button className="bg-black text-white flex items-center justify-center text-[11px] px-3 py-1.5 rounded-md hover:bg-gray-800 transition w-[200px]">
              Buy Now
            </button>
          </Link>
          <AuthContextProvider>
            <AddToCartButton productId={product?.id} />
          </AuthContextProvider>
        </div>
      </div>
    </div>
  );
}

async function RatingReview({ product }) {
  const counts = await getProductReviewCounts({ productId: product?.id });
  return (
    <div className="flex gap-3 items-center">
      <MyRating value={counts?.averageRating ?? 0} />
      <h1 className="text-xs text-gray-400">
        <span>{counts?.averageRating?.toFixed(1)}</span> ({counts?.totalReviews}
        )
      </h1>
    </div>
  );
}