"use client";

import { Rating } from "@mui/material";

export default function MyRating({ value = 0 }) {
  return (
    <Rating
      name="product-rating"
      value={value}
      precision={0.5}
      readOnly
    />
  );
}
