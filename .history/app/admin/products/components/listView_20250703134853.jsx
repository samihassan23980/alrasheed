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
  const [lastSnapDocList, setLastSnapDocList] = useState([]);
  const [currentSnap, setCurrentSnap] = useState(null); // <-- added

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
    lastSnapDoc: currentSnap, // <-- pass currentSnap here
  });

  const handleNextPage = () => {
    if (!lastSnapDoc) return;
    const newStack = [...lastSnapDocList];
    newStack.push(lastSnapDoc);
    setLastSnapDocList(newStack);
    setCurrentSnap(lastSnapDoc); // <-- update currentSnap
  };

  const handlePrePage = () => {
    const newStack = [...lastSnapDocList];
    newStack.pop();
    const prevSnap = newStack.length > 0 ? newStack[newStack.length - 1] : null;
    setLastSnapDocList(newStack);
    setCurrentSnap(prevSnap); // <-- update currentSnap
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
    <div className="flex-1 flex flex-col gap-3 md:pr-5 md:px-0 px-5 rounded-xl w-full overflow-x-auto">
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
          {products?.map((item, index) => (
            <Row
              index={index + lastSnapDocList.length * pageLimit}
              item={item}
              key={item?.id}
            />
          ))}
        </tbody>
      </table>

      <div className="flex justify-between text-sm py-3">
        <Button
          isDisabled={isLoading || lastSnapDocList.length === 0}
          onClick={handlePrePage}
          size="sm"
          variant="bordered"
        >
          Previous
        </Button>
        <select
          value={pageLimit}
          onChange={(e) => setPageLimit(Number(e.target.value))}
          className="px-5 rounded-xl"
        >
          <option value={3}>3 Items</option>
          <option value={5}>5 Items</option>
          <option value={10}>10 Items</option>
          <option value={20}>20 Items</option>
          <option value={100}>100 Items</option>
        </select>
        <Button
          isDisabled={isLoading || products.length === 0}
          onClick={handleNextPage}
          size="sm"
          variant="bordered"
        >
          Next
        </Button>
      </div>
    </div>
  );
}
