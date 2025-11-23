"use client";

import { useState, useEffect } from "react";

export default function Photos({ imageList }) {
  // Utility to safely format base64
  const formatBase64 = (data) => {
    if (data.startsWith("data:image")) return data;
    return `data:image/jpeg;base64,${data}`;
  };

  useEffect(() => {
    console.log("📸 imageList:", imageList);
  }, [imageList]);

  if (!imageList || imageList.length === 0) {
    return <p className="text-center text-gray-500">No images to show</p>;
  }

  const [selectedImage, setSelectedImage] = useState(formatBase64(imageList[0]));

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex justify-center w-full">
        <img
          className="object-cover h-[350px] md:h-[430px]"
          src={selectedImage}
          alt="Selected"
        />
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
