"use client";

import Link from "next/link";
import Slider from "react-slick";
import { useState, useRef } from "react";
import AuthContextProvider from "@/contexts/AuthContext";
import AddToCartButton from "./AddToCartButton";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function FeaturedProductSlider({ featuredProducts }) {
  const totalSlides =
    (Array.isArray(featuredProducts) ? featuredProducts.length : 0) + 2;

  const [current, setCurrent] = useState(0);

  // ⭐ MAIN: dynamic height controller
  const [slideHeight, setSlideHeight] = useState(null);
  const imageSlideRef = useRef(null);

  const settings = {
    dots: true,
    infinite: totalSlides > 1,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    cssEase: "linear",
    beforeChange: (_oldIdx, newIdx) => setCurrent(newIdx),
  };

  if (!Array.isArray(featuredProducts) || featuredProducts.length === 0) {
    return (
      <div className="text-center py-10 text-gray-400">
        No featured products available.
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <Slider {...settings}>

        {/* ===========================================
            SLIDE 1 — Promo Black
        ============================================ */}
        <div>
          <div
            className="relative flex items-center justify-center w-full rounded-lg bg-gradient-to-r from-[#111111] to-[#1a1a1a] text-white"
            style={{ height: slideHeight || "auto" }}
          >
            <div className="absolute inset-4 border border-[#2a2a2a] rounded-lg pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center gap-6 px-6">
              <h2 className="text-xs md:text-sm uppercase tracking-[0.35em] text-gray-400">
                Limited Time Offer
              </h2>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                Flat <span className="text-yellow-400">10% OFF</span>
              </h1>

              <div className="w-16 border-t border-gray-500" />

              <p className="text-gray-300 text-sm md:text-base max-w-lg leading-relaxed">
                Redefine your wardrobe with timeless pieces. Elegance meets simplicity.
              </p>

              <Link href="/">
                <button className="mt-2 px-10 py-3 border border-yellow-400 text-yellow-400 font-medium rounded-full text-sm md:text-base tracking-wide hover:bg-yellow-400 hover:text-black transition-colors duration-300">
                  SHOP NOW
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* ===========================================
            SLIDE 2 — Modern Gentleman
        ============================================ */}
        <div>
          <div
            className="relative flex items-center justify-center w-full rounded-lg bg-gradient-to-r from-[#fafafa] via-[#fdfdfd] to-[#fafafa] text-black overflow-hidden"
            style={{ height: slideHeight || "auto" }}
          >
            <img
              src="/Modern.png"
              alt="Modern Gentleman"
              className="absolute inset-0 h-full w-full object-contain opacity-25"
              style={{ objectPosition: "bottom center" }}
            />

            <div className="relative z-10 flex flex-col items-center md:items-start justify-center gap-6 px-8 md:px-16">
              <h2 className="text-xs md:text-sm uppercase tracking-[0.35em] text-gray-500">
                New Collection
              </h2>

              <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
                Crafted for the <span className="text-yellow-600">Modern Gentleman</span>
              </h1>

              <p className="text-gray-600 max-w-md text-center md:text-left leading-relaxed">
                Minimal. Elegant. Timeless. Discover fashion that breathes sophistication.
              </p>

              <Link href="/about-us">
                <button className="mt-2 px-10 py-3 border border-yellow-600 text-yellow-600 font-medium rounded-full text-sm md:text-base tracking-wide hover:bg-yellow-600 hover:text-white transition-colors duration-300">
                  EXPLORE NOW
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* ===========================================
            PRODUCT SLIDES — height controller
        ============================================ */}
        {featuredProducts.map((product) => (
          <div key={product.id}>
            <div
              className="flex items-center w-full rounded-lg"
              style={{ height: slideHeight || "auto" }}
            >
              <div className="flex flex-col-reverse md:flex-row gap-4 bg-[#f8f8f8] p-5 md:px-24 md:py-20 w-full h-full rounded-lg">

                {/* TEXT */}
                <div className="flex-1 flex flex-col mt-14 gap-6">
                  <h2 className="text-gray-500">New Arrivals</h2>

                  <div className="flex flex-col gap-3">
                    <Link href={`/products/${product?.id}`}>
                      <h1 className="md:text-4xl text-xl font-semibold">{product.title}</h1>
                    </Link>

                    <p className="text-gray-600 md:text-base text-sm max-w-xl">
                      {product.shortDescription}
                    </p>
                  </div>

                  <AuthContextProvider>
                    <div className="flex items-center gap-3">
                      <Link href={`/checkout?type=buynow&productId=${product?.id}`}>
                        <button className="bg-black text-white flex items-center justify-center text-xs md:text-sm px-4 py-1.5 rounded-lg">
                          BUY NOW
                        </button>
                      </Link>

                      <AddToCartButton productId={product?.id} type={"large"} />
                    </div>
                  </AuthContextProvider>
                </div>

                {/* IMAGE — height controller */}
                <div className="flex items-center justify-center">
                  <Link href={`/products/${product.id}`}>
                    <img
                      ref={imageSlideRef}
                      onLoad={() => {
                        if (imageSlideRef.current) {
                          setSlideHeight(imageSlideRef.current.clientHeight + 120);
                        }
                      }}
                      className="h-full w-[16rem] md:h-[23rem] object-cover rounded-lg"
                      src={product.featureImageBase64}
                      alt={product.title}
                    />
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
