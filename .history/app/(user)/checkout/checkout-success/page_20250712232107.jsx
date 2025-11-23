import { adminDB } from "@/lib/firebase_admin";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import Link from "next/link";

export default async function Page({ searchParams }) {
  const { checkout_id } = searchParams;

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

  const orderSnap = await adminDB.doc(`orders/${checkout_id}`).get();

  if (!orderSnap.exists) {
    return (
      <main>
        <Header />
        <section className="min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-2xl font-semibold text-red-600">
            Order Not Found
          </h1>
          <p className="text-gray-500">Please check your order ID.</p>
        </section>
        <Footer />
      </main>
    );
  }

  const order = orderSnap.data();

  return (
    <main>
      <Header />
      <section className="min-h-screen flex flex-col gap-4 justify-center items-center">
        <img src="/svgs/Mobile payments-rafiki.svg" className="h-48" alt="" />
        <h1 className="text-2xl font-semibold text-green-600">
          COD Order Placed Successfully!
        </h1>
        <p className="text-gray-600">Order ID: {checkout_id}</p>

        <div className="flex flex-col items-center text-sm text-gray-500">
          <p>Total Products: {order.checkout?.line_items?.length}</p>
          <p>Payment Mode: {order.paymentMode}</p>
          <p>
            Total Amount: Rs {order.payment?.amount?.toLocaleString("en-PK")}
          </p>
        </div>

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
