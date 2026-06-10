import React from "react";
import { Link, useLocation } from "react-router";

const BarCrumbs = () => {
  let { pathname } = useLocation();

  let path = pathname.split("/").filter((elem) => elem !== "");

  return (
    <div className="p-2  text-blue-700 flex gap-3">
      {path.map((elem,index) => {
        return (
          <Link  key={index} to={`/${elem}`}>
            {elem.toUpperCase()}
          </Link>
        );
      })}
    </div>
  );
};

export default BarCrumbs;
