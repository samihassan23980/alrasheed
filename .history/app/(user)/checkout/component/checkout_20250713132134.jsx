"use client";

import { useAuth } from "@/contexts/AuthContext";
import { createCheckoutCODAndGetId } from "@/lib/firestore/checkout/write";
import { updateCarts } from "@/lib/firestore/user/write"; // ✅ Added
import { useUser } from "@/lib/firestore/user/read"; // ✅ Added
import { Button } from "@nextui-org/react";
import confetti from "canvas-confetti";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Checkout({ productList }) {
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState(null);
  const [productSizes, setProductSizes] = useState({});
  const router = useRouter();
  const { user } = useAuth();
  const { data: userData } = useUser({ uid: user?.uid }); // ✅ Added

  const deliveryCharges = 350;

  const handleAddress = (key, value) => {
    setAddress({ ...(address ?? {}), [key]: value });
  };

  const handleSizeChange = (productId, size) => {
    setProductSizes({ ...productSizes, [productId]: size });
  };

  const productTotal = productList?.reduce((prev, curr) => {
    return prev + curr?.quantity * curr?.product?.salePrice;
  }, 0);

  const grandTotal = productTotal + deliveryCharges;

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    try {
      if (productTotal <= 0) {
        throw new Error("Price should be greater than 0");
      }
      if (!address?.fullName || !address?.mobile || !address?.addressLine1) {
        throw new Error("Please Fill All Address Details");
      }

      if (!productList || productList?.length === 0) {
        throw new Error("Product List Is Empty");
      }

      const unselectedSize = productList.find(
        (item) => !productSizes[item?.product?.id]
      );
      if (unselectedSize) {
        throw new Error("Please select size for all products.");
      }

      const checkoutId = await createCheckoutCODAndGetId({
        uid: user?.uid,
        products: productList.map((item)=>({
          ...item,
          "use client";

import { useAuth } from "@/contexts/AuthContext";
import { createCheckoutCODAndGetId } from "@/lib/firestore/checkout/write";
import { updateCarts } from "@/lib/firestore/user/write"; // ✅ Added
import { useUser } from "@/lib/firestore/user/read"; // ✅ Added
import { Button } from "@nextui-org/react";
import confetti from "canvas-confetti";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Checkout({ productList }) {
  const [isLoading, setIsLoading] = useState(false);
  const [address, setAddress] = useState(null);
  const [productSizes, setProductSizes] = useState({});
  const router = useRouter();
  const { user } = useAuth();
  const { data: userData } = useUser({ uid: user?.uid }); // ✅ Added

  const deliveryCharges = 350;

  const handleAddress = (key, value) => {
    setAddress({ ...(address ?? {}), [key]: value });
  };

  const handleSizeChange = (productId, size) => {
    setProductSizes({ ...productSizes, [productId]: size });
  };

  const productTotal = productList?.reduce((prev, curr) => {
    return prev + curr?.quantity * curr?.product?.salePrice;
  }, 0);

  const grandTotal = productTotal + deliveryCharges;

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    try {
      if (productTotal <= 0) {
        throw new Error("Price should be greater than 0");
      }
      if (!address?.fullName || !address?.mobile || !address?.addressLine1) {
        throw new Error("Please Fill All Address Details");
      }

      if (!productList || productList?.length === 0) {
        throw new Error("Product List Is Empty");
      }

      const unselectedSize = productList.find(
        (item) => !productSizes[item?.product?.id]
      );
      if (unselectedSize) {
        throw new Error("Please select size for all products.");
      }

      const checkoutId = await createCheckoutCODAndGetId({
        uid: user?.uid,
        products: productList,
        address: address,
        sizes: productSizes,
      });

      // 🛒 Clear cart after order placed
      await updateCarts({ uid: user?.uid, list: [] }); // ✅ Added

router.push(`/checkout/checkout-success?checkout_id=${checkoutId}`);
      toast.success("Successfully Placed!");
      confetti();
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  return (
    <section className="flex flex-col md:flex-row gap-3">
      <section className="flex-1 flex flex-col gap-4 shadow rounded-xl p-4">
        <h1 className="text-xl">Shipping Address</h1>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Full Name"
            value={address?.fullName ?? ""}
            onChange={(e) => handleAddress("fullName", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            value={address?.mobile ?? ""}
            onChange={(e) => handleAddress("mobile", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            value={address?.email ?? ""}
            onChange={(e) => handleAddress("email", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <input
            type="text"
            placeholder="Enter Complete Address"
            value={address?.addressLine1 ?? ""}
            onChange={(e) => handleAddress("addressLine1", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <input
            type="text"
            placeholder="Enter City"
            value={address?.city ?? ""}
            onChange={(e) => handleAddress("city", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <textarea
            placeholder="Special Delivery Notes"
            value={address?.orderNote ?? ""}
            onChange={(e) => handleAddress("orderNote", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
        </div>
      </section>

      <div className="flex-1 flex flex-col gap-3">
        <section className="flex flex-col gap-3 shadow rounded-xl p-4">
          <h1 className="text-xl">Products</h1>
          <div className="flex flex-col gap-2">
            {productList?.map((item) => (
              <div key={item?.product?.id} className="flex flex-col gap-2 border-b pb-3">
                <div className="flex gap-3 items-center">
                  <img
                    className="w-10 h-10 object-cover rounded-lg"
                    src={item?.product?.featureImageBase64}
                    alt=""
                  />
                  <div className="flex-1 flex flex-col">
                    <h1 className="text-sm">{item?.product?.title}</h1>
                    <h3 className="text-green-600 font-semibold text-[10px]">
                      Rs {item?.product?.salePrice} x{" "}
                      <span className="text-gray-600">{item?.quantity}</span>
                    </h3>
                  </div>
                  <div>
                    <h3 className="text-sm">
                      Rs {item?.product?.salePrice * item?.quantity}
                    </h3>
                  </div>
                </div>

                <select
                  value={productSizes[item?.product?.id] ?? ""}
                  onChange={(e) =>
                    handleSizeChange(item?.product?.id, e.target.value)
                  }
                  className="shadow px-4 py-2 rounded-lg w-full focus:outline-none text-gray-500"
                >
                  <option value="">Select Size</option>
                  <option value="S">Small (S)</option>
                  <option value="M">Medium (M)</option>
                  <option value="L">Large (L)</option>
                  <option value="XL">Extra Large (XL)</option>
                </select>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1 mt-3 font-semibold text-sm">
            <div className="flex justify-between">
              <h1>Subtotal</h1>
              <h1>Rs {productTotal}</h1>
            </div>
            <div className="flex justify-between">
              <h1>Delivery Charges</h1>
              <h1>Rs {deliveryCharges}</h1>
            </div>
            <div className="flex justify-between border-t pt-2">
              <h1 className="text-base">Grand Total</h1>
              <h1 className="text-base">Rs {grandTotal}</h1>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 shadow rounded-xl p-4">
          <h2 className="text-xl">Payment Mode</h2>
          <div className="flex items-center gap-2 text-green-600 font-medium">
            Cash On Delivery (COD)
          </div>

          <Button
            isLoading={isLoading}
            isDisabled={isLoading}
            onClick={handlePlaceOrder}
            className="bg-black text-white"
          >
            Place Order
          </Button>
        </section>
      </div>
    </section>
  );
}

        }))
        address: address,
        sizes: productSizes,
      });

      // 🛒 Clear cart after order placed
      await updateCarts({ uid: user?.uid, list: [] }); // ✅ Added

router.push(`/checkout/checkout-success?checkout_id=${checkoutId}`);
      toast.success("Successfully Placed!");
      confetti();
    } catch (error) {
      toast.error(error?.message);
    }
    setIsLoading(false);
  };

  return (
    <section className="flex flex-col md:flex-row gap-3">
      <section className="flex-1 flex flex-col gap-4 shadow rounded-xl p-4">
        <h1 className="text-xl">Shipping Address</h1>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            placeholder="Full Name"
            value={address?.fullName ?? ""}
            onChange={(e) => handleAddress("fullName", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            value={address?.mobile ?? ""}
            onChange={(e) => handleAddress("mobile", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            value={address?.email ?? ""}
            onChange={(e) => handleAddress("email", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <input
            type="text"
            placeholder="Enter Complete Address"
            value={address?.addressLine1 ?? ""}
            onChange={(e) => handleAddress("addressLine1", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <input
            type="text"
            placeholder="Enter City"
            value={address?.city ?? ""}
            onChange={(e) => handleAddress("city", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
          <textarea
            placeholder="Special Delivery Notes"
            value={address?.orderNote ?? ""}
            onChange={(e) => handleAddress("orderNote", e.target.value)}
            className="shadow px-4 py-2 rounded-lg w-full focus:outline-none"
          />
        </div>
      </section>

      <div className="flex-1 flex flex-col gap-3">
        <section className="flex flex-col gap-3 shadow rounded-xl p-4">
          <h1 className="text-xl">Products</h1>
          <div className="flex flex-col gap-2">
            {productList?.map((item) => (
              <div key={item?.product?.id} className="flex flex-col gap-2 border-b pb-3">
                <div className="flex gap-3 items-center">
                  <img
                    className="w-10 h-10 object-cover rounded-lg"
                    src={item?.product?.featureImageBase64}
                    alt=""
                  />
                  <div className="flex-1 flex flex-col">
                    <h1 className="text-sm">{item?.product?.title}</h1>
                    <h3 className="text-green-600 font-semibold text-[10px]">
                      Rs {item?.product?.salePrice} x{" "}
                      <span className="text-gray-600">{item?.quantity}</span>
                    </h3>
                  </div>
                  <div>
                    <h3 className="text-sm">
                      Rs {item?.product?.salePrice * item?.quantity}
                    </h3>
                  </div>
                </div>

                <select
                  value={productSizes[item?.product?.id] ?? ""}
                  onChange={(e) =>
                    handleSizeChange(item?.product?.id, e.target.value)
                  }
                  className="shadow px-4 py-2 rounded-lg w-full focus:outline-none text-gray-500"
                >
                  <option value="">Select Size</option>
                  <option value="S">Small (S)</option>
                  <option value="M">Medium (M)</option>
                  <option value="L">Large (L)</option>
                  <option value="XL">Extra Large (XL)</option>
                </select>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1 mt-3 font-semibold text-sm">
            <div className="flex justify-between">
              <h1>Subtotal</h1>
              <h1>Rs {productTotal}</h1>
            </div>
            <div className="flex justify-between">
              <h1>Delivery Charges</h1>
              <h1>Rs {deliveryCharges}</h1>
            </div>
            <div className="flex justify-between border-t pt-2">
              <h1 className="text-base">Grand Total</h1>
              <h1 className="text-base">Rs {grandTotal}</h1>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 shadow rounded-xl p-4">
          <h2 className="text-xl">Payment Mode</h2>
          <div className="flex items-center gap-2 text-green-600 font-medium">
            Cash On Delivery (COD)
          </div>

          <Button
            isLoading={isLoading}
            isDisabled={isLoading}
            onClick={handlePlaceOrder}
            className="bg-black text-white"
          >
            Place Order
          </Button>
        </section>
      </div>
    </section>
  );
}
