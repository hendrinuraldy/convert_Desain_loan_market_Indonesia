import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/inc/Sidebar.js";
import Navbar from "./components/inc/Navbar.js";
import Dashboard from "./components/dashboard/dashboardHome.js";
import ProductPage from "./components/product/ProductPage.js";
import BankProductDetail from "./components/product/bankProductDetail.js";
import EditBankProduct from "./components/product/editBank.js";
import BankProductSelection from "./components/product/editAplikasi.js";
import AlamatForm from "./components/product/EditAplikasiAlamat.js";
import UploadDokumen from "./components/product/editAplikasiDocument.js";

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex flex-col flex-1 ml-0 md:ml-52 w-full min-h-screen">
          {/* ✅ Navbar selalu tampil di atas */}
          <Navbar />

          {/* ✅ Page Content — hilangkan padding berlebihan */}
          <main className="flex-1 p-4 md:p-6 bg-gray-50">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/product" element={<ProductPage />} />
              <Route path="/bankProductDetail" element={<BankProductDetail />} />
              <Route path="/editBank" element={<EditBankProduct />} />
              <Route path="/editAplikasi" element={<BankProductSelection />} />
              <Route path="/editAplikasiAlamat" element={<AlamatForm />} />
              <Route path="/editAplikasiDocument" element={<UploadDokumen />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
