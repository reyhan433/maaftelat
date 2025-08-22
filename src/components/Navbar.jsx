import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div className="flex justify-center gap-4 p-6 bg-gray-200">
      <NavLink
        to="/"
        className="px-6 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600"
      >
        Beranda
      </NavLink>
      <NavLink
        to="/tentang"
        className="px-6 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600"
      >
        Tentang Kami
      </NavLink>
      <NavLink
        to="/informasi"
        className="px-6 py-2 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600"
      >
        Informasi
      </NavLink>
    </div>
  );
}

export default Navbar;
