"use client";

import { Button } from "@nextui-org/react";
import Link from "next/link";
import Slider from "react-slick";
import { Heart } from "lucide-react";

// Import slick carousel CSS
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Collections({ collections }) {
    var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 2,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };


  if (!Array.isArray(collections) || collections.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400">
        No collection available.
      </div>
    );
  }

  if (collections.length === 0) {
    return <></>;
  }

  return (
    <div className="overflow-hidden -mt-2.5 p-5 md:p-10">
      <Slider {...settings}>
        {(collections?.length <= 2
          ? [...collections, ...collections, ...collections]
          : collections
        )?.map((collection) => (
          <div key={collection.id} className="px-5 h-full">
            <div className="flex flex-col-reverse md:flex-row gap-4 bg-gradient-to-tr rounded-xl from-[#e5e5e5] to-[#f9f9f9] p-5 h-[14rem] md:px-10 w-full">
              
              {/* Text content */}
              <div className="flex w-full flex-col justify-between gap-2">
                <div className="flex flex-col gap-3">
                  <h1 className="md:text-xl text-xl font-semibold">
                    {collection.title}
                  </h1>
                  <p className="text-gray-600 md:text-base text-sm max-w-xl">
                    {collection.subTitle || "No description available"}
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-auto">
                  <button className="bg-black text-white text-xs md:text-sm px-4 py-2 rounded-lg">
                    SHOP NOW
                  </button>
                </div>
              </div>

              {/* Image */}
              <div className="w-full flex items-center justify-center">
                <img
                  className="md:h-[9rem] h-[4rem] w-full object-cover rounded-lg"
                  src={collection?.imageBase64}
                  alt={collection.title}
                />
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
