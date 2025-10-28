import React from "react";

const FilterTabs = ({ filter, setFilter }) => {
    const tabs = ["Bank", "Developer"];

    return (
        <div className="flex border-b mb-2">
            {tabs.map((tab) => (
                <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`px-6 py-2 text-sm font-medium ${filter === tab
                            ? "border-b-2 border-blue-500 text-blue-600"
                            : "text-gray-500 hover:text-blue-500"
                        }`}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
};

export default FilterTabs;
