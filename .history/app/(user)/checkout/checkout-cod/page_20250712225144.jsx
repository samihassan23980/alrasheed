import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import { admin, adminDB } from "@/lib/firebase_admin";
import Link from "next/link";

// Fetch checkout data for COD session
const fetchCheckout = async (checkoutId) => {
  const list = await adminDB
    .collectionGroup("checkout_sessions_cod")
    .where("id", "==", checkoutId)
    .get();
  if (list.docs.length === 0) {
    throw new Error("Invalid Checkout ID");
  }
  return list.docs[0].data();
};
inr
// Process COD order
const processOrder = async ({ checkout }) => {
  const order = await adminDB.doc(`orders/${checkout?.id}`).get();
  if (order.exists) {
    return false;
  }
  const uid = checkout?.metadata?.uid;

  await adminDB.doc(`orders/${checkout?.id}`).set({
    checkout: checkout,
    payment: {
      amount: checkout?.line_items?.reduce((prev, curr) => {
        return prev + curr?.price_data?.unit_amount * curr?.quantity;
      }, 0),
    },
    uid: uid,
    id: checkout?.id,
    paymentMode: "cod",
    timestampCreate: admin.firestore.Timestamp.now(),
  });

  // Product List with size
  const productList = checkout?.line_items?.map((item) => {
    return {
      productId: item?.price_data?.product_data?.metadata?.productId,
      quantity: item?.quantity,
      size: item?.size || null,  // size field
    };
  });

  // User data
  const user = await adminDB.doc(`users/${uid}`).get();

  const productIdsList = productList?.map((item) => item?.productId);

  // Remove ordered products from cart
  const newCartList = (user?.data()?.carts ?? []).filter(
    (cartItem) => !productIdsList.includes(cartItem?.id)
  );

  await adminDB.doc(`users/${uid}`).set(
    {
      carts: newCartList,
    },
    { merge: true }
  );

  // Increment product order count
  const batch = adminDB.batch();

  productList?.forEach((item) => {
    const productRef = adminDB.doc(`products/${item?.productId}`);
    batch.update(productRef, {
      orders: admin.firestore.FieldValue.increment(item?.quantity),
    });
  });

  await batch.commit();
  return true;
};
export default async function Page({ searchParams }) {
  const { checkout_id } = searchParams;
  const checkout = await fetchCheckout(checkout_id);

  const result = await processOrder({ checkout });

  return (
    <main>
      <Header />
      <section className="min-h-screen flex flex-col gap-3 justify-center items-center">
        <div className="flex justify-center w-full">
          <img src="/svgs/Mobile payments-rafiki.svg" className="h-48" alt="" />
        </div>
        <h1 className="text-2xl font-semibold text-green">
          Your Order Is{" "}
          <span className="font-bold text-green-600">Successfully</span> Placed
        </h1>
        <div className="flex items-center gap-4 text-sm">
          <Link href={"/account"}>
            <button className="text-blue-600 border border-blue-600 px-5 py-2 rounded-lg bg-white">
              Go To Orders Page
            </button>
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
