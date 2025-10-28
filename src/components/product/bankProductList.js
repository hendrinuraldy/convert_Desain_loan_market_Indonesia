import ProductCard from "../inc/ProductCard.js";

export default function BankProductList() {
    const products = [
        {
            id: 1,
            name: "Bunga Special Tengah Imlek 2023",
            bank: "Mandiri",
            rate: 3.88,
            tenor: 12,
            logo: "https://upload.wikimedia.org/wikipedia/id/7/79/Bank_Mandiri_logo.svg",
        },
        {
            id: 2,
            name: "Panin KPR & KPR XTRA",
            bank: "PaninBank",
            rate: 9.9,
            tenor: 10,
            logo: "https://upload.wikimedia.org/wikipedia/id/a/a2/Logo_PaninBank.png",
        },
    ];

    return (
        <div>
            <h2 className="text-xl font-bold mb-4">Bank Product</h2>
            <div className="grid gap-4">
                {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
}
