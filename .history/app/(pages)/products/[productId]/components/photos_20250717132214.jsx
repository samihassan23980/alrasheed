"use client";
import { useState } from "react";

export default function TestPhotos() {
  const base64List = [
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhU..." // use your actual string here
  ];

  const [selected, setSelected] = useState(base64List[0]);

  return (
    <div className="flex flex-col gap-4 p-4">
      <img src={selected} className="h-64 border" alt="Selected" />
      <div className="flex gap-2">
        {base64List.map((b64, i) => (
          <img
            key={i}
            src={b64}
            className="h-16 border cursor-pointer"
            onClick={() => setSelected(b64)}
            alt={`Thumb ${i}`}
          />
        ))}
      </div>
    </div>
  );
}
