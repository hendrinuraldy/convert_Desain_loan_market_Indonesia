import React from "react";
import { Search } from "lucide-react";

const SearchBar = ({ placeholder }) => {
    return (
        <div className="flex items-center border rounded-md px-3 py-2 bg-white w-80">
            <Search className="text-gray-500 w-4 h-4 mr-2" />
            <input
                type="text"
                placeholder={placeholder}
                className="flex-1 outline-none text-sm"
            />
        </div>
    );
};

export default SearchBar;
