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
          <div key={collection.id} className="px-3">
            <div className="flex flex-col items-center bg-[#f8f8f8] rounded-xl shadow-lg p-4 md:p-5 h-full w-full transition transform hover:scale-[1.04] duration-300 ease-in-out overflow-hidden">

              {/* Image */}
              <div className="flex items-center justify-center h-[130px] w-full overflow-hidden">
                <img
                  className="h-[4rem] md:h-[9rem] w-auto object-contain rounded-lg"
                  src={collection?.imageBase64}
                  alt={collection.title}
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col flex-grow justify-center text-center mt-2 w-full">
                <h1 className="text-[15px] md:text-[17px] font-bold text-gray-800 truncate">
                  {collection.title}
                </h1>
                <p className="text-gray-500 text-[12px] md:text-[13px] truncate">
                  {collection.subTitle || "No description available"}
                </p>
              </div>

              {/* Button */}
              <div className="flex items-center justify-center mt-2">
                <button className="bg-black text-white text-[12px] md:text-[13px] px-3 py-1.5 rounded-md hover:bg-gray-800 transition">
                  Shop Now
                </button>
              </div>

            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
