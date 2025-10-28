import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpg";
import {
    LayoutDashboard,
    Phone,
    FileText,
    Package,
    Banknote,
    Activity,
    HelpCircle,
    Layers,
    Megaphone,
    MessageCircle,
    ChevronDown,
    ChevronUp,
    PlusCircle,
    List,
    Tag,
    Menu,
    X,
} from "lucide-react";

export default function Sidebar() {
    const [isProductOpen, setIsProductOpen] = useState(false);
    const [isWhatsappOpen, setIsWhatsappOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/" },
        { name: "Contact", icon: <Phone size={20} />, path: "/contact" },
        { name: "Loan", icon: <FileText size={20} />, path: "/loan" },
        {
            name: "Product",
            icon: <Package size={20} />,
            hasDropdown: true,
            subItems: [
                { name: "Bank Product", path: "/product" },
                { name: "Product", path: "/bankProductDetail" },
                { name: "Category Product", path: "/category-product" },
                { name: "Edit Aplication", path: "/editAplikasi" }
            ],
        },
        { name: "Bank", icon: <Banknote size={20} />, path: "/bank" },
        { name: "Credit Scoring", icon: <Activity size={20} />, path: "/credit-scoring" },
        { name: "FAQ's", icon: <HelpCircle size={20} />, path: "/faqs" },
        { name: "Pipeline", icon: <Layers size={20} />, path: "/pipeline" },
        { name: "Pipeline Developer", icon: <Layers size={20} />, path: "/pipeline-developer" },
        { name: "Marketing Tools", icon: <Megaphone size={20} />, path: "/marketing-tools" },
    ];

    // Check if current path matches menu item
    const isActive = (path) => {
        return location.pathname === path;
    };

    // Check if any submenu is active
    const isParentActive = (subItems) => {
        return subItems?.some(sub => location.pathname === sub.path);
    };

    // Auto-open Product dropdown if on product page
    useEffect(() => {
        const productPaths = ["/product", "/bankProductDetail", "/category-product", "ediAplikasi"];
        if (productPaths.includes(location.pathname)) {
            setIsProductOpen(true);
        }
    }, [location.pathname]);

    const handleMenuClick = (path) => {
        if (path) {
            navigate(path);
            setIsMobileMenuOpen(false); // Close mobile menu after navigation
        }
    };

    // Close mobile menu when screen size changes to desktop
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const SidebarContent = () => (
        <>
            {/* Logo */}
            <div className="flex justify-center flex-shrink-0">
                <img
                    src={logo}
                    alt="Loan Market"
                    className="w-20 h-20 object-cover rounded-sm"
                />
            </div>

            {/* Menu - dengan scroll */}
            <nav className="flex-1 px-4 pb-4 overflow-y-auto">
                {menuItems.map((item, index) => (
                    <div key={index}>
                        <button
                            onClick={() => {
                                if (item.hasDropdown) {
                                    setIsProductOpen(!isProductOpen);
                                } else {
                                    handleMenuClick(item.path);
                                }
                            }}
                            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-all text-sm ${isActive(item.path) || isParentActive(item.subItems)
                                ? "bg-cyan-500 text-white"
                                : "text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            <span className={isActive(item.path) || isParentActive(item.subItems) ? "text-white" : "text-gray-600"}>
                                {item.icon}
                            </span>
                            <span className="flex-1 text-left">{item.name}</span>
                            {item.hasDropdown && (
                                <span className={isActive(item.path) || isParentActive(item.subItems) ? "text-white" : "text-gray-400"}>
                                    {isProductOpen ? (
                                        <ChevronUp size={16} />
                                    ) : (
                                        <ChevronDown size={16} />
                                    )}
                                </span>
                            )}
                        </button>

                        {/* Submenu Product */}
                        {item.subItems && isProductOpen && (
                            <div className="ml-8 mt-1 space-y-1 mb-1">
                                {item.subItems.map((sub, subIndex) => (
                                    <button
                                        key={subIndex}
                                        onClick={() => handleMenuClick(sub.path)}
                                        className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm transition-all ${isActive(sub.path)
                                            ? "bg-cyan-100 text-cyan-700"
                                            : "text-gray-600 hover:bg-gray-100"
                                            }`}
                                    >
                                        <span className={isActive(sub.path) ? "text-cyan-700" : "text-gray-500"}>
                                            {sub.icon}
                                        </span>
                                        <span className="text-left flex-1">{sub.name}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}

                {/* Whatsapp with dropdown */}
                <button
                    onClick={() => setIsWhatsappOpen(!isWhatsappOpen)}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg transition-all text-sm text-gray-700 hover:bg-gray-100 mt-1"
                >
                    <MessageCircle size={20} className="text-gray-600" />
                    <span className="flex-1 text-left">Whatsapp</span>
                    <span className="text-gray-400">
                        {isWhatsappOpen ? (
                            <ChevronUp size={16} />
                        ) : (
                            <ChevronDown size={16} />
                        )}
                    </span>
                </button>
            </nav>
        </>
    );

    return (
        <>
            {/* Mobile Menu Button - Only visible when menu is closed */}
            {!isMobileMenuOpen && (
                <button
                    onClick={() => setIsMobileMenuOpen(true)}
                    className="md:hidden fixed top-4 left-4 z-50 bg-cyan-500 text-white p-3 rounded-lg shadow-lg hover:bg-cyan-600 transition-colors"
                >
                    <Menu size={24} />
                </button>
            )}

            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Desktop Sidebar */}
            <div className="hidden md:flex w-52 bg-white shadow-lg flex-col h-screen fixed left-0 top-0 z-40">
                <SidebarContent />
            </div>

            {/* Mobile Sidebar */}
            {isMobileMenuOpen && (
                <div className="md:hidden fixed left-0 top-0 h-screen w-64 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out">
                    {/* Close Button Inside Sidebar */}
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="absolute top-4 right-4 text-gray-600 hover:text-gray-800 z-50"
                    >
                        <X size={24} />
                    </button>
                    <SidebarContent />
                </div>
            )}
        </>
    );
}