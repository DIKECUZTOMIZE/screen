import { useContext } from "react";
import { useNavigate } from "react-router";
import { MyStore } from "../Context/ContextApi";

const ProductCard = ({ product, productsQnt }) => {
  let { cartItems, cartHandle, qntIncrementHandle, qntDecrementHandle } =
    useContext(MyStore);

  let navigate = useNavigate();

  // jab ham click karega ek hi com ponent card call hoga tab whos component ka product object hi melega na
  // iski under ek ek card /components hei , so jab click kia  ek components ka data woh products
  // jada load paarega so ham context lekar gaya iaye code
  // const cartHandle = () => {
  //   setCartItems((prev) => [...prev, {...product,qty:1}]);
  // }

  let isCartAdd = cartItems.find((elem) => elem.id === product.id);

  return (
    <div className="bg-gray-200 rounded w-64">
      <div
        onClick={() => navigate(`/productDetails/${product.id}`)}
        className="w-full bg-gray-200   rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition duration-300"
      >
        {/* Image */}
        <div className="relative">
          <img
            src={product?.images[0]}
            alt="product"
            className="h-48 w-full object-cover"
          />

          {/* Discount Badge */}
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            -20%
          </span>
        </div>

        {/* Content */}
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {product.brand}
          </h2>

          <p className="text-gray-900 text-sm mt-1">{product.category}</p>

          {/* Price */}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xl font-bold text-black">
              ₹{product.price}
            </span>
            <span className="text-sm line-through text-gray-900">₹999</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-5 mt-2 p-1">
        {isCartAdd ? (
          <div className="flex gap-5">
            <p onClick={() => qntDecrementHandle(product.id)}>-</p>
            <p>{productsQnt}</p>
            <p onClick={() => qntIncrementHandle(product.id)}>+</p>
          </div>
        ) : (
          <button
            onClick={() => cartHandle(product)}
            className="bg-green-500 px-3 py-1 rounded text-white hover:bg-green-600 transition"
          >
            Add
          </button>
        )}

        <button className="bg-red-500 px-3 py-1 rounded text-white hover:bg-red-600 transition">
          Remove
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
