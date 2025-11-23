"use client";

import { useAuth } from "@/contexts/AuthContext";
import { auth } from "@/lib/firestore/firebase";
import { Button } from "@nextui-org/react";
import {
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Page() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState({});

    useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user]);



  const handleData = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const handleLogin = () => {
    // your login logic here
  };

  return (
    <main className="w-full flex justify-center items-center bg-white md:p-24 p-10 min-h-screen">
      <section className="flex flex-col gap-3">
        {/* Responsive Logo & Text */}
        <div className="flex flex-col items-center justify-center md:flex-row  gap-2 md:-mt-8">
          <img
            className="h-16 w-16 md:h-20 md:w-20 object-contain"
            src="logo.png"
            alt="logo"
          />
          <div className="text-center md:text-left -mt-2.5 md:mt-0">
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">
              AL RASHEED SONS
            </h1>
            <h2 className="text-sm md:text-lg md:px-8 font-semibold text-gray-600">
              Clothing Brand
            </h2>
          </div>
        </div>

        {/* Login Form */}
        <div className="flex flex-col gap-3 bg-gray-100 md:p-10 p-5  rounded-xl md:min-w-[440px] w-full">
          <h1 className="font-semibold text-xl">Login With Email</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
            className="flex flex-col gap-3"
          >
            <input
              placeholder="Enter Your Email"
              type="email"
              name="user-email"
              id="user-email"
              value={data?.email}
              onChange={(e) => handleData("email", e.target.value)}
              className="px-3 py-2 rounded-xl text-sm md:text-md border focus:outline-none w-full"
            />
            <input
              placeholder="Enter Your Password"
              type="password"
              name="user-password"
              id="user-password"
              value={data?.password}
              onChange={(e) => handleData("password", e.target.value)}
              className="px-3 py-2 rounded-xl border text-sm md:text-md focus:outline-none w-full"
            />
            <Button
              isLoading={isLoading}
              isDisabled={isLoading}
              type="submit"
              color="primary"
              className="bg-blue-500 text-md md:text-lg rounded-xl"
            >
              Login
            </Button>
          </form>

          <div className="flex justify-between">
            <Link href={`/sign-up`}>
              <button className="font-semibold text-xs md:text-sm text-blue-700">
                Create Account
              </button>
            </Link>
            <Link href={`/forget-password`}>
              <button className="font-semibold text-xs md:text-sm text-blue-700">
                Forget Password?
              </button>
            </Link>
          </div>

          <hr />

          <SignInWithGoogleComponent />
        </div>
      </section>
    </main>
  );
}

function SignInWithGoogleComponent() {
  const [isLoading, setIsLoading] = useState(false);
  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };
  return (
    <Button
      className="bg-gray-200 text-sm md:text-md rounded-lg"
      isLoading={isLoading}
      isDisabled={isLoading}
      onClick={handleLogin}
    >
      Sign In With Google
    </Button>
  );
}
