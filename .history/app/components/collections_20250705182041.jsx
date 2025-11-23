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
            <div className="flex flex-col gap-4 bg-gradient-to-tr from-[#e5e5e5] to-[#f9f9f9] rounded-xl p-5 md:p-8 h-[300px] w-[300px]">

              {/* Image */}
              <div className="w-full flex items-center justify-center">
                <img
                  className="w-full md:w-[200px] h-[180px] md:h-[200px] object-cover rounded-lg"
                  src={collection?.imageBase64}
                  alt={collection.title}
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col justify-between gap-3">
                <h1 className="text-lg md:text-2xl font-semibold text-center">
                  {collection.title}
                </h1>
                <p className="text-gray-600 text-sm md:text-base text-center">
                  {collection.subTitle || "No description available"}
                </p>
                <div className="flex items-center justify-center mt-2">
                  <button className="bg-black text-white text-xs md:text-sm px-4 py-2 rounded-lg">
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
