import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow p-4 rounded-lg flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <img src={product.logo} alt={product.bank} className="w-20" />
        <div>
          <h3 className="font-bold text-blue-600">{product.bank}</h3>
          <p>{product.name}</p>
          <p className="text-sm text-gray-500">
            Fix Rate: {product.rate}% | Tenor: {product.tenor} years
          </p>
        </div>
      </div>
      <Link
        to={`/bank-product/${product.id}`}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Detail
      </Link>
    </div>
  );
}
