// src/components/ProductCard.jsx
import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="border rounded-xl p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition bg-red">
      <div>
        <img src={product.image} alt={product.name} className="h-40 w-full mb-3 rounded-md object-cover" />
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.category}</p>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <span className="text-sm text-gray-600">₹</span>
          <span className="text-lg font-semibold ml-1">{product.price}</span>
        </div>
        <button
          className="px-3 py-1.5 rounded-full bg-green-500 text-white text-sm hover:bg-green-600"
          onClick={onAdd}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
