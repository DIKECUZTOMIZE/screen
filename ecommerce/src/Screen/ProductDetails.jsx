// pages/ProductDetails.jsx

import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";
import { MyStore } from "../Context/ContextApi";

const ProductDetails = () => {
  let details = useParams();
  let id = details.id;
  let [cartDetails, setCartDetails] = useState({});
  let { cartItems,setCartItems } = useContext(MyStore);


  useEffect(() => {
    if (id) {
      (async () => {
        try {
          let res = await axios.get(`https://dummyjson.com/products/${id}`);
          setCartDetails(res.data);
        } catch (error) {
          console.log(error, "Single Product Check....");
        }
      })();
    }
  }, [id]);

  const cartHandle = () => {
    setCartItems((prev)=>[...prev,{...cartDetails}])
    console.log(cartItems)
  };


  const minusCountHandle=()=>{
    let updatedCart= cartItems.filter((elem)=> elem.quantity > 0)
    setCartItems(updatedCart)
    }

  const pluseCountHandle=()=>{

  }


  let isCartAdd =cartItems.find((elem)=>elem.id==cartDetails.id)
  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-8 grid grid-cols-2 gap-10">
        {/* LEFT SIDE - IMAGES */}
        <div className="flex flex-col gap-4">
          {/* Main Image */}
          <img
            src={cartDetails.images}
            className="w-full h-100 object-cover rounded-xl"
          />

          {/* Small Images */}
          <div className="flex gap-3">
            <img
              src={cartDetails.images}
              className="w-20 h-20 rounded cursor-pointer border hover:border-black"
            />
            <img
              src={cartDetails.images}
              className="w-20 h-20 rounded cursor-pointer border hover:border-black"
            />
            <img
              src={cartDetails.images}
              className="w-20 h-20 rounded cursor-pointer border hover:border-black"
            />
          </div>
        </div>

        {/* RIGHT SIDE - DETAILS */}
        <div className="flex flex-col gap-5">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800">
            {cartDetails.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="text-yellow-400 text-lg">⭐⭐⭐⭐☆</div>
            <span className="text-gray-500 text-sm">(120 reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-black">
              ₹{cartDetails.price}
            </span>
            <span className="line-through text-gray-400">₹1299</span>
            <span className="text-green-600 font-semibold">30% OFF</span>
          </div>

          {/* Description */}
          <p className="text-gray-600">{cartDetails.description}</p>

          {/* Size Selection */}
          <div>
            <h3 className="font-semibold mb-2">Select Size</h3>
            <div className="flex gap-3">
              <button className="border px-4 py-1 rounded hover:bg-black hover:text-white">
                S
              </button>
              <button className="border px-4 py-1 rounded hover:bg-black hover:text-white">
                M
              </button>
              <button className="border px-4 py-1 rounded hover:bg-black hover:text-white">
                L
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">

        {isCartAdd ? (
          <div className="flex gap-5">
            <p onClick={minusCountHandle}>-</p>
            <p>1</p>
            <p onClick={pluseCountHandle}>+</p>
          </div>
        ) : (
          <button
              onClick={cartHandle}
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>
        )}
          

            <button className="border px-6 py-2 rounded hover:bg-red-500 hover:text-white transition">
              Remove
            </button>
          </div>

          {/* Extra Info */}
          <div className="text-sm text-gray-500 mt-4 space-y-1">
            <p>✔ Free Delivery Available</p>
            <p>✔ 7 Days Replacement</p>
            <p>✔ Secure Payment</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
