import React from "react";
import { Routes, Route } from "react-router";
import Home from "../Screen/Home";
import Cart from "../Screen/Cart";
import Products from "../Screen/Products";
import Contact from "../Screen/Contact";
import ProductDetails from "../Screen/ProductDetails";
import Auth from "../Screen/Auth";
import Login from "../Components/Login";
import Register from "../Components/Register";

const AppRouter = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/productDetails/:id" element={<ProductDetails />} />

        <Route path="/auth" element={<Auth />}>
          <Route index path="" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
      </Routes>
    </div>
  );
};

export default AppRouter;
