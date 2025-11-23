import Link from "next/link";
import { Button } from "@nextui-org/react";
import { Heart } from "lucide-react";

export default function ProductsGridView({ products }) {
  return (
    <section className="w-full flex justify-center">
      <div className="flex flex-col gap-5 w-full max-w-[1300px] p-4 md:p-10">
        <h1 className="text-center font-semibold text-lg">Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {products?.map((item) => {
            return <ProductCard product={item} key={item?.id} />;
          })}
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ product }) {
  return (
    <div className="flex flex-col items-center justify-between gap-2 shadow p-3 rounded-xl bg-[#f8f8f8] h-[250px] transition transform hover:scale-[1.03] duration-300 ease-in-out">
      {/* Image */}
      <div className="flex items-center justify-center w-full overflow-hidden">
        <img
          src={product?.featureImageBase64}
          className="h-[8rem] w-auto object-contain rounded-lg"
          alt={product?.title}
        />
      </div>

      {/* Title */}
      <Link href={`/products/${product?.id}`} className="w-full">
        <h1 className="font-semibold text-center line-clamp-1 text-[14px] text-gray-800">
          {product?.title}
        </h1>
      </Link>

      {/* Price */}
      <h2 className="text-green-500 text-[13px] font-semibold text-center">
        Rs {product?.salePrice}{" "}
        <span className="line-through text-xs text-gray-600">
          Rs {product?.price}
        </span>
      </h2>

      {/* Button */}
      <div className="w-full flex items-center justify-center">
        <Link href={`/checkout?type=buynow&productId=${product?.id}`}>
          <button className="bg-black text-white text-[11px] px-3 py-1.5 rounded-md hover:bg-gray-800 transition">
            Buy Now
          </button>
        </Link>
      </div>
    </div>
  );
}
