import React from 'react';
import { ArrowLeft, Bell, ChevronDown, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BankProductDetail = () => {
    const navigate = useNavigate();

    const productData = {
        bank: 'Mandiri',
        namaProduct: 'Bunga Special Tengah Imlek 2023',
        jaminan: 'Ruko, Rukan, Rumah, Apartemen',
        targetMarket: 'Karyawan, Pengusaha',
        komisi: '1 %',
        appraisal: '1 %',
        floating: '1 %',
        loanToValue: '1 %',
        penaltyFee: '-',
        interestRate: '3.65 %',
        fixRatePercent: '3.88 %',
        fixRateYear: '3',
        maxTenor: '12',
        keterangan: 'Mandiri KPR adalah kredit pemilikan rumah (KPR) bank mandiri yang diberikan secara perseorangan untuk membeli rumah tinggal/rumah/rukan/ruko/apartemen, baik masih developer atau tidak.',
        url: 'null'
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}


            {/* Content */}
            <div className="p-6">
                {/* Back Button and Actions */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center space-x-2 text-cyan-500 hover:text-cyan-600 font-medium"
                    >
                        <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
                            <ArrowLeft size={20} className="text-white" />
                        </div>
                        <span className="text-base">Bank Product Detail</span>
                    </button>

                    <div className="flex space-x-3">
                        {/* Tombol Edit Product */}
                        <button
                            onClick={() => navigate("/editBank")}
                            className="flex items-center space-x-2 px-5 py-2.5 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 font-medium"
                        >
                            <Edit size={18} />
                            <span>Edit Product</span>
                        </button>

                        {/* Tombol Delete Product */}
                        <button className="flex items-center space-x-2 px-5 py-2.5 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium">
                            <Trash2 size={18} />
                            <span>Delete Product</span>
                        </button>
                    </div>
                </div>

                {/* Detail Card */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="p-6">
                        {Object.entries(productData).map(([key, value], index) => (
                            <div
                                key={index}
                                className={`grid grid-cols-12 gap-4 py-4 ${index < Object.entries(productData).length - 1 ? 'border-b border-gray-200' : ''}`}
                            >
                                <div className="col-span-3">
                                    <label className="text-gray-800 font-semibold text-sm">
                                        {key
                                            .replace(/([A-Z])/g, ' $1')
                                            .replace(/^./, (str) => str.toUpperCase())}
                                    </label>
                                </div>
                                <div className="col-span-9">
                                    <p
                                        className={`${key === 'url'
                                            ? 'text-cyan-500'
                                            : 'text-gray-700'
                                            } text-sm bg-gray-100 px-4 py-2.5 rounded leading-relaxed`}
                                    >
                                        {value}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BankProductDetail;
