"use client";

import { useState } from "react";

export default function Images({
  data,
  setFeatureImage,
  featureImage,
  imageList,
  setImageList,
}) {
  // Handle feature image file selection (use URL.createObjectURL)
  const handleFeatureImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFeatureImage({
      file, // keep the File object for upload
      preview: URL.createObjectURL(file), // generate preview URL
    });
  };

  // Handle multiple images selection (use URL.createObjectURL)
  const handleMultipleImagesChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const images = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImageList(images);
  };

  return (
    <section className="flex flex-col gap-3 bg-white border p-4 rounded-xl">
      <h1 className="font-semibold">Images</h1>

      {/* Feature Image */}
      <div className="flex flex-col gap-1">
        {/* Existing feature image from database */}
        {data?.featureImageURL && !featureImage && (
          <div className="flex justify-center">
            <img
              className="h-20 object-cover rounded-lg"
              src={data.featureImageURL}
              alt="Feature"
            />
          </div>
        )}

        {/* New selected feature image */}
        {featureImage && (
          <div className="flex justify-center">
            <img
              className="h-20 object-cover rounded-lg"
              src={featureImage.preview}
              alt="Feature"
            />
          </div>
        )}

        <label
          className="text-gray-500 text-xs"
          htmlFor="product-feature-image"
        >
          Feature Image <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          id="product-feature-image"
          name="product-feature-image"
          accept="image/*"
          onChange={handleFeatureImageChange}
          className="border px-4 py-2 rounded-lg w-full outline-none"
        />
      </div>

      {/* Multiple Images */}
      <div className="flex flex-col gap-1">
        {/* Existing images from database */}
        {imageList.length === 0 && data?.imageList?.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {data.imageList.map((item, i) => (
              <img
                key={i}
                className="w-20 object-cover rounded-lg"
                src={item}
                alt={`Existing image ${i + 1}`}
              />
            ))}
          </div>
        )}

        {/* New selected images */}
        {imageList.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {imageList.map((item, i) => (
              <img
                key={i}
                className="w-20 object-cover rounded-lg"
                src={item.preview}
                alt={`Selected image ${i + 1}`}
              />
            ))}
          </div>
        )}

        <label className="text-gray-500 text-xs" htmlFor="product-images">
          Images <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          id="product-images"
          name="product-images"
          multiple
          accept="image/*"
          onChange={handleMultipleImagesChange}
          className="border px-4 py-2 rounded-lg w-full outline-none"
        />
      </div>
    </section>
  );
}
