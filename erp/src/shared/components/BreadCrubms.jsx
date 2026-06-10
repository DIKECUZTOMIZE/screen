import React from "react";
import { Link, useLocation } from "react-router";

const BreadCrubms = () => {
  let { pathname } = useLocation();
  let path = pathname.split("/").filter((elem) => elem);
  // console.log(path);
  return (
    <>
      <div className=" flex gap-2">
        {path.map((elem,index) => {
          return <Link key={index} className="text-blue-700" to={`/${elem}`}>{elem.toUpperCase()} </Link>;
        })}
      </div>
    </>
  );
};

export default BreadCrubms;
