import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbaar from "../pages/Navbaar";
import Home from "../pages/Home";
import Product from "../pages/Product";
import Users from "../pages/Users";

const AppRouters = () => {
  return (
    <div className="h-screen w-screen flex bg-black text-white overflow-hidden">
      <Navbaar />

      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Product />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </main>
    </div>
  );
};

export default AppRouters;
