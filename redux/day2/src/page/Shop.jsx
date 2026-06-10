/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { axiosInstance } from "../config/axiosInstance";
import ProductCard from "../components/ProductCard";
import { useSelector } from "react-redux";

const Shop = () => {
  let [products, setProducts] = useState([]);
  let { cartItems } = useSelector((store) => store.cart);
 
  useEffect(() => {
    (async () => {
      try {
        let res = await axiosInstance.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.log("Error in product APi", error);
      }
    })();
  }, []);
  return (
    <div>
      Shop
      <div className="grid grid-cols-5 gap-2 ">
        {products.map((elem) => {
          let qnt=cartItems.find(val=>val.id=== elem.id)
          return <ProductCard key={elem.id} items={elem} qnt={qnt} />;
        })}
      </div>
    </div>
  );
};

export default Shop;
