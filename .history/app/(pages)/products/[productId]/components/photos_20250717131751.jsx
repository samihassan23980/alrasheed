"use client";

import { useState, useEffect } from "react";

export default function Photos({ imageList }) {
  useEffect(() => {
    console.log("📸 imageList:", imageList);
  }, [imageList]);

  if (!imageList || imageList.length === 0) {
    return <p className="text-center text-gray-500">No images to show</p>;
  }

  const [selectedImage, setSelectedImage] = useState(imageList[0]);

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
            onClick={() => setSelectedImage(item)}
            className="w-[80px] border rounded p-2 cursor-pointer"
          >
            <img className="object-cover" src={item} alt={`Thumb ${index}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
