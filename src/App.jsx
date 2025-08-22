import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Beranda from "./pages/Beranda";
import TentangKami from "./pages/TentangKami";
import Informasi from "./pages/Informasi";


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Beranda />} />
            <Route path="/tentang" element={<TentangKami />} />
            <Route path="/informasi" element={<Informasi />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
