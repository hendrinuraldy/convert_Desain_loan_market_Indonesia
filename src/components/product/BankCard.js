import React from "react";
import { Star, Users, TrendingUp, Clock } from "lucide-react";

const BankCard = ({ data }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border flex items-start justify-between">
            <div className="flex gap-4">
                <img src={data.logo} alt={data.name} className="w-20 object-contain" />
                <div>
                    <h3 className="text-lg font-semibold">
                        {data.name}{" "}
                        <span className="text-blue-600">{data.title}</span>
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-gray-600 text-sm">
                        <Star className="w-4 h-4 text-yellow-500" /> {data.reviews} Reviews
                        <Users className="w-4 h-4 ml-4" /> 220 Users yearly
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-700">
                        <div><Clock className="inline w-4 h-4 mr-1" /> Fix Rate: {data.rate}%</div>
                        <div>Max Tenor: {data.tenor}</div>
                        <div>Loan to Value: {data.value}</div>
                        <div>Komisi: 1</div>
                    </div>
                </div>
            </div>
            <button className="text-blue-500 font-medium border border-blue-400 px-4 py-2 rounded-md hover:bg-blue-50">
                Detail
            </button>
        </div>
    );
};

export default BankCard;
