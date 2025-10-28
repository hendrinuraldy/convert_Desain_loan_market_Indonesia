import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Save } from 'lucide-react';

const AlamatFormResponsive = () => {
    const [currentStep, setCurrentStep] = useState(2);

    const steps = [
        { name: 'Pinjaman', path: '/pinjaman' },
        { name: 'Pekerjaan', path: '/pekerjaan' },
        { name: 'Alamat', path: '/alamat' },
        { name: 'Informasi Asset', path: '/informasi-asset' },
        { name: 'Informasi Tambahan', path: '/informasi-tambahan' },
        { name: 'Upload Dokumen', path: '/upload-dokumen' },
        { name: 'Review', path: '/review' },
        { name: 'Pilihan Produk & Bank', path: '/pilihan-produk-bank' },
        { name: 'Bank Officer', path: '/bank-officer' },
        { name: 'Surat Keterangan', path: '/surat-keterangan' },
        { name: 'PDF CPA', path: '/pdf-cpa' },
        { name: 'Summary', path: '/summary' }
    ];

    const handleStepClick = (index) => {
        if (index <= currentStep) {
            setCurrentStep(index);
            console.log('Navigating to:', steps[index].name, steps[index].path);
        }
    };

    // State untuk form data
    const [dataKTP, setDataKTP] = useState({
        alamatLengkap: '',
        kodePos: '',
        provinsi: '',
        kabupaten: '',
        kecamatan: '',
        kelurahan: ''
    });

    const [dataDomisili, setDataDomisili] = useState({
        alamatLengkap: '',
        kodePos: '',
        provinsi: '',
        kabupaten: '',
        kecamatan: '',
        kelurahan: ''
    });

    const [dataTempatBekerja, setDataTempatBekerja] = useState({
        alamatLengkap: '',
        kodePos: '',
        provinsi: '',
        kabupaten: '',
        kecamatan: '',
        kelurahan: ''
    });

    const handleClearKTP = () => {
        setDataKTP({
            alamatLengkap: '',
            kodePos: '',
            provinsi: '',
            kabupaten: '',
            kecamatan: '',
            kelurahan: ''
        });
    };

    const handleClearDomisili = () => {
        setDataDomisili({
            alamatLengkap: '',
            kodePos: '',
            provinsi: '',
            kabupaten: '',
            kecamatan: '',
            kelurahan: ''
        });
    };

    return (
        <div className="min-h-screen bg-gray-100">



            <div className="bg-white border-b overflow-x-auto">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex items-center py-3 min-w-max gap-1">
                        {steps.map((step, idx) => (
                            <React.Fragment key={idx}>
                                <div
                                    className={`flex flex-col items-center ${idx <= currentStep ? 'cursor-pointer' : 'cursor-not-allowed'
                                        }`}
                                    onClick={() => handleStepClick(idx)}
                                >
                                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium transition-all ${idx < currentStep
                                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                                        : idx === currentStep
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-gray-300 text-gray-600'
                                        }`}>
                                        {idx < currentStep ? '✓' : ''}
                                    </div>
                                    <span className={`text-xs mt-1 whitespace-nowrap text-center ${idx === currentStep ? 'text-blue-500 font-medium' : idx < currentStep ? 'text-gray-700' : 'text-gray-400'
                                        }`}>
                                        {step.name}
                                    </span>
                                </div>
                                {idx < steps.length - 1 && (
                                    <div className={`w-8 h-0.5 mb-5 ${idx < currentStep ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 py-6">
                {/* Navigation */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        onClick={() => currentStep > 0 && handleStepClick(currentStep - 1)}
                        className={`w-10 h-10 rounded-full text-white flex items-center justify-center ${currentStep > 0 ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-400 cursor-not-allowed'
                            }`}
                        disabled={currentStep === 0}
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <h2 className="text-xl font-bold text-gray-800">{steps[currentStep].name}</h2>
                    <button
                        onClick={() => currentStep < steps.length - 1 && setCurrentStep(currentStep + 1)}
                        className={`w-10 h-10 rounded-full text-white flex items-center justify-center ${currentStep < steps.length - 1 ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-400 cursor-not-allowed'
                            }`}
                        disabled={currentStep === steps.length - 1}
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

                {/* Data KTP Section */}
                <div className="bg-white rounded shadow-sm mb-4">
                    <div className="bg-[#045475] text-white px-4 py-2.5 rounded-t flex items-center justify-between">

                        <h3 className="font-semibold text-sm">Data KTP</h3>
                    </div>
                    <div className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Alamat Lengkap */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Alamat Lengkap (Jalan, Komplek, RT/RW)
                                </label>
                                <input
                                    type="text"
                                    placeholder="--Isi Alamat Lengkap--"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    value={dataKTP.alamatLengkap}
                                    onChange={(e) => setDataKTP({ ...dataKTP, alamatLengkap: e.target.value })}
                                />
                            </div>

                            {/* Kode POS */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kode POS
                                </label>
                                <input
                                    type="text"
                                    placeholder="--Isi Kode POS--"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                    value={dataKTP.kodePos}
                                    onChange={(e) => setDataKTP({ ...dataKTP, kodePos: e.target.value })}
                                />
                            </div>

                            {/* Provinsi */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Provinsi
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Provinsi--</option>
                                </select>
                            </div>

                            {/* Kabupaten/Kota */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kabupaten / Kota
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kota--</option>
                                </select>
                            </div>

                            {/* Kecamatan */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kecamatan
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kecamatan--</option>
                                </select>
                            </div>

                            {/* Kelurahan */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kelurahan
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kelurahan--</option>
                                </select>
                            </div>
                        </div>

                        {/* Domisili Sesuai KTP */}
                        <div className="mt-4 flex items-center justify-between border-t pt-4">
                            <label className="text-xs font-medium text-gray-700">
                                Domisili Sesuai KTP
                            </label>
                            <button
                                onClick={handleClearKTP}
                                className="px-5 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded"
                            >
                                CLEAR
                            </button>
                        </div>
                    </div>
                </div>

                {/* Data Domisili Section */}
                <div className="bg-white rounded shadow-sm mb-4">
                    <div className="bg-[#045475] text-white px-4 py-2.5 rounded-t flex items-center justify-between">
                        <h3 className="font-semibold text-sm">Data Domisili</h3>
                    </div>
                    <div className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Alamat Lengkap */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Alamat Lengkap (Jalan, Komplek, RT/RW)
                                </label>
                                <input
                                    type="text"
                                    placeholder="--Isi Alamat Lengkap--"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Kode POS */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kode POS
                                </label>
                                <input
                                    type="text"
                                    placeholder="--Isi Kode POS--"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Provinsi */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Provinsi
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Provinsi--</option>
                                </select>
                            </div>

                            {/* Kabupaten/Kota */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kabupaten / Kota
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kota--</option>
                                </select>
                            </div>

                            {/* Kecamatan */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kecamatan
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kecamatan--</option>
                                </select>
                            </div>

                            {/* Kelurahan */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kelurahan
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kelurahan--</option>
                                </select>
                            </div>
                        </div>

                        {/* Alamat tempat Bekerja */}
                        <div className="mt-4 flex items-center justify-between border-t pt-4">
                            <label className="text-xs font-medium text-gray-700">
                                Alamat tempat Bekerja / penyesuaian Sesuai KTP
                            </label>
                            <button
                                onClick={handleClearDomisili}
                                className="px-5 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded"
                            >
                                CLEAR
                            </button>
                        </div>
                    </div>
                </div>

                {/* Data Alamat Tempat Bekerja Section */}
                <div className="bg-white rounded shadow-sm mb-4">
                    <div className="bg-[#045475] text-white px-4 py-2.5 rounded-t flex items-center justify-between">
                        <h3 className="font-semibold text-sm">Data Alamat Tempat Bekerja</h3>
                    </div>
                    <div className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Alamat Lengkap */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Alamat Lengkap (Jalan, Komplek, RT/RW)
                                </label>
                                <input
                                    type="text"
                                    placeholder="--Isi Alamat Lengkap--"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Kode POS */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kode POS
                                </label>
                                <input
                                    type="text"
                                    placeholder="--Isi Kode POS--"
                                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            {/* Provinsi */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Provinsi
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Provinsi--</option>
                                </select>
                            </div>

                            {/* Kabupaten/Kota */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kabupaten / Kota
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kota--</option>
                                </select>
                            </div>

                            {/* Kecamatan */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kecamatan
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kecamatan--</option>
                                </select>
                            </div>

                            {/* Kelurahan */}
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">
                                    Kelurahan
                                </label>
                                <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-gray-500">
                                    <option>--Pilih Kelurahan--</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Update Button */}
                <div className="flex justify-end mt-6 mb-8">
                    <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded flex items-center gap-2 shadow">
                        <Save size={16} />
                        UPDATE
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AlamatFormResponsive;