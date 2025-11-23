"use client";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import SuccessMessage from "@/components/SuccessMessage"; // ✅ added import

export default function Page() {
  const searchParams = useSearchParams();
  const checkout_id = searchParams.get("checkout_id");

  if (!checkout_id) {
    return (
      <main>
        <Header />
        <section className="min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-2xl font-semibold text-red-600">
            Invalid Checkout ID
          </h1>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Header />
      <section className="min-h-screen flex flex-col gap-5 justify-center items-center">
        {/* Success message component */}
        <SuccessMessage message="Your Order has been placed successfully!" />

        <img src="/svgs/Mobile payments-rafiki.svg" className="h-48" alt="" />
        <h1 className="text-2xl font-semibold text-green-600 text-center">
          Order Placed Successfully!
        </h1>
        <p className="text-gray-600 text-center">Order ID: {checkout_id}</p>

        <Link href="/account">
          <button className="mt-4 text-blue-600 border border-blue-600 px-5 py-2 rounded-lg bg-white">
            Go to Orders Page
          </button>
        </Link>
      </section>
      <Footer />
    </main>
  );
}
