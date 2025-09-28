import React from "react";

type Props = {
  id?: number;
  title: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating?: number;
};

const ProductCard: React.FC<Props> = ({ title, price, oldPrice, image }) => {
  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{title}</h3>
        <div className="flex items-baseline gap-3 mt-2">
          <span className="text-xl font-bold text-blue-600">
            {price.toLocaleString()} EGP
          </span>
          {oldPrice && (
            <span className="text-sm line-through text-gray-400">
              {oldPrice.toLocaleString()} EGP
            </span>
          )}
        </div>
        <div className="mt-3 flex gap-2">
          <button className="flex-1 bg-blue-600 text-white rounded px-3 py-2 text-sm">
            Add to Cart
          </button>
          <button className="px-3 py-2 border rounded text-sm">View</button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
