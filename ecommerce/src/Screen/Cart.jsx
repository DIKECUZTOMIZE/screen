// pages/Cart.jsx

import { useContext } from "react";
import { MyStore } from "../Context/ContextApi";
import { useNavigate } from "react-router";

const Cart = () => {
  let navigate = useNavigate();

  let { cartItems } = useContext(MyStore);

  return (
    <div className="bg-gray-100 min-h-screen p-10 flex flex-col gap-2">
      {cartItems.map((elem) => {
        return (
          <div
            onClick={() => navigate(`/productDetails/${elem.id}`)}
            className="max-w-6xl mx-auto grid grid-cols-3 gap-8"
          >
            {/* LEFT - CART ITEMS */}
            <div className="col-span-2 bg-white p-6 rounded-2xl shadow-md">
              <h1 className="text-2xl font-bold mb-6">
                {elem.availabilityStatus}
              </h1>

              {/* Item */}
              <div className="flex items-center justify-between border-b pb-4 mb-4">
                <div className="flex gap-4 items-center">
                  <img
                    src={elem.images}
                    className="w-20 h-20 rounded object-cover"
                  />

                  <div>
                    <h2 className="font-semibold">{elem.title}</h2>
                    <p className="text-gray-500 text-sm">Size: M</p>
                    <p className="text-gray-500 text-sm">Color: Black</p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-2">
                  <button className="px-2 bg-gray-200 rounded">-</button>
                  <span>1</span>
                  <button className="px-2 bg-gray-200 rounded">+</button>
                </div>

                {/* Price */}
                <div className="text-right">
                  <p className="font-bold">₹799</p>
                  <button className="text-red-500 text-sm hover:underline">
                    Remove
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT - SUMMARY */}
            <div className="bg-white p-6 rounded-2xl shadow-md h-fit">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>

              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>₹2298</span>
              </div>

              <div className="flex justify-between mb-2">
                <span>Delivery</span>
                <span className="text-green-600">Free</span>
              </div>

              <div className="flex justify-between font-bold text-lg mt-4">
                <span>Total</span>
                <span>₹2298</span>
              </div>

              <button className="w-full bg-black text-white py-2 mt-6 rounded hover:bg-gray-800 transition">
                Checkout
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Cart;
