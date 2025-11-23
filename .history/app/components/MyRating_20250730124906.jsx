"use client";

import { Rating } from "@mui/material";
import { useEffect, useState } from "react";

export default function MyRating({ value }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <Rating
      name="product-rating"
      value={value ?? 0} // ensure it's never undefined
      precision={0.5}
      readOnly
    />
  );
}
