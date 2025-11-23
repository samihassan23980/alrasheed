"use client";

import { useState } from "react";

export default function Photos({ imageBase64List }) {
  const [selectedImage, setSelectedImage] = useState(imageBase64List[0]);
  if (imageBase64List?.length === 0) {
    return <></>;
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex justify-center w-full">
        <img
          className="object-cover h-[350px] md:h-[430px]"
          src={selectedImage}
        />
      </div>
      <div className="flex flex-wrap justify-center items-center gap-3">
        {imageBase64List?.map((item, index) => {
          return (
            <div key={index}
              onClick={() => {
                setSelectedImage(item);
              }}
              className="w-[80px] border rounded p-2"
            >
              <img className="object-cover" src={item} alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
}