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
            <div className="flex flex-col bg-gradient-to-tr from-[#e5e5e5] to-[#f9f9f9] rounded-xl p-4 h-[200px] w-full overflow-hidden">

              {/* Image */}
              <div className="flex items-center justify-center flex-shrink-0 h-[90px] md:h-[100px]">
                <img
                  className="h-full w-auto object-contain rounded-md"
                  src={collection?.imageBase64}
                  alt={collection.title}
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col flex-grow justify-between mt-2">
                <h1 className="text-sm md:text-lg font-semibold text-center line-clamp-1">
                  {collection.title}
                </h1>
                <p className="text-gray-600 text-xs md:text-sm text-center line-clamp-1">
                  {collection.subTitle || "No description available"}
                </p>
                <div className="flex items-center justify-center mt-1">
                  <button className="bg-black text-white text-xs md:text-sm px-3 py-1.5 rounded">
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
