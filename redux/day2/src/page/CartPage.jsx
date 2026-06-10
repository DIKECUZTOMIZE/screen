/* eslint-disable no-unused-vars */
import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const CartPage = () => {
  let { cartItems } = useSelector((store) => store.cart);
  if (cartItems.length < 1) {
    return <h1>not items yet</h1>;
  }
  return (
    <div className="grid grid-cols-5 gap-1.5">
      {cartItems.map((elem) => {
        return <ProductCard items={elem} key={elem.id} />;
      })}
    </div>
  );
};

export default CartPage;
