"use client";

import { useProducts } from "@/lib/firestore/products/read";
import { deleteProduct } from "@/lib/firestore/products/write";
import { Button, CircularProgress } from "@nextui-org/react";
import { Edit2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ListView() {
  const [pageLimit, setPageLimit] = useState(10);
  const [lastSnapDocList, setLastSnapDocList] = useState<any[]>([]);
  const [currentSnap, setCurrentSnap] = useState<any | null>(null);

  useEffect(() => {
    setLastSnapDocList([]);
    setCurrentSnap(null);
  }, [pageLimit]);

  const {
    data: products,
    error,
    isLoading,
    lastSnapDoc,
  } = useProducts({
    pageLimit: pageLimit,
    lastSnapDoc: currentSnap,
  });

  const handleNextPage = () => {
    if (!lastSnapDoc) return;
    const newStack = [...lastSnapDocList];
    newStack.push(lastSnapDoc);
    setLastSnapDocList(newStack);
    setCurrentSnap(lastSnapDoc);
  };

  const handlePrePage = () => {
    const newStack = [...lastSnapDocList];
    newStack.pop();
    const prevSnap = newStack.length > 0 ? newStack[newStack.length - 1] : null;
    setLastSnapDocList(newStack);
    setCurrentSnap(prevSnap);
  };

  if (isLoading) {
    return (
      <div>
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="flex-1 flex flex-col gap-3 -mt-1 w-full overflow-x-auto md:pr-5 md:px-0 px-1 rounded-xl">
      <table className="border-separate border-spacing-y-3">
        <thead>
          <tr>
            <th className="font-semibold border-y bg-white px-3 py-2 border-l rounded-l-lg">SN</th>
            <th className="font-semibold border-y bg-white px-3 py-2">Image</th>
            <th className="font-semibold border-y bg-white px-3 py-2 text-left">Title</th>
            <th className="font-semibold border-y bg-white px-3 py-2 text-left">Price</th>
            <th className="font-semibold border-y bg-white px-3 py-2 text-left">Stock</th>
            <th className="font-semibold border-y bg-white px-3 py-2 text-left">Orders</th>
            <th className="font-semibold border-y bg-white px-3 py-2 text-left">Status</th>
            <th className="font-semibold border-y bg-white px-3 py-2 border-r rounded-r-lg text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products?.map((item, index) => {
            return (
              <Row
                index={index + lastSnapDocList?.length * pageLimit}
                item={item}
                key={item?.id}
              />
            );
          })}
        </tbody>
      </table>

      <div className="flex justify-between text-sm py-3">
        <Button
          isDisabled={isLoading || lastSnapDocList?.length === 0}
          onPress={handlePrePage}
          size="sm"
          variant="bordered"
          className="border rounded-md"
        >
          Previous
        </Button>
        <select
          value={pageLimit}
          onChange={(e) => setPageLimit(Number(e.target.value))}
          className="px-5 rounded-md bg-white"
          name="perpage"
          id="perpage"
        >
          <option value={3}>3 Items</option>
          <option value={5}>5 Items</option>
          <option value={10}>10 Items</option>
          <option value={20}>20 Items</option>
          <option value={100}>100 Items</option>
        </select>
        <Button
          isDisabled={isLoading || products?.length === 0}
          onPress={handleNextPage}
          size="sm"
          variant="bordered"
          className="border rounded-md"
        >
          Next
        </Button>
      </div>
    </div>
  );
}

function Row({ item, index }: { item: any; index: number }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Delete this product ?")) return;

    setIsDeleting(true);
    try {
      await deleteProduct({ id: item?.id });
      toast.success("Successfully Deleted");
    } catch (error: any) {
      toast.error(error?.message);
    }
    setIsDeleting(false);
  };

  const handleUpdate = () => {
    router.push(`/admin/products/form?id=${item?.id}`);
  };

  return (
    <tr>
      <td className=" bg-white px-3 py-2 whitespace-nowrap rounded-l-lg text-center">
        {index + 1}
      </td>
      <td className=" bg-white px-3 py-2 text-center whitespace-nowrap">
        <div className="flex justify-center">
          <img className="h-10 w-10 object-cover rounded" src={item?.featureImageBase64} alt="" />
        </div>
      </td>
      <td className=" bg-white px-3 py-2">{item?.title}</td>
      <td className=" bg-white px-3 py-2">
        <span className="text-xs text-gray-500 line-through"> Rs {item?.price} </span>  Rs {item?.salePrice}
      </td>
      <td className=" bg-white px-3 py-2">{item?.stock}</td>
      <td className=" bg-white px-3 py-2">{item?.order ?? 0}</td>
      <td className=" bg-white px-3 py-2">
        <div className="flex">
          {item?.stock - (item?.orders ?? 0) > 0 && <div className="px-2 py-1 text-green-500 bg-green-100 text-xs rounded-md font-bold">Available</div>}
          {item?.stock - (item?.orders ?? 0) <= 0 && <div className="px-2 py-1 text-red-500 bg-red-100 text-xs rounded-md">Available</div>}
        </div>
      </td>
      <td className=" bg-white px-1 py-2 b rounded-r-lg">
        <div className="flex gap-2 items-center justify-center">
          <Button
            onPress={handleUpdate}
            isDisabled={isDeleting}
            isIconOnly
            size="sm"
          >
            <Edit2 size={13} />
          </Button>
          <Button
            onPress={handleDelete}
            isLoading={isDeleting}
            isDisabled={isDeleting}
            isIconOnly
            size="sm"
            color="danger"
          >
            <Trash2 size={13} />
          </Button>
        </div>
      </td>
    </tr>
  );
}
