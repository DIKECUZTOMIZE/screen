import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const Details = () => {
  const [singleProducts, setSingleProducts] = useState(null);
  let { id } = useParams();

  useEffect(() => {
    if (id) {
      (async () => {
        try {
          let res = await axios.get(`https://fakestoreapi.com/products/${id}`);
          setSingleProducts(res.data);
        } catch (error) {
          console.log("error single api", error);
        }
      })();
    }
  }, [id]);

  // 🔄 Loading state
  if (!singleProducts) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full grid md:grid-cols-2 gap-10 p-8">
        {/* Image Section */}
        <div className="flex items-center justify-center bg-gray-50 rounded-2xl p-6">
          <img
            src={singleProducts.image}
            alt={singleProducts.title}
            className="h-80 object-contain hover:scale-105 transition duration-300"
          />
        </div>

        {/* Details Section */}
        <div className="space-y-5">
          {/* Category */}
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            {singleProducts.category}
          </p>

          {/* Title */}
          <h2 className="text-3xl font-bold text-gray-800 leading-snug">
            {singleProducts.title}
          </h2>

          {/* Price */}
          <p className="text-3xl text-blue-600 font-bold">
            ${singleProducts.price}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2 text-yellow-500">
            ⭐ {singleProducts.rating?.rate}
            <span className="text-gray-500 text-sm">
              ({singleProducts.rating?.count} reviews)
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed">
            {singleProducts.description}
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button className="flex-1 bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition font-medium">
              Add to Cart
            </button>

            <button className="flex-1 border py-3 rounded-xl hover:bg-gray-100 transition font-medium">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
