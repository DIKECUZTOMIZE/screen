import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";
import { useProducts } from "../context/ContextAPI";

const Home = () => {
  const [products, setProducts] = useState([]);
  let { cartItems } = useProducts();

  let productsList = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log(error, "network error");
    }
  };

  useEffect(() => {
    if (products) {
      productsList();
    }
  }, []);

  return (
    <div className="bg-black h-screen p-10 grid grid-cols-5 gap-10">
      {products.map((elem) => {
    
        let productQnt = cartItems?.find((val) => val.id === elem.id);
        return <ProductCard products={elem} key={elem.id} qnt={productQnt} />;
      })}
    </div>
  );
};

export default Home;
