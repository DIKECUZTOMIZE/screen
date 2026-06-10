import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { cartClick } from "../productSlice/productsSlice";

const ProductsCard = ({ product }) => {
  let disPatch = useDispatch();
  let { cart } = useSelector((store) => store.cart);

  let navigate = useNavigate();
  return (
    <div className=" bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      {/* Image */}

      <img
        onClick={() => navigate(`/details/${product.id}`)}
        src={product?.image}
        alt={product?.title}
        className="w-full h-48 object-contain p-4"
      />

      {/* Content */}
      <div className="p-4 space-y-2">
        {/* Category */}
        <p className="text-xs text-gray-400 uppercase">{product?.category}</p>

        {/* Title */}
        <h3 className="text-lg font-semibold line-clamp-1">{product?.title}</h3>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-2">
          {product?.description}
        </p>

        {/* Price + Rating */}
        <div className="flex items-center justify-between mt-3">
          <span className="text-blue-600 font-bold text-lg">
            ${product?.price}
          </span>

          <span className="text-yellow-500 text-sm">
            ⭐ {product?.rating?.rate}
          </span>
        </div>

        {/* Button */}

        {cart ? (
          <div>

            <p>-</p>
            <p>1</p>
            <p>+</p>
          </div>
        ) : (
          <button
            onClick={() => disPatch(cartClick(product))}
            className="w-full mt-3 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductsCard;
