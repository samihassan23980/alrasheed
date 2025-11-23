"use client";

import Slider from "react-slick";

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
        breakpoint: 768, // tablet
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480, // mobile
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
            <div className="flex flex-col md:flex-row gap-4 bg-gradient-to-tr from-[#e5e5e5] to-[#f9f9f9] rounded-xl p-5 md:p-8 h-full w-full">

              {/* Text content */}
              <div className="flex w-full flex-col justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <h1 className="text-lg md:text-2xl font-semibold">
                    {collection.title}
                  </h1>
                  <p className="text-gray-600 text-sm md:text-base">
                    {collection.subTitle || "No description available"}
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <button className="bg-black text-white text-xs md:text-sm px-4 py-2 rounded-lg">
                    SHOP NOW
                  </button>
                </div>
              </div>

              {/* Image */}
              <div className="w-full md:w-[14rem] flex items-center justify-center">
                <img
                  className="w-full h-[180px] md:h-[160px] object-cover rounded-lg"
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
