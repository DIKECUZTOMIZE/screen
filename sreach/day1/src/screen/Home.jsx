import React, { useContext } from "react";
import Cards from "../components/Card";
import { useProducts } from "../hook/useProducts";
import { MyStore } from "../context/contextProvider";

const Home = () => {
  let { data } = useProducts();
  let { filterItem } = useContext(MyStore);

  // filter ki under jo sis milta hei isko rkhana ya nhi rkhna  up ki hisab se hoba
  // jo match hua isko rakhan hetu if ki under condtion true kia or true wala sahiye ya false wala sahiye ihi kam hota hei
  // jese ham  search ki under lagya S or is S ki hisb se  milne wala sahiye  tow sis hota hei ,
  // ham manlu S serach wala shiye or  jo nhi mila usko hata do ishi kam hei idhar
  //  isko retrun karna hei true kia tu  rhega up ki condition ki hisab se  or flase kia tu condition ki hisape se hoga retrun
  // or iye kam hogya tu last  or ek retrun dena parta hei bhut jururi hei
  const filterData = data?.filter((item) => {
    if (
      filterItem.search &&
      !item.title.toLowerCase().startsWith(filterItem.search.toLowerCase())
    ){
      return false
    }
      if (item.price >= Number(filterItem.price)) {
        return false;
      }

    return true;
  });

  return (
    <div className="grid grid-cols-5 gap-4 p-4 ">
      {filterData?.map((elem) => {
        return <Cards key={elem.id} item={elem} />;
      })}
    </div>
  );
};

export default Home;
