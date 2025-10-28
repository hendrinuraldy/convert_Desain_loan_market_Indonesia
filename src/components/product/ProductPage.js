import React, { useState } from 'react';
import {
    Star,
    Search,
    ChevronDown,
    BarChart3,
    Clock,
    RefreshCw,
    DollarSign,
    Home,
    User,
    CreditCard,
    PiggyBank,
    Building2,
    Users
} from 'lucide-react';

// ✅ Import semua logo dari folder assets
import mandiri from "../assets/logo mandiri.png";
import panin from "../assets/logo panin bank.png";
import mnc from "../assets/logo mnc bank.png";
import commonwealth from "../assets/logo bank mayapada.png";
import uob from "../assets/logo uob bank.png";
import ocbc from "../assets/logo ocbc bank.png";
import cimb from "../assets/logo cimb niaga.png";

const BankingProductList = () => {
    const [activeTab, setActiveTab] = useState('Bank');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('Kredit Pemilikan...');

    // ✅ Mapping logo agar mudah digunakan
    const logoMap = {
        mandiri,
        panin,
        mnc,
        commonwealth,
        uob,
        ocbc,
        cimb
    };

    const products = [
        {
            id: 1,
            bank: 'Mandiri',
            logo: 'mandiri',
            product: 'Bunga Special Tengah Imlek 2023',
            rating: 3.0,
            reviews: 14,
            users: 220,
            fixRate: '3.88',
            maxTenor: '12',
            loanToValue: '1',
            collateral: 'Ruko, Rukan, Rumah, Apartemen',
            target: 'Karyawan, Pengusaha',
            commission: '1'
        },
        {
            id: 2,
            bank: 'Panin Bank',
            logo: 'panin',
            product: 'Panin KPR & KPA XTRA',
            rating: 4.5,
            reviews: 89,
            users: 127,
            fixRate: '12',
            maxTenor: '12',
            loanToValue: '0.8',
            collateral: 'Rumah, Apartemen',
            target: 'Karyawan',
            commission: '0.5'
        },
        {
            id: 3,
            bank: 'MNC Bank',
            logo: 'mnc',
            product: 'MNC KPR Secondary',
            rating: 4.0,
            reviews: 67,
            users: 135,
            fixRate: '5.00',
            maxTenor: '1-12',
            loanToValue: '0.7',
            collateral: 'Rumah, Rukan, Apartemen',
            target: 'Pengusaha',
            commission: '1'
        },
        {
            id: 4,
            bank: 'Commonwealth',
            logo: 'commonwealth',
            product: 'KPR Primary',
            rating: 3.5,
            reviews: 45,
            users: 138,
            fixRate: '4.25',
            maxTenor: '1-12',
            loanToValue: '0.85',
            collateral: 'Ruko, Rukan, Rumah, Apartemen, Tanah',
            target: 'Karyawan, Profesional & Pengusaha',
            commission: '1'
        },
        {
            id: 5,
            bank: 'Commonwealth',
            logo: 'commonwealth',
            product: 'KPR Secondary',
            rating: 4.0,
            reviews: 52,
            users: 142,
            fixRate: '4.50',
            maxTenor: '1-12',
            loanToValue: '0.75',
            collateral: 'Ruko, Rukan, Rumah, Apartemen, Tanah',
            target: 'Karyawan, Profesional & Pengusaha',
            commission: '1'
        },
        {
            id: 6,
            bank: 'UOB',
            logo: 'uob',
            product: 'KPR Primary',
            rating: 3.5,
            reviews: 38,
            users: 155,
            fixRate: '3.88',
            maxTenor: '1',
            loanToValue: '0.9',
            collateral: 'Ruko, Rukan, Rumah, Apartemen',
            target: 'Karyawan, Profesional & Pengusaha',
            commission: '1'
        },
        {
            id: 7,
            bank: 'UOB',
            logo: 'uob',
            product: 'KPR Secondary',
            rating: 4.0,
            reviews: 41,
            users: 168,
            fixRate: '3.88',
            maxTenor: '1',
            loanToValue: '0.8',
            collateral: 'Ruko, Rukan, Apartemen',
            target: 'Karyawan, Profesional',
            commission: '1'
        },
        {
            id: 8,
            bank: 'OCBC Bank',
            logo: 'ocbc',
            product: 'OCBC NISP KPR Kendali',
            rating: 4.0,
            reviews: 33,
            users: 185,
            fixRate: '4.13',
            maxTenor: '12',
            loanToValue: '0.85',
            collateral: 'Ruko, Rukan, Rumah, Apartemen',
            target: 'Karyawan, Profesional & Pengusaha',
            commission: '1'
        },
        {
            id: 9,
            bank: 'CIMB Niaga',
            logo: 'cimb',
            product: 'KPR Primary',
            rating: 3.5,
            reviews: 28,
            users: 192,
            fixRate: '2.88',
            maxTenor: '1',
            loanToValue: '0.9',
            collateral: 'Ruko, Rukan, Rumah, Apartemen',
            target: 'Karyawan & Profesional',
            commission: '1'
        },
        {
            id: 10,
            bank: 'CIMB Niaga',
            logo: 'cimb',
            product: 'KPR Secondary',
            rating: 3.5,
            reviews: 31,
            users: 201,
            fixRate: '3.88',
            maxTenor: '1',
            loanToValue: '0.85',
            collateral: 'Ruko, Rukan, Rumah, Apartemen',
            target: 'Karyawan & Profesional',
            commission: '1'
        },
        {
            id: 11,
            bank: 'CIMB Niaga',
            logo: 'cimb',
            product: 'KPR Extra',
            rating: 4.0,
            reviews: 25,
            users: 215,
            fixRate: '5.00',
            maxTenor: '1',
            loanToValue: '0.9',
            collateral: 'Ruko, Rukan, Rumah, Apartemen',
            target: 'Karyawan & Profesional',
            commission: '1'
        }
    ];

    const filteredProducts = products.filter(product =>
        product.bank.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.product.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <Star
                    key={i}
                    className={`w-5 h-5 ${i <= Math.floor(rating) ? 'fill-blue-500 text-blue-500' : 'fill-gray-300 text-gray-300'}`}
                />
            );
        }
        return stars;
    };

    // ✅ Render logo pakai file gambar asli
    const renderLogo = (logo, bank) => {
        const image = logoMap[logo];
        return image ? (
            <img
                src={image}
                alt={bank}
                className="w-32 h-auto object-contain"
            />
        ) : (
            <span className="text-2xl">🏦</span>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Tabs */}
            <div className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-2 sm:px-4">
                    <div className="flex justify-center space-x-8 sm:space-x-16 border-b">
                        <button
                            onClick={() => setActiveTab('Bank')}
                            className={`pb-2 sm:pb-3 pt-3 sm:pt-4 px-2 sm:px-4 font-semibold text-base sm:text-lg ${activeTab === 'Bank'
                                ? 'text-blue-500 border-b-4 border-blue-500'
                                : 'text-gray-800'
                                }`}
                        >
                            Bank
                        </button>
                        <button
                            onClick={() => setActiveTab('Developer')}
                            className={`pb-2 sm:pb-3 pt-3 sm:pt-4 px-2 sm:px-4 font-semibold text-base sm:text-lg ${activeTab === 'Developer'
                                ? 'text-blue-500 border-b-4 border-blue-500'
                                : 'text-gray-800'
                                }`}
                        >
                            Developer
                        </button>
                    </div>
                </div>
            </div>

            {/* Filter Cards */}
            <div className="bg-gray-50 py-4 sm:py-6">
                <div className="max-w-7xl mx-auto px-3 sm:px-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 mb-4 sm:mb-6">
                        <button className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-5 hover:shadow-md transition-shadow flex flex-col items-center border border-gray-200">
                            <Home className="w-8 h-8 sm:w-12 md:w-14 sm:h-12 md:h-14 text-gray-400 mb-1 sm:mb-2" strokeWidth={1.5} />
                            <span className="text-gray-600 text-center text-xs sm:text-sm leading-tight">KPR dan Multiguna</span>
                        </button>
                        <button className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-5 hover:shadow-md transition-shadow flex flex-col items-center border border-gray-200">
                            <User className="w-8 h-8 sm:w-12 md:w-14 sm:h-12 md:h-14 text-gray-400 mb-1 sm:mb-2" strokeWidth={1.5} />
                            <span className="text-gray-600 text-center text-xs sm:text-sm leading-tight">Refinancing</span>
                        </button>
                        <button className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-5 hover:shadow-md transition-shadow flex flex-col items-center border border-gray-200">
                            <CreditCard className="w-8 h-8 sm:w-12 md:w-14 sm:h-12 md:h-14 text-gray-400 mb-1 sm:mb-2" strokeWidth={1.5} />
                            <span className="text-gray-600 text-center text-xs sm:text-sm leading-tight">Kredit Modal Usaha dan Investasi</span>
                        </button>
                        <button className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-5 hover:shadow-md transition-shadow flex flex-col items-center border border-gray-200">
                            <PiggyBank className="w-8 h-8 sm:w-12 md:w-14 sm:h-12 md:h-14 text-gray-400 mb-1 sm:mb-2" strokeWidth={1.5} />
                            <span className="text-gray-600 text-center text-xs sm:text-sm leading-tight">Deposito</span>
                        </button>
                        <button className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-5 hover:shadow-md transition-shadow flex flex-col items-center border border-gray-200 col-span-2 sm:col-span-1">
                            <Building2 className="w-8 h-8 sm:w-12 md:w-14 sm:h-12 md:h-14 text-gray-400 mb-1 sm:mb-2" strokeWidth={1.5} />
                            <span className="text-gray-600 text-center text-xs sm:text-sm leading-tight">Take Over dan Bridging Loan</span>
                        </button>
                    </div>

                    {/* Search and Action Bar */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2 sm:gap-3 mb-4 sm:mb-6">
                        <div className="sm:col-span-2 lg:col-span-4 relative">
                            <input
                                type="text"
                                placeholder="Cari berdasarkan nama"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-4 sm:pl-5 pr-10 sm:pr-12 py-2.5 sm:py-3.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 text-sm sm:text-base text-gray-700 bg-white"
                            />
                            <Search className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-cyan-500 w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="sm:col-span-2 lg:col-span-3">
                            <button className="w-full flex items-center justify-between px-4 sm:px-5 py-2.5 sm:py-3.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                                <span className="text-sm sm:text-base text-gray-700">Kredit Pemilikan...</span>
                                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                            </button>
                        </div>
                        <div className="sm:col-span-1 lg:col-span-2">
                            <button className="w-full flex items-center justify-center space-x-2 px-4 sm:px-5 py-2.5 sm:py-3.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                                <span className="text-gray-700 text-base sm:text-lg">⇅</span>
                                <span className="text-sm sm:text-base text-gray-700">Sort</span>
                            </button>
                        </div>
                        <div className="sm:col-span-1 lg:col-span-3">
                            <button className="w-full flex items-center justify-center space-x-2 px-4 sm:px-5 py-2.5 sm:py-3.5 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 font-medium text-sm sm:text-base">
                                <span className="text-lg sm:text-xl">+</span>
                                <span>Tambah Product</span>
                            </button>
                        </div>
                    </div>

                    {/* Product Cards */}
                    <div className="space-y-3 sm:space-y-4">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
                                <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
                                    {/* Left Section - Logo and Stats */}
                                    <div className="flex flex-col items-center w-full sm:w-64 flex-shrink-0 sm:border-r border-gray-200 sm:pr-8 pb-4 sm:pb-0 border-b sm:border-b-0">
                                        <div className="mb-4 sm:mb-6 flex items-center justify-center h-16">
                                            {renderLogo(product.logo, product.bank)}
                                        </div>

                                        {/* Rating and Users */}
                                        <div className="flex items-center w-full border-t border-gray-200 pt-4">
                                            <div className="flex-1 text-center border-r border-gray-200 pr-4">
                                                <div className="text-gray-600 text-sm mb-2">Rating :</div>
                                                <div className="flex justify-center space-x-1 mb-2">
                                                    {renderStars(product.rating)}
                                                </div>
                                                <div className="text-sm font-semibold text-gray-800">{product.reviews} Reviews</div>
                                            </div>

                                            <div className="flex-1 text-center pl-4">
                                                <div className="text-gray-600 text-sm mb-2">User :</div>
                                                <div className="text-3xl font-bold text-gray-800">{product.users}</div>
                                                <div className="text-xs text-gray-500 mt-1">Users yearly</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Section - Product Details */}
                                    <div className="flex-1 min-w-0 w-full">
                                        <div className="flex flex-col sm:flex-row items-start justify-between mb-4 sm:mb-6 gap-3">
                                            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-800 flex-1 sm:mr-4">
                                                {product.bank} <span className="text-blue-500">{product.product}</span>
                                            </h3>
                                            <button className="w-full sm:w-auto px-8 sm:px-10 lg:px-12 py-2.5 sm:py-3 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-lg hover:from-blue-500 hover:to-blue-600 font-medium text-sm sm:text-base shadow-md flex-shrink-0">
                                                Detail
                                            </button>
                                        </div>

                                        {/* Details */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 lg:gap-x-12 gap-y-3 sm:gap-y-4">
                                            <div className="space-y-3 sm:space-y-4">
                                                <div className="flex items-center space-x-2 sm:space-x-3">
                                                    <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                                                    <span className="text-xs sm:text-sm text-gray-600">
                                                        Fix Rate: <span className="font-semibold text-gray-800">{product.fixRate}</span>
                                                    </span>
                                                </div>
                                                <div className="flex items-center space-x-2 sm:space-x-3">
                                                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                                                    <span className="text-xs sm:text-sm text-gray-600">
                                                        Max Tenor: <span className="font-semibold text-gray-800">{product.maxTenor}</span>
                                                    </span>
                                                </div>
                                                <div className="flex items-center space-x-2 sm:space-x-3">
                                                    <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                                                    <span className="text-xs sm:text-sm text-gray-600">
                                                        Loan to Value: <span className="font-semibold text-gray-800">{product.loanToValue}</span>
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="space-y-3 sm:space-y-4">
                                                <div className="flex items-center space-x-2 sm:space-x-3">
                                                    <Users className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                                                    <span className="text-xs sm:text-sm text-gray-600">
                                                        Target: <span className="font-semibold text-gray-800">{product.target}</span>
                                                    </span>
                                                </div>
                                                <div className="flex items-center space-x-2 sm:space-x-3">
                                                    <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" />
                                                    <span className="text-xs sm:text-sm text-gray-600">
                                                        Komisi: <span className="font-semibold text-gray-800">{product.commission}</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BankingProductList;