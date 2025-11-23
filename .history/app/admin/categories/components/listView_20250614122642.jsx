"use client";

import { useEffect, useState } from "react";
import { getCategories } from "@/lib/firestore/categories/read";
import Row from "./Row";
import { useRouter } from "next/navigation";
import { Button } from "@nextui-org/react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const fetchCategories = async () => {
    setIsLoading(true);
    const res = await getCategories();
    setCategories(res);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Categories</h1>
        <Button color="primary" onClick={() => router.push("/admin/categories/form")}>
          + Add New
        </Button>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>#</th>
            <th>Image</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="4" className="text-center py-5">Loading...</td>
            </tr>
          ) : categories.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-5">No categories found</td>
            </tr>
          ) : (
            categories.map((item, index) => (
              <Row key={item.id} item={item} index={index} refetch={fetchCategories} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
