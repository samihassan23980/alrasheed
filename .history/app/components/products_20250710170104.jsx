import AuthContextProvider from "@/contexts/AuthContext";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";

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
    <div className="flex flex-col shadow rounded-xl bg-white overflow-hidden transition transform hover:scale-[1.03] duration-300 ease-in-out">
      {/* Image box */}
      <div className="w-full h-[250px] flex items-center justify-center bg-[#f8f8f8] overflow-hidden">
        <img
          src={product?.featureImageBase64}
          className="h-full w-auto object-contain rounded-lg mt-1.5"
          alt={product?.title}
        />
      </div>

      {/* Content under image */}
      <div className="flex flex-col gap-1 p-3">
        <Link href={`/products/${product?.id}`}>
          <h1 className="font-semibold text-[14px] text-gray-800 line-clamp-1 text-center">
            {product?.title}
          </h1>
        </Link>

        <h2 className="text-green-500 text-[13px] font-semibold text-center">
          Rs {product?.salePrice}{" "}
          <span className="line-through text-xs text-gray-600">
            Rs {product?.price}
          </span>
        </h2>

        {/* Buttons */}
        <div className="flex gap-2 mt-2">
          <Link
            href={`/checkout?type=buynow&productId=${product?.id}`}
            className="flex-1"
          >
            <button className="bg-black text-white flex items-center justify-center text-[11px] px-3 py-1.5 rounded-md hover:bg-gray-800 transition w-full">
              Buy Now
            </button>
          </Link>

          {/* Add to cart */}
          <AddToCartButton productId={product?.id} />
        </div>
      </div>
    </div>
  );
}

