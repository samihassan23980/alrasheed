"use client";

import { getCollection } from "@/lib/firestore/collections/read_server";
import {
  createNewCollection,
  updateCollection,
} from "@/lib/firestore/collections/write";
import { useProduct, useProducts } from "@/lib/firestore/products/read";
import { Button } from "@nextui-org/react";
import { X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

// Utility to convert File to base64
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function Form() {
  const [data, setData] = useState(null);
  const resetForm = () => {
  setData({});
  setImage(null);
};
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { data: products } = useProducts({ pageLimit: 2000 });

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const fetchData = async () => {
    try {
      const res = await getCollection({ id });
      if (!res) {
        toast.error("Collection Not Found!");
      } else {
        setData(res);
      }
    } catch (error) {
      toast.error(error?.message);
    }
  };

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  const handleData = (key, value) => {
    setData((preData) => ({
      ...(preData ?? {}),
      [key]: value,
    }));
  };

  const handleCreate = async () => {
    if (!image) {
      toast.error("Please select an image.");
      return;
    }
    setIsLoading(true);
    try {
      const imageBase64 = await fileToBase64(image);
      await createNewCollection({ data, imageBase64 });
      toast.success("Successfully Created");
      resetForm();

      setData(null);
      setImage(null);
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      let imageBase64 = null;
      if (image) {
        imageBase64 = await fileToBase64(image);
      }
      await updateCollection({ data, imageBase64 });
      toast.success("Successfully Updated");
      resetForm();
      router.push(`/admin/collections`);

    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col gap-3 bg-white rounded-xl p-5 w-full md:w-[400px]">
      <h1 className="font-semibold">{id ? "Update" : "Create"} Collection</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (id) {
            handleUpdate();
          } else {
            handleCreate();
          }
        }}
        className="flex flex-col gap-3"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="category-image" className="text-gray-500 text-sm">
            Image <span className="text-red-500">*</span>
          </label>
          {(image || data?.imageBase64) && (
            <div className="flex justify-center items-center p-3">
              <img
                className="h-20"
                src={image ? URL.createObjectURL(image) : data?.imageBase64}
                alt=""
              />
            </div>
          )}
          <input
            onChange={(e) => {
              if (e.target.files.length > 0) {
                setImage(e.target.files[0]);
              }
            }}
            id="category-image"
            name="category-image"
            type="file"
            className="shadow px-4 py-2 rounded-lg w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="collection-title" className="text-gray-500 text-sm">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="collection-title"
            name="collection-title"
            type="text"
            placeholder="Enter Title"
            value={data?.title ?? ""}
            onChange={(e) => handleData("title", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="collection-sub-title"
            className="text-gray-500 text-sm"
          >
            Sub Title <span className="text-red-500">*</span>
          </label>
          <input
            id="collection-sub-title"
            name="collection-sub-title"
            type="text"
            value={data?.subTitle ?? ""}
            onChange={(e) => handleData("subTitle", e.target.value)}
            placeholder="Enter Sub Title"
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          {data?.products?.map((productId) => (
            <ProductCard
              key={productId}
              productId={productId}
              setData={setData}
            />
          ))}
        </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="collection-products"
              className="text-gray-500 text-sm"
            >
              Select Product (Optional)
            </label>
            <select
              id="collection-products"
              name="collection-products"
              onChange={(e) => {
                if (!e.target.value) return;
                setData((prevData) => {
                  const list = [...(prevData?.products ?? [])];
                  list.push(e.target.value);
                  return {
                    ...prevData,
                    products: list,
                  };
                });
              }}
              className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
            >
              <option value="">Select Product</option>
              {products?.map((item) => (
                <option
                  key={item?.id}
                  disabled={data?.products?.includes(item?.id)}
                  value={item?.id}
                >
                  {item?.title}
                </option>
              ))}
            </select>
          </div>
        <Button
        className="bg-gray-200 flex justify-center items-center rounded-lg py-2"
         isLoading={isLoading} 
         isDisabled={isLoading}
          type="submit">
          {id ? "Update" : "Create"}
        </Button>
      </form>
    </div>
  );
}

function ProductCard({ productId, setData }) {
  const { data: product } = useProduct({ productId });
  return (
    <div className="flex gap-3 bg-blue-500 text-white px-4 py-1 rounded-full text-sm">
      <h2>{product?.title}</h2>
      <button
        onClick={(e) => {
          e.preventDefault();
          setData((prevData) => {
            const list = [...prevData?.products];
            const updatedList = list.filter((item) => item !== productId);
            return {
              ...prevData,
              products: updatedList,
            };
          });
        }}
      >
        <X size={12} />
      </button>
    </div>
  );
}
