import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, Download } from 'lucide-react';

export default function UploadDokumen() {
    const [uploadedFiles, setUploadedFiles] = useState({});
    const [expandedSections, setExpandedSections] = useState({
        pribadi: true,
        jaminan: true,
        keuangan: false,
        tambahan: false
    });

    const steps = [
        { id: 1, label: 'Pinjaman', active: true },
        { id: 2, label: 'Pekerjaan', active: true },
        { id: 3, label: 'Alamat', active: true },
        { id: 4, label: 'Informasi\nAset', active: true },
        { id: 5, label: 'Informasi\nTambahan', active: true },
        { id: 6, label: 'Upload\nDokumen', active: true },
        { id: 7, label: 'Review', active: false },
        { id: 8, label: 'Pilihan\nProduk &\nBank', active: false },
        { id: 9, label: 'Bank\nOfficer', active: false },
        { id: 10, label: 'Surat\nKeterangan', active: false },
        { id: 11, label: 'PDF CPA', active: false },
        { id: 12, label: 'Summary', active: false }
    ];

    const dataPribadi = [
        { label: 'Fotokopi KTP Pemohon', placeholder: '--Upload Fotokopi KTP Pemohon--' },
        { label: 'Fotokopi KTP Suami / Istri', placeholder: '--Upload Fotokopi KTP Suami / Istri--' },
        { label: 'Fotokopi Kartu Keluarga', placeholder: '--Upload Fotokopi Kartu Keluarga--' },
        { label: 'Fotokopi Akte Nikah/Cerai', placeholder: '--Upload Fotokopi Akte Nikah/Cerai--' },
        { label: 'Fotokopi NPWP Pemohon', placeholder: '--Upload Fotokopi NPWP Pemohon--' },
        { label: 'Akta Pisah Harta Notaril dan didaftarkan ke KUA atau catatan sipil (Jika Ada)', placeholder: '--Upload Akta Pisah Harta Notaril--' }
    ];

    const dataJaminan = [
        { label: 'Fotokopi Dokumen Jaminan: SHM/SHGB, IMB, dan PBB tahun terakhir', placeholder: '--Upload Fotokopi Dokumen Jaminan--' },
        { label: 'Scan Signed PDF Surat Pengajuan Bank yang Dituju, CPA, & Keterangan', placeholder: '--Upload PDF Surat Pengajuan Bank--' },
        { label: 'Fotokopi Perjanjian Kredit (Jika Over Kredit)', placeholder: '--Upload Fotokopi Perjanjian Kredit--' },
        { label: 'Dokumen PPJB (Jika Developer)', placeholder: '--Upload Dokumen PPJB--' }
    ];

    const dataKeuangan = [
        { label: 'Fotokopi SPT / PPH21', placeholder: '--Upload Fotokopi SPT / PPH21--' },
        { label: 'Alat slip Gaji / Surat Keterangan/Laba 1 Bulan Terakhir', placeholder: '--Upload Alat Slip Gaji / Surat Terakhir--' },
        { label: 'Fotokopi R/K atau tabungan 6 Bulan terakhir', placeholder: '--Upload Fotokopi R/K 6 Bulan Terakhir--' },
        { label: 'Surat Keterangan / Rekomendasi Perusahaan', placeholder: '--Upload Surat Keterangan Perusahaan--' }
    ];

    const dataTambahan = [
        { label: 'File Keuangan 1', placeholder: '--Upload File Keuangan 1--' },
        { label: 'File Keuangan 2', placeholder: '--Upload File Keuangan 2--' }
    ];

    const handleFileUpload = (section, index) => {
        const key = `${section}-${index}`;
        setUploadedFiles(prev => ({
            ...prev,
            [key]: true
        }));
    };

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const DocumentSection = ({ title, items, sectionKey }) => (
        <div className="mb-4">
            <button
                onClick={() => toggleSection(sectionKey)}
                className="w-full bg-[#0e6885] text-white px-4 py-3 font-semibold flex items-center text-left hover:bg-[#0d5a73] transition-colors"
            >
                <ChevronDown className={`w-5 h-5 mr-2 transition-transform ${expandedSections[sectionKey] ? 'rotate-0' : '-rotate-90'}`} />
                {title}
            </button>
            {expandedSections[sectionKey] && (
                <div className="bg-white border border-gray-200">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between px-5 py-4 border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors"
                        >
                            <span className="text-sm text-gray-800 flex-1 pr-4 font-medium">{item.label}</span>
                            <div className="flex items-center gap-3 flex-shrink-0">
                                <span className="text-xs text-gray-400 hidden md:inline">{item.placeholder}</span>
                                <button
                                    onClick={() => handleFileUpload(sectionKey, index)}
                                    className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-all"
                                    title="Upload file"
                                >
                                    <Download className={`w-4 h-4 ${uploadedFiles[`${sectionKey}-${index}`] ? 'text-green-600' : 'text-gray-500'}`} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Progress Steps */}
            <div className="bg-white border-b border-gray-200">
                <div className="overflow-x-auto">
                    <div className="flex items-center px-4 py-5 min-w-max">
                        {steps.map((step, index) => (
                            <React.Fragment key={step.id}>
                                <div className="flex flex-col items-center min-w-[80px]">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step.active
                                            ? 'bg-[#00a6d6] text-white'
                                            : 'bg-gray-300 text-gray-500'
                                        }`}>
                                        {step.id}
                                    </div>
                                    <span className={`text-[11px] mt-2 text-center whitespace-pre-line leading-tight ${step.active ? 'text-[#00a6d6] font-semibold' : 'text-gray-400'
                                        }`}>
                                        {step.label}
                                    </span>
                                </div>
                                {index < steps.length - 1 && (
                                    <div className={`h-1 w-12 mx-1 mb-6 ${step.active && steps[index + 1].active ? 'bg-[#00a6d6]' : 'bg-gray-300'
                                        }`} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            {/* Navigation Buttons */}
            <div className="relative">
                <button className="absolute left-4 top-20 w-12 h-12 rounded-full bg-[#00a6d6] text-white flex items-center justify-center hover:bg-[#0094c1] transition-colors shadow-lg z-10">
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button className="absolute right-4 top-20 w-12 h-12 rounded-full bg-[#00a6d6] text-white flex items-center justify-center hover:bg-[#0094c1] transition-colors shadow-lg z-10">
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-20 py-10">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Dokumen</h1>
                    <p className="text-gray-600">Silahkan upload dokumen yang dibutuhkan</p>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <DocumentSection
                        title="Data Pribadi"
                        items={dataPribadi}
                        sectionKey="pribadi"
                    />

                    <DocumentSection
                        title="Data Jaminan"
                        items={dataJaminan}
                        sectionKey="jaminan"
                    />

                    <DocumentSection
                        title="Data Keuangan"
                        items={dataKeuangan}
                        sectionKey="keuangan"
                    />

                    <DocumentSection
                        title="Data Tambahan"
                        items={dataTambahan}
                        sectionKey="tambahan"
                    />

                    {/* Update Button */}
                    <div className="flex justify-end mt-6">
                        <button className="bg-[#0e6885] text-white px-10 py-2.5 rounded font-semibold hover:bg-[#0d5a73] transition-colors shadow-md flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            UPDATE
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}