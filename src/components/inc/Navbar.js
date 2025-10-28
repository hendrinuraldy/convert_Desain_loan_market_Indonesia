import React from "react";
import { Bell } from "lucide-react";
import { useLocation } from "react-router-dom";

const Header = () => {
    const location = useLocation();

    // Map route ke judul yang sesuai
    const pageTitles = {
        "/": "Dashboard",
        "/product": "Product",
        "/bankProductDetail": "Bank Product Detail",
        "/editBank": "Edit Bank",
        "/editAplikasi": "Edit Application",
        "/editAplikasiAlamat": "Edit Application - Alamat",
        "/editAplikasiDocument": "Edit Application - Document"
    };

    // Dapatkan judul berdasarkan path saat ini
    const pageTitle = pageTitles[location.pathname] || "Page";

    return (
        <header className="flex justify-between items-center bg-white p-4 shadow-sm sticky top-0 z-30">
            <h2 className="text-lg font-semibold text-gray-800">{pageTitle}</h2>

            <div className="flex items-center gap-4">
                <Bell className="text-gray-600 w-5 h-5" />
                <div className="flex items-center gap-2">
                    <span className="text-gray-700 font-medium">YOHANNES AFFANDY</span>
                    <img
                        src="https://i.pravatar.cc/40"
                        alt="User"
                        className="w-8 h-8 rounded-full"
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
