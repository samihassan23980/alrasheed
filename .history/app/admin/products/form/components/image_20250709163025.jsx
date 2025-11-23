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
  setFeatureImages,
  featureImages,
  imageList,
  setImageList,
}) {
  const [featurePreviews, setFeaturePreviews] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const featureInputRef = useRef(null);
  const imagesInputRef = useRef(null);

  // Handle multiple feature images selection
  const handleFeatureImageChange = async (e) => {
    const files = Array.from(e.target.files);
    setFeatureImages(files);

    const base64List = await Promise.all(files.map(fileToBase64));
    setFeaturePreviews(base64List);
  };

  // Handle multiple images selection (product images)
  const handleMultipleImagesChange = async (e) => {
    const files = Array.from(e.target.files);
    setImageList(files);
    const base64List = await Promise.all(files.map(fileToBase64));
    setImagePreviews(base64List);
  };

  // Reset previews + input values when props reset images
  useEffect(() => {
    if (featureImages.length === 0) {
      setFeaturePreviews([]);
      if (featureInputRef.current) {
        featureInputRef.current.value = "";
      }
    }
  }, [featureImages]);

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

      {/* Feature Images */}
      <div className="flex flex-col gap-1">
        {(data?.featureImageBase64List && featurePreviews.length === 0) && (
          <div className="flex flex-wrap gap-2">
            {data.featureImageBase64List.map((item, i) => (
              <img
                key={i}
                className="h-20 object-cover rounded-lg"
                src={item}
                alt={`Existing Feature ${i + 1}`}
              />
            ))}
          </div>
        )}

        {featurePreviews.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {featurePreviews.map((preview, index) => (
              <img
                key={index}
                className="h-20 object-cover rounded-lg"
                src={preview}
                alt={`Selected Feature ${index + 1}`}
              />
            ))}
          </div>
        )}

        <label className="text-gray-500 text-xs" htmlFor="product-feature-images">
          Feature Images <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          id="product-feature-images"
          accept="image/*"
          multiple
          onChange={handleFeatureImageChange}
          ref={featureInputRef}
          className="shadow px-4 py-2 rounded-lg w-full outline-none"
        />
      </div>

      {/* Product Images */}
      <div className="flex flex-col gap-1">
        {imagePreviews.length === 0 && data?.imageBase64List?.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {data.imageBase64List.map((item, i) => (
              <img
                key={i}
                className="w-20 rounded-lg"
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
          Product Images <span className="text-red-500">*</span>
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
