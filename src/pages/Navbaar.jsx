import React from "react";
import { NavLink } from "react-router-dom";

const Navbaar = () => {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded transition ${
      isActive
        ? "bg-white text-black"
        : "text-gray-300 hover:bg-gray-700"
    }`;

  return (
    <aside className="h-screen w-64 bg-gray-900 text-white p-4 flex flex-col">
      <h1 className="text-xl font-bold mb-1">Ecom</h1>
      <h2 className="text-sm text-gray-400 mb-6">gg@gmail.com</h2>

      <nav className="flex flex-col gap-3">
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>

        <NavLink to="/products" className={linkClass}>
          Products
        </NavLink>

        <NavLink to="/users" className={linkClass}>
          Users
        </NavLink>
      </nav>

      <button className="mt-auto bg-white text-black px-4 py-2 rounded-md">
        Logout
      </button>
    </aside>
  );
};

export default Navbaar;
