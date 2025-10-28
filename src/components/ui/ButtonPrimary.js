import React from "react";
import clsx from "clsx";

/**
 * Komponen Button reusable dengan variasi style
 * props:
 *  - variant: "default" | "outline" | "ghost"
 *  - className: tambahan kelas Tailwind opsional
 *  - children: isi tombol
 */
export const Button = ({ variant = "default", className, children, ...props }) => {
    const baseStyle =
        "px-4 py-2 rounded-xl font-medium transition-all duration-200 focus:outline-none";

    const variants = {
        default: "bg-blue-600 text-white hover:bg-blue-700 shadow",
        outline:
            "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
        ghost: "text-gray-700 hover:bg-gray-100",
    };

    return (
        <button
            className={clsx(baseStyle, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
