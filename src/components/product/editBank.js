import React, { useState } from 'react';
import { ChevronLeft, Bell, ChevronDown, Calendar, Plus, Minus } from 'lucide-react';

export default function EditProductForm() {
    const [formData, setFormData] = useState({
        bank: 'Mandiri',
        jenisProduct: 'Kredit Pemilikan Rumah Secondary (KPR Secondary)',
        promotionalProduct: false,
        startDate: '22/01/2010',
        endDate: '22/02/2010',
        jaminan: {
            ruko: true,
            rumah: true,
            kendaraanPribadi: false,
            slipGaji: false,
            rukan: true,
            apartemen: true,
            sertifikatPerusahaan: false
        },
        targetMarket: {
            pengusaha: true,
            profesional: false,
            asn: false,
            tni: false,
            karyawan: true,
            milenial: false,
            polri: false,
            lainnya: false
        },
        loanToValue: 1,
        penaltyFee: 0,
        interestRate: 3.65,
        fixRate: 3.88,
        fixRateYear: 3,
        maxTenor: 12,
        komisi: 1,
        appraisal: 1,
        floating: 1,
        url: 'null'
    });

    const handleCheckboxChange = (category, field) => {
        setFormData(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [field]: !prev[category][field]
            }
        }));
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
                <h1 className="text-xl font-semibold text-gray-800">Product</h1>
                <div className="flex items-center gap-4">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-700">YOHANNES AFFANDY</span>
                        <ChevronDown className="w-4 h-4 text-gray-600" />
                    </div>
                </div>
            </div>

            {/* Sub Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3">
                <button className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600">
                    <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <h2 className="text-lg font-medium text-gray-800">Edit Product</h2>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto p-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="grid grid-cols-2 gap-8">
                        {/* Left Column */}
                        <div className="space-y-6">
                            {/* Bank */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Bank</label>
                                <div className="relative">
                                    <select
                                        className="w-full px-4 py-2 border border-gray-300 rounded bg-white text-gray-700 appearance-none cursor-pointer"
                                        value={formData.bank}
                                        onChange={(e) => setFormData({ ...formData, bank: e.target.value })}
                                    >
                                        <option>Mandiri</option>
                                        <option>BCA</option>
                                        <option>BNI</option>
                                        <option>BRI</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-500 pointer-events-none" />
                                </div>
                            </div>

                            {/* Jenis Product */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Jenis Product</label>
                                <div className="relative">
                                    <select
                                        className="w-full px-4 py-2 border border-gray-300 rounded bg-white text-gray-700 appearance-none cursor-pointer"
                                        value={formData.jenisProduct}
                                        onChange={(e) => setFormData({ ...formData, jenisProduct: e.target.value })}
                                    >
                                        <option>Kredit Pemilikan Rumah Secondary (KPR Secondary)</option>
                                    </select>
                                    <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-500 pointer-events-none" />
                                </div>
                            </div>

                            {/* Promotional Product */}
                            <div>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="w-4 h-4 text-blue-500 border-gray-300 rounded"
                                        checked={formData.promotionalProduct}
                                        onChange={(e) => setFormData({ ...formData, promotionalProduct: e.target.checked })}
                                    />
                                    <span className="text-sm font-semibold text-gray-800">Promotional Product</span>
                                </label>
                                <div className="flex gap-3 mt-2">
                                    <div className="flex items-center gap-2 flex-1">
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                                            value={formData.startDate}
                                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                        />
                                    </div>
                                    <div className="flex items-center">
                                        <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
                                    </div>
                                    <div className="flex items-center gap-2 flex-1">
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-gray-300 rounded text-sm"
                                            value={formData.endDate}
                                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                        />
                                        <Calendar className="w-5 h-5 text-gray-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Jaminan */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-3">Jaminan</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { key: 'ruko', label: 'Ruko' },
                                        { key: 'rukan', label: 'Rukan' },
                                        { key: 'rumah', label: 'Rumah' },
                                        { key: 'apartemen', label: 'Apartemen' },
                                        { key: 'kendaraanPribadi', label: 'Kendaraan Pribadi' },
                                        { key: 'sertifikatPerusahaan', label: 'Sertifikat Perusahaan' },
                                        { key: 'slipGaji', label: 'Slip Gaji' }
                                    ].map((item) => (
                                        <label key={item.key} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 text-blue-500 border-gray-300 rounded"
                                                checked={formData.jaminan[item.key]}
                                                onChange={() => handleCheckboxChange('jaminan', item.key)}
                                            />
                                            <span className="text-sm text-gray-700">{item.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Target Market */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-3">Target Market</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { key: 'pengusaha', label: 'Pengusaha' },
                                        { key: 'karyawan', label: 'Karyawan' },
                                        { key: 'profesional', label: 'Profesional' },
                                        { key: 'milenial', label: 'Milenial' },
                                        { key: 'asn', label: 'ASN' },
                                        { key: 'polri', label: 'POLRI' },
                                        { key: 'tni', label: 'TNI' },
                                        { key: 'lainnya', label: 'Lainnya' }
                                    ].map((item) => (
                                        <label key={item.key} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="w-4 h-4 text-blue-500 border-gray-300 rounded"
                                                checked={formData.targetMarket[item.key]}
                                                onChange={() => handleCheckboxChange('targetMarket', item.key)}
                                            />
                                            <span className="text-sm text-gray-700">{item.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Komisi, Appraisal, Floating */}
                            {['komisi', 'appraisal', 'floating'].map((field) => (
                                <div key={field}>
                                    <label className="block text-sm font-semibold text-gray-800 mb-2 capitalize">{field}</label>
                                    <div className="flex items-center gap-2">
                                        <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                            <Minus className="w-5 h-5 text-white" />
                                        </button>
                                        <input
                                            type="text"
                                            className="flex-1 px-4 py-2 border border-gray-300 rounded text-center"
                                            value={`${formData[field]}%`}
                                            readOnly
                                        />
                                        <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                            <Plus className="w-5 h-5 text-white" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Loan to Value */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Loan to Value</label>
                                <div className="flex items-center gap-2">
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Minus className="w-5 h-5 text-white" />
                                    </button>
                                    <input
                                        type="text"
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded text-center"
                                        value={`${formData.loanToValue}%`}
                                        readOnly
                                    />
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Plus className="w-5 h-5 text-white" />
                                    </button>
                                </div>
                            </div>

                            {/* Penalty Fee */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Penalty Fee</label>
                                <div className="flex items-center gap-2">
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Minus className="w-5 h-5 text-white" />
                                    </button>
                                    <input
                                        type="text"
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded text-center"
                                        value={`${formData.penaltyFee}%`}
                                        readOnly
                                    />
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Plus className="w-5 h-5 text-white" />
                                    </button>
                                </div>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Interest Rate</label>
                                <div className="flex items-center gap-2">
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Minus className="w-5 h-5 text-white" />
                                    </button>
                                    <input
                                        type="text"
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded text-center"
                                        value={`${formData.interestRate}%`}
                                        readOnly
                                    />
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Plus className="w-5 h-5 text-white" />
                                    </button>
                                </div>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Fix Rate</label>
                                <div className="flex items-center gap-2">
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Minus className="w-5 h-5 text-white" />
                                    </button>
                                    <input
                                        type="text"
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded text-center"
                                        value={`${formData.fixRate}%`}
                                        readOnly
                                    />
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Plus className="w-5 h-5 text-white" />
                                    </button>
                                </div>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Fix Rate (Year)</label>
                                <div className="flex items-center gap-2">
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Minus className="w-5 h-5 text-white" />
                                    </button>
                                    <input
                                        type="text"
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded text-center"
                                        value={formData.fixRateYear}
                                        readOnly
                                    />
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Plus className="w-5 h-5 text-white" />
                                    </button>
                                </div>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Max Tenor (Year)</label>
                                <div className="flex items-center gap-2">
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Minus className="w-5 h-5 text-white" />
                                    </button>
                                    <input
                                        type="text"
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded text-center"
                                        value={formData.maxTenor}
                                        readOnly
                                    />
                                    <button className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center hover:bg-blue-600">
                                        <Plus className="w-5 h-5 text-white" />
                                    </button>
                                </div>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">Keterangan</label>
                                <div className="p-4 bg-gray-50 border border-gray-200 rounded text-sm text-gray-700 leading-relaxed">
                                    Mandiri KPR adalah kredit pemilikan rumah (KPR) bank mandiri yang diberikan secara perseorangan untuk membeli rumah tinggal/ apartemen/ruko/rukan, baik melalui developer atau tidak.
                                </div>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold text-gray-800 mb-2">URL</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded text-gray-500"
                                    value={formData.url}
                                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>


                    <div className="flex justify-end mt-8">
                        <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 flex items-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                            </svg>
                            UPDATE
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}