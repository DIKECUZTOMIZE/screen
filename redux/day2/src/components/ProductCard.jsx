import { Heart } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../features/cartSlice";
import { useLocation } from "react-router";
import { toast } from "react-toastify";

export default function ProductCard({ items, qnt }) {
  let { pathname } = useLocation();
  let dispatch = useDispatch();
  return (
    <>
      {/* <div>
 
      <img src={items?.image} alt="" />
    </div> */}

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group">
        {/* Image */}
        <div className="relative overflow-hidden">
          <img
            src={items?.image}
            className="w-full h-52 object-cover group-hover:scale-105 transition duration-300"
          />

          {/* Wishlist */}
          <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-gray-100">
            <Heart size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col gap-2">
          <h3 className="text-lg font-semibold line-clamp-1">{items.title}</h3>

          <p className="text-sm text-gray-500 line-clamp-2">
            {items.description}
          </p>

          {/* Price + Rating */}
          <div className="flex items-center justify-between mt-2">
            <span className="text-xl font-bold text-green-600">
              ₹{items.price}
            </span>

            <span className="text-sm bg-yellow-100 text-yellow-700 px-2 py-1 rounded">
              ⭐ {items.rating.rate}
            </span>
          </div>

          {/* Button */}
          {pathname === "/cart" ? (
            <div className="flex justify-between p-2 items-center">
              <p>Quantity-1</p>
              <button
                onClick={() => dispatch(removeFromCart())}
                className="mt-3 p-2 bg-red-700 text-white py-2 rounded-xl hover:bg-gray-800 transition"
              >
                Remove Cart
              </button>
            </div>
          ) : (
            <div className="flex justify-between p-2">
              {qnt ? (
                <div className="flex gap-1">
                  <p onClick={()=>dispatch(addToCart(items.id))} className="p-2 bg-red-700">-</p>
                  <p  className="bg-gray-400 p-2 w-10 text-center">{qnt.qnt}</p>
                  <p onClick={()=>console.log('+')} className="p-2 bg-green-700" >+</p>
                </div>
              ) : (
                <button
                  onClick={() => {
                    dispatch(addToCart(items));
                    toast.success("Successfully Add to cart");
                  }}
                  className="mt-3 p-2 bg-green-700 text-white py-2 rounded-xl hover:bg-gray-800 transition"
                >
                  Add to cart
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
