"use client";

import { useAuth } from "@/contexts/AuthContext";
import { auth } from "@/lib/firestore/firebase";
import { Button } from "@nextui-org/react";
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAdminByEmail } from "@/lib/firestore/admins/read";
import { createUser } from "@/lib/firestore/user/write";

export default function Page() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState({ email: "", password: "" });

  useEffect(() => {
    if (user) {
      router.push("/account");
    }
  }, [user]);

  const handleData = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

const handleLogin = async () => {
  setIsLoading(true);
  try {
    const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
    const user = userCredential.user;

    const admin = await getAdminByEmail(user.email);
    console.log("Admin Data:", admin);

    if (admin) {
      // Server-side cookie set via API route
      await fetch("/api/set-admin-cookie");
      toast.success("Welcome Admin!");
      router.push("/admin");
    } else {
      // Remove any old admin cookie
      await fetch("/api/remove-admin-cookie");
      toast.success("Logged in successfully!");
      router.push("/account");
    }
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

        <div className="flex flex-col gap-3 bg-gray-100 md:p-10 p-5 rounded-xl md:min-w-[440px] w-full">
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
              value={data.email}
              onChange={(e) => handleData("email", e.target.value)}
              className="px-3 py-2 rounded-xl text-sm shadow focus:outline-none w-full"
            />
            <input
              placeholder="Enter Your Password"
              type="password"
              value={data.password}
              onChange={(e) => handleData("password", e.target.value)}
              className="px-3 py-2 rounded-xl text-sm shadow focus:outline-none w-full"
            />
            <Button
              isLoading={isLoading}
              isDisabled={isLoading}
              type="submit"
              color="primary"
              className="bg-blue-500 text-md rounded-xl"
            >
              Login
            </Button>
          </form>

          <div className="flex justify-between">
            <Link href={`/sign-up`}>
              <button className="font-semibold text-xs text-blue-700">
                Create Account
              </button>
            </Link>
            <Link href={`/forget-password`}>
              <button className="font-semibold text-xs text-blue-700">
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
      const credential = await signInWithPopup(auth, new GoogleAuthProvider());
      const user = credential.user;

      await createUser({
        uid: user.uid,
        displayName: user.displayName ?? "",   // ✅ FIXED
        photoURL: user.photoURL ?? "",         // ✅ FIXED
        email: user.email ?? "",               // Optional, good to save
      });

      toast.success("Google sign-in successful!");
    } catch (error) {
      toast.error(error?.message || "Google sign-in failed");
    }
    setIsLoading(false);
  };

  return (
    <Button
      className="bg-gray-200 text-sm rounded-lg"
      isLoading={isLoading}
      isDisabled={isLoading}
      onClick={handleLogin}
    >
      Sign In With Google
    </Button>
  );
}
