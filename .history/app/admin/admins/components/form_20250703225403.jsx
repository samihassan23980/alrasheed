"use client";

import { getAdmin } from "@/lib/firestore/admins/read_server";
import { createNewAdmin, updateAdmin } from "@/lib/firestore/admins/write";
import { Button } from "@nextui-org/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

export default function Form() {
  const [data, setData] = useState(null);
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fileInputRef = useRef(null); // 👈 create ref

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const fetchData = async () => {
    try {
      const res = await getAdmin({ id: id });
      if (!res) {
        toast.error("Admin Not Found!");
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

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleCreate = async () => {
    setIsLoading(true);
    try {
      const imageBase64 = image ? await fileToBase64(image) : "";
      await createNewAdmin({ data, imageBase64 });
      toast.success("Successfully Created");
      setData(null);
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = ""; // 👈 reset file input
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      const imageBase64 = image ? await fileToBase64(image) : undefined;
      await updateAdmin({ data, imageBase64 });
      toast.success("Successfully Updated");
      setData(null);
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = ""; // 👈 reset file input
      router.push(`/admin/admins`);
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col gap-3 bg-white rounded-xl w-[400px] p-5 md:w-[400px]">
      <h1 className="font-semibold">{id ? "Update" : "Create"} Admin</h1>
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
          <label htmlFor="admin-image" className="text-gray-500 text-sm">
            Image <span className="text-red-500">*</span>
          </label>
          {(image || data?.imageBase64) && (
  <div className="flex justify-center items-center p-3">
    <img
      className="h-20"
      src={image ? URL.createObjectURL(image) : data.imageBase64}
      alt="Admin"
      onError={() => console.log("Invalid image base64 string:", data?.imageBase64)}
    />
  </div>
)}

          <input
            ref={fileInputRef} // 👈 attach ref here
            onChange={(e) => {
              if (e.target.files.length > 0) {
                setImage(e.target.files[0]);
              }
            }}
            id="admin-image"
            name="admin-image"
            type="file"
            className="shadow px-4 py-2 rounded-lg w-full"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="admin-name" className="text-gray-500 text-sm">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="admin-name"
            name="admin-name"
            type="text"
            placeholder="Enter Name"
            value={data?.name ?? ""}
            onChange={(e) => handleData("name", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full outline-none"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="admin-email" className="text-gray-500 text-sm">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            id="admin-email"
            name="admin-email"
            type="email"
            placeholder="Enter Email"
            value={data?.email ?? ""}
            onChange={(e) => handleData("email", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full outline-none"
            required
          />
        </div>
        <Button
          className="bg-gray-200 flex justify-center items-center rounded-lg py-2"
          isLoading={isLoading}
          isDisabled={isLoading}
          type="submit"
        >
          {id ? "Update" : "Create"}
        </Button>
      </form>
    </div>
  );
}
