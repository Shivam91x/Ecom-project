import { Routes, Route } from "react-router-dom";
import React from "react";
import Home from "../pages/Home";


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} /> */}

      {/* 404 Route */}
      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
};

export default AppRoutes;
