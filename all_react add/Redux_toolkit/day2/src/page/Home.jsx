import React, { useEffect, useState } from "react";
import { axiosInstance } from "../axiosInstance/axiosInstance";
import ProductsCard from "../components/ProductsCard";

const Home = () => {

  const [productsList, setProductsList] = useState([])
  useEffect(() => {
    (async () => {
      try {
        let res = await axiosInstance("/products");
        setProductsList(res.data)
      } catch (error) {
        console.log("error api product list", error);
      }
    })();
  }, []);

  return <div  className="py-4 px-4 min-h-full bg-gray-700 grid grid-cols-5 gap-5" >
    {
      productsList.map((elem)=>{
        return <ProductsCard key={elem.id} product={elem}/>
      })
    }
  </div>;
};

export default Home;
