import React from "react";
import { useProducts } from "../context/ContextAPI";
import { toast } from "react-toastify";

const ProductCard = ({ products, qnt }) => {
 
  let { cartItems, productCart,increment,decrement } = useProducts();

  let isCartAdd = cartItems.find((elem) => elem.id === products.id);

  return (
    <div className="max-w-xs rounded-xl overflow-hidden h-100 border border-gray-200 bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Products Image */}
      <div className="h-52 overflow-hidden bg-gray-100 flex items-center justify-center">
        <img
          src={products?.image}
          // alt={products.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Products Info */}
      <div className="p-4">
        <p className="text-sm text-indigo-600 font-medium">
          {products.category}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-gray-800 line-clamp-2">
          {products.title}
        </h3>
        <p className="mt-1 text-gray-600">${products.price}</p>
      </div>

      {/* Add to Cart Button */}
      <div className="p-4 pt-0">
        {isCartAdd ? (
          <div className="flex gap-5 p-3">
            <p onClick={()=>decrement(products.id)}>-</p>
            <p>{qnt.qnt}</p>
            <p onClick={()=>increment(products.id)}>+</p>
          </div>
        ) : (
          <button
            onClick={() => {
              toast.success("Successfully cart add");
              return productCart(products);
            }}
            className="w-full py-2 px-4 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
