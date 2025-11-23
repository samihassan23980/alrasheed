"use client";

import { useState, useEffect } from "react";

export default function Photos({ imageList }) {
  // Utility to safely format base64
  const formatBase64 = (data) => {
    if (!data) return "";
    if (data.startsWith("data:image")) return data;
    return `data:image/jpeg;base64,${data}`;
  };

  const [selectedImage, setSelectedImage] = useState("");

  // Set initial image safely after imageList is defined
  useEffect(() => {
    if (imageList && imageList.length > 0) {
      setSelectedImage(formatBase64(imageList[0]));
    }
  }, [imageList]);

  if (!imageList || imageList.length === 0) {
    return <p className="text-center text-gray-500">No images to show</p>;
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex justify-center w-full">
        {selectedImage ? (
          <img
            className="object-cover h-[350px] md:h-[430px]"
            src={selectedImage}
            alt="Selected"
          />
        ) : (
          <p className="text-gray-400">No selected image</p>
        )}
      </div>
      <div className="flex flex-wrap justify-center items-center gap-3">
        {imageList.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelectedImage(formatBase64(item))}
            className="w-[80px] border rounded p-2 cursor-pointer"
          >
            <img
              className="object-cover"
              src={formatBase64(item)}
              alt={`Thumb ${index}`}
              onError={() => console.error("Broken image at:", item)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
