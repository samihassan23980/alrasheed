"use client";

import { Button } from "@nextui-org/react";
import Link from "next/link";
import Slider from "react-slick";
import { Heart } from "lucide-react";

// Import slick carousel CSS
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Collections({ collections }) {
  const settings = {
    dots: true,
    infinite: collections.length > 1,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 2,
    arrows: true,
  };

  // Ensure featuredProducts is an array
  if (!Array.isArray(collections) || collections.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400">
        No collection available.
      </div>
    );
  }

  return (
    <div className="overflow-hidden -mt-2.5 p-10">
      <Slider {...settings}>
        {collections.map((product) => (
          <div key={product.id} className="px-5">
            <div className="flex flex-col-reverse md:flex-row gap-4 bg-gradient-to-tr bg-gradient-to-tr from-[#1f1f1f] to-[#3a3a3a]
 p-5 md:px-24 md:py-20 w-full">
              <div className="flex-1 flex flex-col mt-14 gap-6">
                <h2 className="text-gray-500">New Arrivals</h2>
                <div className="flex flex-col gap-3">
                  <h1 className="md:text-4xl text-xl font-semibold">
                    {product.title}
                  </h1>
                  <p className="text-gray-600 md:text-base text-sm max-w-xl">
                    {product.subtitle || "No description available"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="bg-black text-white text-xs md:text-sm px-4 py-2 rounded-lg">
                    SHOP NOW
                  </button>
                </div>
              </div>
              <div>
                <Link href={`/products/${product.id}`}>
                  <img
                    className="h-[12rem] md:h-[33rem] object-cover rounded-lg"
                    src={product?.ImageBase64}
                    alt={product.title}
                  />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
} 