"use client";

import { Button } from "@nextui-org/react";
import { Heart } from "lucide-react";
import Link from "next/link";
import Slider from "react-slick";

export default function Categories({ categories }) {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          initialSlide: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
    ],
  };

  if (categories.length === 0) return null;

  return (
    <div className="flex flex-col gap-8 justify-center overflow-hidden md:p-10 p-5">
      <div className="flex justify-center w-full">
        <h1 className="text-lg font-semibold">Shop By Category</h1>
      </div>
      <Slider {...settings}>
        {(categories.length <= 2
          ? [...categories, ...categories, ...categories]
          : categories
        ).map((category, idx) => {
          const isValid = category?.id && category?.name && category?.imageBase64;

          const content = (
            <div className="px-2" key={category?.id || idx}>
              <div className="flex flex-col gap-2 items-center justify-center">
                <div className="md:h-32 md:w-32 h-24 w-24 rounded-full shadow overflow-hidden bg-gray-100 flex items-center justify-center">
                  {isValid ? (
                    <img
                      src={category.imageBase64}
                      alt={category.name}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <span className="text-sm text-gray-500">Coming Soon</span>
                  )}
                </div>
                <h1 className="font-semibold text-sm text-center">
                  {isValid ? category.name : "Coming Soon"}
                </h1>
              </div>
            </div>
          );

          return isValid ? (
            <Link href={`/categories/${category.id}`} key={category.id}>
              {content}
            </Link>
          ) : (
            <div key={`blank-${idx}`}>{content}</div>
          );
        })}
      </Slider>
    </div>
  );
}
