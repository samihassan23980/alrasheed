"use client";

import { useState, useEffect, useRef } from "react";

// Utility to convert File to base64
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    if (!(file instanceof Blob)) {
      return reject(new Error("Provided input is not a Blob/File"));
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function Images({
  data,
  setFeatureImage,
  featureImage,
  imageList,
  setImageList,
}) {
  const [featurePreview, setFeaturePreview] = useState(null);
  const [imagePreviews, setImagePreviews] = useState([]);

  const featureInputRef = useRef(null);
  const imagesInputRef = useRef(null);

  // Handle feature image file selection
  const handleFeatureImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setFeatureImage(file);
      const base64 = await fileToBase64(file);
      setFeaturePreview(base64);
    }
  };

  // Handle multiple images selection
  const handleMultipleImagesChange = async (e) => {
    const files = Array.from(e.target.files);
    setImageList(files);
    const base64List = await Promise.all(files.map(fileToBase64));
    setImagePreviews(base64List);
  };

  // 🔥 Reset previews + input file values when props reset images
  useEffect(() => {
    if (!featureImage) {
      setFeaturePreview(null);
      if (featureInputRef.current) {
        featureInputRef.current.value = "";
      }
    }
  }, [featureImage]);

  useEffect(() => {
    if (imageList.length === 0) {
      setImagePreviews([]);
      if (imagesInputRef.current) {
        imagesInputRef.current.value = "";
      }
    }
  }, [imageList]);

  return (
    <section className="flex flex-col gap-3 bg-white p-4 rounded-xl">
      <h1 className="font-semibold">Images</h1>

      {/* Feature Image */}
      <div className="flex flex-col gap-1">
        {(data?.featureImageBase64 && !featurePreview) && (
          <div className="flex justify-center">
            <img
              className="h-20 object-cover rounded-lg"
              src={data.featureImageBase64}
              alt="Feature"
            />
          </div>
        )}

        {featurePreview && (
          <div className="flex justify-center">
            <img
              className="h-20 object-cover rounded-lg"
              src={featurePreview}
              alt="Selected Feature"
            />
          </div>
        )}

        <label className="text-gray-500 text-xs" htmlFor="product-feature-image">
          Feature Image <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          id="product-feature-image"
          accept="image/*"
          onChange={handleFeatureImageChange}
          ref={featureInputRef}
          className="shadow px-4 py-2 rounded-lg w-full outline-none"
        />
      </div>

      {/* Multiple Images */}
      <div className="flex flex-col gap-1">
        {imagePreviews.length === 0 && data?.imageBase64List?.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {data.imageBase64List.map((item, i) => (
              <img
                key={i}
                className="w-20 object-cover rounded-lg"
                src={item}
                alt={`Existing image ${i + 1}`}
              />
            ))}
          </div>
        )}

        {imagePreviews.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {imagePreviews.map((item, i) => (
              <img
                key={i}
                className="w-20 object-cover rounded-lg"
                src={item}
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
          multiple
          accept="image/*"
          onChange={handleMultipleImagesChange}
          ref={imagesInputRef}
          className="shadow px-4 py-2 rounded-lg w-full outline-none"
        />
      </div>
    </section>
  );
}


