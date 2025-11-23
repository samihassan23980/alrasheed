"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Button } from "@nextui-org/react";
import { Edit2, Trash2 } from "lucide-react";
import { deleteCategory } from "@/lib/firestore/categories/write";

export default function Row({ item, index, refetch }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    setIsDeleting(true);
    try {
      await deleteCategory({ id: item?.id });
      toast.success("Successfully Deleted");
      refetch(); // 🔄 call refetch to reload categories list
    } catch (error) {
      toast.error(error?.message);
    }
    setIsDeleting(false);
  };

  const handleUpdate = () => {
    router.push(`/admin/categories?id=${item?.id}`);
  };

  return (
    <tr>
      <td className="border-y bg-white px-3 py-2 border-l rounded-l-lg text-center">
        {index + 1}
      </td>

      <td className="border-y bg-white px-3 py-2 text-center">
        <div className="flex justify-center">
          {item?.imageBase64 ? (
            <img
              className="h-10 w-10 object-cover rounded"
              src={item.imageBase64}
              alt={item.name}
            />
          ) : (
            <div className="h-10 w-10 bg-gray-200 rounded" />
          )}
        </div>
      </td>

      <td className="border-y bg-white px-3 py-2">{item?.name}</td>

      <td className="border-y bg-white px-3 py-2 border-r rounded-r-lg">
        <div className="flex gap-2 items-center">
          <Button
            onClick={handleUpdate}
            isDisabled={isDeleting}
            isIconOnly
            size="sm"
            title="Edit"
          >
            <Edit2 size={13} />
          </Button>

          <Button
            onClick={handleDelete}
            isLoading={isDeleting}
            isDisabled={isDeleting}
            isIconOnly
            size="sm"
            color="danger"
            title="Delete"
          >
            <Trash2 size={13} />
          </Button>
        </div>
      </td>
    </tr>
  );
}
