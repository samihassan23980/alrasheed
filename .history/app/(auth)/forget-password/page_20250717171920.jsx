"use client";

import { useAuth } from "@/contexts/AuthContext";
import { auth } from "@/lib/firestore/firebase";
import { createUser } from "@/lib/firestore/user/write";
import { Button } from "@nextui-org/react";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Page() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
const [data, setData] = useState({ email: "" });

  const handleData = (key, value) => {
    setData({
      ...data,
      [key]: value,
    });
  };

  const handleSendEmail = async () => {
    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, data?.email);
      toast.success("Reset Link has been sent to your email!");
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  return (
    <main className="w-full flex justify-center items-center bg-white md:p-24 p-10 min-h-screen">
      <section className="flex flex-col gap-3">
        <div className="flex flex-col items-center justify-center md:flex-row gap-2 md:-mt-8">
          <img
            className="h-16 w-16 md:h-20 md:w-20 object-contain"
            src="logo.jpg"
            alt="logo"
          />
          <div className="text-center md:text-left -mt-2.5 md:mt-0">
            <h1 className="text-4xlxl md:text-2xl font-bold text-black">
              SAAD LALA
            </h1>
            <h2 className="text-sm px-2 font-semibold text-gray-600">
              Clothing Brand
            </h2>
          </div>
        </div>
        <div className="flex justify-center items-center flex-col gap-3 bg-gray-100 md:p-10 p-5 rounded-xl md:min-w-[440px] w-full">
          <h1 className="font-bold text-xl">Forgot Password</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendEmail();
            }}
            className="flex flex-col gap-3"
          >
            <input
              placeholder="Enter Your Email"
              type="email"
              name="user-email"
              id="user-email"
              value={data?.email || ""}
              onChange={(e) => {
                handleData("email", e.target.value);
              }}
              className="px-3 py-2 text-sm rounded-xl shadow focus:outline-none w-full"
            />

            <Button
              isLoading={isLoading}
              isDisabled={isLoading}
              type="submit"
              color="primary"
              className="text-md bg-blue-500 rounded-xl"
            >
              Send Reset Link
            </Button>
          </form>
          <div className="flex justify-between">
            <Link href={`/login`}>
              <button className="font-semibold text-sm text-blue-700">
                Sign In
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
} 