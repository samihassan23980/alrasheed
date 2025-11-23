"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";

export default function Collections({ collections }) {
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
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
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 600,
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

  return (
    <div className="overflow-hidden p-4 md:p-10">
      <Slider {...settings}>
        {(collections.length <= 2
          ? [...collections, ...collections, ...collections]
          : collections
        ).map((collection) => (
          <div key={collection.id} className="px-2 sm:px-3">
            <div className="flex flex-col rounded-xl shadow bg-white overflow-hidden transition transform hover:scale-[1.03] duration-300 ease-in-out">

              {/* Image Box */}
              <div className="w-full h-[250px] flex items-center justify-center bg-[#f8f8f8] overflow-hidden">
                <img
                  className="h-full w-auto object-contain mt-1.5 rounded-lg"
                  src={collection?.imageBase64}
                  alt={collection.title}
                />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-1 p-3">
                <h1 className="text-[14px] sm:text-[16px] font-bold text-gray-800 text-center truncate">
                  {collection.title}
                </h1>
                <p className="text-gray-500 text-[11px] sm:text-[13px] text-center truncate">
                  {collection.subTitle || "No description available"}
                </p>
                              <div className="flex justify-center">
                <Link href={`/collections/${collection?.id}`}>
                  <button className="mt-2 bg-black text-white text-[11px] sm:text-[13px] px-3 py-1.5 rounded-md hover:bg-gray-800 transition">
                    Shop Now
                  </button>
                </Link>
              </div>

              </div>

            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
