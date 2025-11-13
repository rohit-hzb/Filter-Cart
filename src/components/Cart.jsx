// src/components/Cart.jsx
import React, { useMemo } from 'react';

export default function Cart({ items, onRemove, onQtyChange }) {
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-xl font-semibold mb-4">Shopping Cart</h2>
      {items.length === 0 ? (
        <div className="text-gray-500">Your cart is empty.</div>
      ) : (
        <div className="space-y-3 overflow-auto max-h-96 pr-2">
          {items.map(item => (
            <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <div className="font-medium">{item.name}</div>
                <div className="text-sm text-gray-500">₹{item.price} each</div>
                <div className="mt-2 flex items-center gap-2">
                  <label>Qty:</label>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={e => onQtyChange(item.id, parseInt(e.target.value || 1, 10))}
                    className="w-16 border rounded px-2 py-1 text-sm"
                  />
                </div>
              </div>
              <div className="flex flex-col items-end ml-4">
                <div className="font-semibold">₹{item.price * item.quantity}</div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-sm text-red-500 mt-2 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-6 pt-4 border-t">
        <div className="flex items-center justify-between">
          <div className="text-lg font-medium">Total:</div>
          <div className="text-lg font-semibold">₹{total}</div>
        </div>
      </div>
    </div>
  );
}
