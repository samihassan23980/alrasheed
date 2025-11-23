"use client";

import Slider from "react-slick";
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
        breakpoint: 768,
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
    <div className="overflow-hidden p-5 md:p-10">
      <Slider {...settings}>
        {(collections.length <= 2
          ? [...collections, ...collections, ...collections]
          : collections
        ).map((collection) => (
          <div key={collection.id} className="px-3 h-full">
            <div className="flex flex-col bg-gradient-to-tr from-[#f3f4f6] to-[#ffffff] rounded-2xl shadow-lg p-3 md:p-5 h-[200px] w-full transition transform hover:scale-105 duration-300 ease-in-out overflow-hidden">

              {/* Image */}
              <div className="flex items-center justify-center h-[110px]">
                <img
                  className="h-full w-auto object-contain rounded-xl shadow-sm"
                  src={collection?.imageBase64}
                  alt={collection.title}
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col flex-grow justify-between mt-2">
                <h1 className="text-[15px] md:text-lg font-bold text-center text-gray-800 truncate">
                  {collection.title}
                </h1>
                <p className="text-gray-600 text-[12px] md:text-sm text-center truncate">
                  {collection.subTitle || "No description available"}
                </p>
                <div className="flex items-center justify-center mt-1">
                  <button className="bg-black text-white text-[11px] md:text-[13px] px-3 py-1.5 rounded-lg hover:bg-gray-800 transition">
                    SHOP NOW
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
