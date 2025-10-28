import React from "react";
import clsx from "clsx";

/**
 * Komponen Card sederhana, bisa membungkus konten lain
 */
export const Card = ({ className, children, ...props }) => {
    return (
        <div
            className={clsx(
                "bg-white shadow rounded-2xl border border-gray-100",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardContent = ({ className, children, ...props }) => {
    return (
        <div className={clsx("p-4", className)} {...props}>
            {children}
        </div>
    );
};

export default Card;
