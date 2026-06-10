import React, { useContext, useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
import axios from "axios";
import { MyStore } from "../Context/ContextApi";

const Home = () => {
  let [productList, setProductList] = useState([]);
  let [isLoading, setIsLoading] = useState(false);

  let { cartItems } = useContext(MyStore);
  useEffect(() => {
    (async () => {
      try {
        let res = await axios.get("https://dummyjson.com/products");
        // console.log(res.data.products);
        setProductList(res.data.products);

        setIsLoading(false);
      } catch (error) {
        console.log(error, "check error");
      }
    })();

    setIsLoading(true);
  }, []);
  if (isLoading === true) return <p>Loading.....</p>;
  return (
    <div className="bg-gray-800">
      <div className="grid grid-cols-[1fr_1fr_1fr_1fr_1fr] gap-5 border border-white p-10">
        {productList.map((elem) => {
          let productsQnt = cartItems.find((val) => val.id === elem.id);
          return (
            <ProductCard
              key={elem.id}
              product={elem}
              productsQnt={productsQnt?.qnt}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Home;
