import React from "react";
import {
    Bell,
    ChevronDown,
    Briefcase,
    Mail,
    Phone,
    FileText,
    Package,
    Building2,
    MessageSquare,
    Edit3,
} from "lucide-react";
import logo from "../assets/logo.jpg";

export default function Dashboard() {
    const stats = [
        { label: "CONTACT", value: "51", icon: <MessageSquare size={20} />, color: "bg-cyan-50 text-cyan-500" },
        { label: "LOAN", value: "56", icon: <FileText size={20} />, color: "bg-blue-50 text-blue-500" },
        { label: "PRODUCT", value: "80", icon: <Package size={20} />, color: "bg-blue-50 text-blue-500" },
        { label: "BANK", value: "30", icon: <Building2 size={20} />, color: "bg-cyan-50 text-cyan-500" },
    ];

    const notifications = [
        {
            time: "2 hrs",
            user: "admin_branch",
            action: "has updated",
            name: "Harry Handoko",
            type: "Contact",
            system: "MYCRM",
            isNew: true
        },
        {
            time: "2 hrs",
            user: "admin_branch",
            action: "has updated",
            name: "Harry Handoko",
            type: "Application",
            system: "MYCRM",
            isNew: true
        },
        {
            time: "4 hrs",
            user: "admin_branch",
            action: "has updated",
            name: "Harry Handoko",
            type: "Application",
            system: "MYCRM",
            isNew: false
        },
        {
            time: "4 hrs",
            user: "admin_branch",
            action: "has updated",
            name: "Harry Handoko",
            type: "Contact",
            system: "MYCRM",
            isNew: false
        },
    ];

    const bankData = [
        { name: "BRI", percentage: "30%", color: "#10b981" },
        { name: "Artha Graha", percentage: "25%", color: "#06b6d4" },
        { name: "BTN", percentage: "20%", color: "#0ea5e9" },
        { name: "Mandiri", percentage: "15%", color: "#3b82f6" },
        { name: "ICBC Inara Bank", percentage: "10%", color: "#6366f1" },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Main Content */}
            <div className="p-4 md:p-6">
                {/* Profile Card */}
                <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 mb-6">
                    <div className="flex items-start gap-4">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-200 rounded-full flex-shrink-0 overflow-hidden">
                            <img
                                src={logo}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h2 className="text-lg md:text-xl font-bold text-cyan-500 mb-3">
                                YOHANNES AFFANDY (JOJO)
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                                {/* Kolom kiri */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <Briefcase size={16} className="text-cyan-500 flex-shrink-0" />
                                        <span className="truncate">Loan Market Office Dev</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Mail size={16} className="text-cyan-500 flex-shrink-0" />
                                        <span className="truncate">it@loanmarket.co.id</span>
                                    </div>
                                </div>

                                {/* Kolom kanan */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-cyan-500 font-semibold">ID:</span>
                                        <span>LM9900001</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Phone size={16} className="text-cyan-500 flex-shrink-0" />
                                        <span>6281234567890</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-sm p-4 md:p-6">
                            <div className="flex flex-col items-center text-center">
                                <div className={`p-2 md:p-3 rounded-lg ${stat.color} mb-2`}>
                                    {stat.icon}
                                </div>
                                <span className="text-xs font-semibold text-gray-500 uppercase mb-2">
                                    {stat.label}
                                </span>
                                <div className="text-2xl md:text-3xl font-bold text-cyan-500">{stat.value}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Progress & Notification Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Pinjaman Disetujui */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <h3 className="text-sm font-bold text-gray-800 mb-4">PINJAMAN DISETUJUI</h3>
                        <div className="flex justify-center mb-4">
                            <div className="relative w-32 h-32">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="56"
                                        stroke="#e5e7eb"
                                        strokeWidth="12"
                                        fill="none"
                                    />
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="56"
                                        stroke="#06b6d4"
                                        strokeWidth="12"
                                        fill="none"
                                        strokeDasharray="351.86"
                                        strokeDashoffset="211.11"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-2xl font-bold text-gray-800">40%</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-center text-gray-600">
                            2/5 Pinjaman telah disetujui
                        </p>
                    </div>

                    {/* Target */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-gray-800">TARGET</h3>
                            <button className="p-2 hover:bg-gray-100 rounded-lg border-2border-cyan-400 text-cyan-500">
                                <Edit3 size={20} />
                            </button>
                        </div>
                        <div className="flex justify-center mb-4">
                            <div className="relative w-32 h-32">
                                <svg className="w-full h-full transform -rotate-90">
                                    <defs>
                                        {/* Gradasi biru seperti di gambar */}
                                        <linearGradient id="gradientColor" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#3b82f6" />
                                            <stop offset="100%" stopColor="#06b6d4" />
                                        </linearGradient>
                                    </defs>

                                    {/* Lingkaran background */}
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="56"
                                        stroke="#e5e7eb"
                                        strokeWidth="12"
                                        fill="none"
                                    />

                                    {/* Lingkaran progress (gradasi biru) */}
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="56"
                                        stroke="url(#gradientColor)"
                                        strokeWidth="12"
                                        fill="none"
                                        strokeDasharray="351.86"
                                        strokeDashoffset="0"   // biar lingkarannya penuh
                                        strokeLinecap="round"
                                        style={{
                                            transition: "stroke-dashoffset 1s ease",
                                        }}
                                    />
                                </svg>

                                {/* Teks di tengah */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-2xl font-bold text-gray-800">280%</span>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-center text-gray-600">
                            Rp14.000.000.000,00 / Rp5.000.000.000
                        </p>
                    </div>


                    {/* Notifications */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-bold text-gray-800 uppercase">Notification</h3>
                        </div>
                        <div className="space-y-4">
                            {notifications.map((notif, index) => (
                                <div key={index} className="flex gap-3">
                                    <div className="flex flex-col items-center flex-shrink-0">
                                        <span className="text-xs text-gray-500 mb-1">{notif.time}</span>
                                        <div className={`w-2.5 h-2.5 rounded-full ${notif.isNew ? 'bg-cyan-500' : 'bg-gray-400'}`}></div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start gap-2 mb-1">
                                            <p className="text-xs font-semibold text-gray-800">
                                                {notif.user} {notif.action}
                                            </p>
                                        </div>
                                        <p className="text-xs text-gray-600 mb-0.5">
                                            {notif.name} - {notif.type}|
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {notif.system}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bank Chart */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h3 className="text-sm font-bold text-gray-800 text-center mb-6">
                        Top 5 Bank Approval Tertinggi
                    </h3>
                    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
                        {/* Donut Chart */}
                        <div className="relative w-64 h-64 flex-shrink-0">
                            <svg className="w-full h-full transform -rotate-90">
                                {bankData.map((bank, index) => {
                                    const percentage = parseInt(bank.percentage);
                                    const circumference = 2 * Math.PI * 96;
                                    const offset = bankData
                                        .slice(0, index)
                                        .reduce((sum, b) => sum + parseInt(b.percentage), 0);
                                    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
                                    const strokeDashoffset = -(offset / 100) * circumference;

                                    return (
                                        <circle
                                            key={index}
                                            cx="128"
                                            cy="128"
                                            r="96"
                                            stroke={bank.color}
                                            strokeWidth="64"
                                            fill="none"
                                            strokeDasharray={strokeDasharray}
                                            strokeDashoffset={strokeDashoffset}
                                        />
                                    );
                                })}
                            </svg>
                        </div>

                        {/* Legend */}
                        <div className="space-y-4">
                            {bankData.map((bank, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div
                                        className="w-4 h-4 rounded-sm flex-shrink-0"
                                        style={{ backgroundColor: bank.color }}
                                    ></div>
                                    <div>
                                        <div className="text-lg font-bold text-gray-800">
                                            {bank.percentage}
                                        </div>
                                        <div className="text-xs text-gray-600">{bank.name}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}