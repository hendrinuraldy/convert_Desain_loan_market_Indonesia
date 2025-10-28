import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import mandiri from "../assets/logo mandiri.png";
import paninBank from "../assets/logo panin bank.png";
import mncBank from "../assets/logo mnc bank.png";
import UOB from "../assets/logo uob bank.png";
import ocbcBank from "../assets/logo ocbc bank.png";
import cimbBank from "../assets/logo cimb niaga.png";
import kebBank from "../assets/keb hana bank.jpg";
import btnBank from "../assets/logo bank btn.png";
import shinhanBank from "../assets/logo shinhan bank.png";
import maybank from "../assets/logo maybank.png";
import dbsBank from "../assets/logo dbs bank.png";
import bankBri from "../assets/Logo_BRI.png";
import proline from "../assets/logo proline.webp";
import nobuBank from "../assets/logo nobu.png";
import permataBank from "../assets/logo permatabank.png";
import bsiBank from "../assets/logo bsi.webp";
import mayapada from "../assets/logo bank mayapada.png";
import danamon from "../assets/logo danamon.png";
import { Link } from "react-router-dom";

const BankProductSelection = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBanks, setSelectedBanks] = useState([0]);
    const [sendToPool, setSendToPool] = useState(false);
    const [currentStep, setCurrentStep] = useState(7); // Pilihan Produk & Bank adalah step ke-7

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
        // Hanya bisa klik step yang sudah complete atau current step
        if (index <= currentStep) {
            setCurrentStep(index);
            // Di sini Anda bisa tambahkan navigate ke halaman lain
            // navigate(steps[index].path);
            console.log('Navigating to:', steps[index].name, steps[index].path);
        }
    };

    const banks = [
        { name: 'Bank Mandiri', logo: mandiri, product: 'Bunga Special Tengah Imlek 2023', rating: 3.5, reviews: 1456, desc: 'Program KPR dengan kredit pemilikan rumah (KPR) bank mandiri yang diberikan secara perseorangan untuk pembeli rumah tinggal/apartemen/ruko/ villa, baik melalui developer atau tidak.' },
        { name: 'PaninBank', logo: paninBank, product: 'Panin KPR & KPR XTRA', rating: 3.5, reviews: 1456, desc: 'KPR Panin adalah fasilitas kredit yang diperuntukkan untuk pembelian rumah, villa, ruko, rukan, apartemen, kavling dari percangan, developer hingga agen properti dengan mudah dan aman. Minimal Tenor 5 Tahun' },
        { name: 'MNC Bank', logo: mncBank, product: 'MNC KPR & KPR Secondary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'UOB', logo: UOB, product: 'KPR Primary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'UOB', logo: UOB, product: 'KPR Secondary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'OCBC Bank', logo: ocbcBank, product: 'KPR Kendali', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'CIMB Niaga', logo: cimbBank, product: 'KPR Primary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'CIMB Niaga', logo: cimbBank, product: 'KPR Secondary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'CIMB Niaga', logo: cimbBank, product: 'KPR Extra', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'KEB Hana Bank', logo: kebBank, product: 'KPR Primary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'KEB Hana Bank', logo: kebBank, product: 'KPR Secondary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'KEB Hana Bank', logo: kebBank, product: 'KPR Regular', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Bank Mandiri', logo: mandiri, product: 'KPR & KPR Take Over', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Bank Mandiri', logo: mandiri, product: 'KPR & KPR Take Over Regular', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Bank BTN', logo: btnBank, product: 'KPR / KPR Umum ( Fixed Installment )', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Shinhan Bank', logo: shinhanBank, product: 'KPR', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Maybank', logo: maybank, product: 'KPR Primary/ Payroll/ (Kumulatif)/ Take Over + Top Up', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Proline Finance', logo: proline, product: 'KPR Secondary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'DBS Bank', logo: dbsBank, product: 'KPR Secondary', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPR Sejahtera FLPP', rating: 3.5, reviews: 1456, desc: 'Dp Tk. Tenor s.d 20 Thn, Bunga tetap mulai 5%, Maks Plafond Rp.145 jt, syarat mudah proses cepat' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPR Tapera', rating: 3.5, reviews: 1456, desc: 'Dp Tk. Tenor s.d 30 Thn. Proses 2,5 s.d 3 mgg, Bunga Flat 3%. Beban skpy/plsfr Kuasa BRI 1' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPR BPKBT', rating: 3.5, reviews: 1456, desc: 'Bunga Appraisal, Kuasa 40 x' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPR Komersial', rating: 3.5, reviews: 1456, desc: 'Buya Provinsi - 6.0%, utk paket berik8' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPR Kawan Berkala Regular', rating: 3.5, reviews: 1456, desc: 'Dp Tk. Maks biaya Administrasi Provisi 0%, Premi Asuransi 3,5 Thn, Tapsol melipikfr masa KPR' },
        { name: 'Bank BTN', logo: btnBank, product: 'KPR / KPR Umum ( Non-Fixed Installment )', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPR Kilat', rating: 3.5, reviews: 1456, desc: 'Dp 0%. Beya skz/Apprasl/1:BR / AJB atau Riksa Lama Maks. Tenor max 8 promo-masai' },
        { name: 'Bank Nobu', logo: nobuBank, product: 'Kredit Pemilikan Rumah', rating: 3.5, reviews: 1456, desc: 'Kredit yang diberikan kepada karyawan, memilikan penghasilan tetap ntym untuk menn-membdayaan/ rumah tinggal sendiri ataupun hunian tunjit untuk karyawan tersebut sekaligus a sbada Bank.' },
        { name: 'BSI', logo: bsiBank, product: 'BSI Griya Hasanah', rating: 3.5, reviews: 1456, desc: 'Layanan pembiayaan kepemilikan rumah untuk konsumen perorangan / berulak . Peruntukan khusus untuk hunian sendiri /berkultur/diagunakar, dibuat makan warnaf status/merok telah menikeh, dapat memiliki agunan dan dicash dia. Pembayaran atas Budi dan Trias.' },
        { name: 'Bank Mandiri', logo: mandiri, product: 'KPR & KPR Take Over', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'BSI', logo: bsiBank, product: 'BSI Griya Hasanah', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'PermataBank', logo: permataBank, product: 'KPR', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Bank Mayapada', logo: mayapada, product: 'Mayapada KPR', rating: 3.5, reviews: 1456, desc: 'null' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPP PNPP', rating: 3.5, reviews: 1456, desc: 'DP mulai 0%, Tenor s/d 25 Thn, Bebas Biaya Provisi, Bebas Biaya Administrasi, Joint Income' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPP ASTRI', rating: 3.5, reviews: 1456, desc: 'DP mulai 0%, Tenor s/d 25 Thn, Bebas Biaya Provisi, Bebas Biaya Administrasi, Joint Income' },
        { name: 'Bank BRI', logo: bankBri, product: 'KPP Payroll / Prioritas', rating: 3.5, reviews: 1456, desc: 'Dp Tk. Tenor s.d 20 Thn, Bunga tetap mulai 5%, Maks Plafond Rp.145 jt, syarat mudah proses cepat' },
        { name: 'Bank Danamon', logo: danamon, product: 'KPR Indent / Primary', rating: 3.5, reviews: 1456, desc: 'Dp Tk. Tenor s.d 30 Thn. Proses 2,5 s.d 3 mgg, Bunga Flat 3%. Beban skpy/plsfr Kuasa BRI 1' },
    ];

    const toggleBank = (index) => {
        setSelectedBanks(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index)
                : [...prev, index]
        );
    };

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <span key={i} className={i <= Math.floor(rating) ? 'text-yellow-400' : i - 0.5 <= rating ? 'text-yellow-400' : 'text-gray-300'}>
                    ★
                </span>
            );
        }
        return stars;
    };

    const filteredBanks = banks.filter(bank =>
        bank.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bank.product.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50">


            {/* Progress Steps */}
            <div className="bg-white border-b overflow-x-auto">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between py-4 min-w-max">
                        {['Pinjaman', 'Pekerjaan', 'Alamat', 'Informasi Asset', 'Informasi Tambahan', 'Upload Dokumen', 'Review', 'Pilihan Produk & Bank', 'Bank Officer', 'Surat Keterangan', 'PDF CPA', 'Summary'].map((step, idx) => (
                            <div key={idx} className="flex items-center">
                                <div className={`flex flex-col items-center ${idx <= 7 ? 'text-blue-600' : 'text-gray-400'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${idx <= 7 ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}>
                                        {idx < 7 ? '✓' : ''}
                                    </div>
                                    <span className="text-xs mt-1 whitespace-nowrap">{step}</span>
                                </div>
                                {idx < 11 && <div className={`w-12 h-1 mx-2 ${idx < 7 ? 'bg-blue-600' : 'bg-gray-300'}`}></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Navigation Arrows and Title */}
                <div className="flex items-center justify-between mb-6">
                    <Link
                        to="/editAplikasiAlamat"
                        className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600"
                    >
                        <ChevronLeft size={24} />
                    </Link>
                    <div className="text-center">
                        <h2 className="text-2xl font-bold mb-2">Pilihan Produk & Bank</h2>
                        <p className="text-gray-600">Silahkan pilih produk bank yang sesuai</p>
                    </div>
                    <button className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600">
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Search and Sort */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Cari Nama Bank"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-3 pr-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Search className="absolute right-3 top-3.5 text-blue-500" size={20} />
                    </div>
                    <button className="px-6 py-3 border rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50">
                        <span className="text-lg">⇅</span>
                        <span>Sort</span>
                    </button>
                </div>

                {/* Send to Pool Option */}
                <div className="mb-6 flex items-center gap-2">
                    <input
                        type="checkbox"
                        id="sendToPool"
                        checked={sendToPool}
                        onChange={(e) => setSendToPool(e.target.checked)}
                        className="w-5 h-5"
                    />
                    <label htmlFor="sendToPool" className="text-sm">
                        Send to Pool (Pilih opsi ini jika Anda ingin mengirim leads ke semua bank rekanan Loan Market)
                    </label>
                    <button className="w-5 h-5 rounded-full bg-blue-400 text-white flex items-center justify-center text-xs">
                        <Info size={14} />
                    </button>
                </div>

                {/* Bank Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredBanks.map((bank, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg border hover:shadow-lg transition-shadow p-4 cursor-pointer"
                            onClick={() => toggleBank(index)}
                        >
                            <div className="flex items-start justify-between mb-3">
                                <input
                                    type="checkbox"
                                    checked={selectedBanks.includes(index)}
                                    onChange={() => toggleBank(index)}
                                    className="w-5 h-5 mt-1"
                                    onClick={(e) => e.stopPropagation()}
                                />
                            </div>

                            <div className="flex justify-center mb-4">
                                <img
                                    src={bank.logo}
                                    alt={bank.name}
                                    className="h-16 w-auto object-contain"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Crect width="80" height="80" fill="%23e5e7eb"/%3E%3Ctext x="50%25" y="50%25" font-size="14" text-anchor="middle" dy=".3em" fill="%239ca3af"%3E' + encodeURIComponent(bank.name.substring(0, 3)) + '%3C/text%3E%3C/svg%3E';
                                    }}
                                />
                            </div>

                            <div className="flex justify-center mb-2">
                                {renderStars(bank.rating)}
                            </div>

                            <p className="text-center text-xs text-gray-500 mb-3">{bank.reviews} Reviews</p>

                            <h3 className="text-blue-600 font-semibold text-sm mb-2 min-h-[40px]">{bank.product}</h3>

                            <p className="text-xs text-gray-600 line-clamp-4 text-justify">{bank.desc}</p>

                            {bank.tags && (
                                <div className="flex gap-2 mt-3">
                                    {bank.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-sm font-bold"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BankProductSelection;