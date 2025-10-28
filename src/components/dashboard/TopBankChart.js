import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
    { name: "BCA", approval: 95 },
    { name: "Mandiri", approval: 92 },
    { name: "BRI", approval: 89 },
    { name: "CIMB", approval: 84 },
    { name: "Danamon", approval: 80 },
];

const TopBankChart = () => {
    return (
        <div className="bg-white p-4 shadow rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Top 5 Bank Approval</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="approval" fill="#3b82f6" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TopBankChart;
