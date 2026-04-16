import React from 'react';

function MenuItem({ id, name, price, isSpicy }) {
  return (
    <div
      // Using ternary operator for conditional styling
      className={`p-6 rounded-lg shadow-lg transition-transform hover:scale-105 ${
        isSpicy
          ? 'bg-gradient-to-br from-red-100 to-orange-100 border-l-4 border-red-600'
          : 'bg-gradient-to-br from-green-100 to-emerald-100 border-l-4 border-green-600'
      }`}
    >
      {/* Item Header with Name and Spicy Indicator */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-bold text-gray-800">
          {name}
          {/* Conditional rendering: Show 🔥 emoji only if isSpicy is true */}
          {isSpicy ? (
            <span className="ml-2 text-2xl">🔥</span>
          ) : (
            <span className="ml-2 text-2xl">❄️</span>
          )}
        </h2>
      </div>

      {/* Price Display */}
      <p className="text-2xl font-bold text-orange-700 mb-4">
        Rs. {price}
      </p>

      {/* Item ID (Reference) */}
      <p className="text-sm text-gray-600 mb-4">
        Item ID: #{id}
      </p>

      {/* Spicy Status Badge */}
      <div className="mb-4">
        {isSpicy ? (
          <span className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            🌶️ Spicy
          </span>
        ) : (
          <span className="inline-block bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
            ✓ Non-Spicy
          </span>
        )}
      </div>

      {/* Add to Cart Button */}
      <button
        className={`w-full py-2 rounded-lg font-bold text-white transition-all ${
          isSpicy
            ? 'bg-red-600 hover:bg-red-700'
            : 'bg-green-600 hover:bg-green-700'
        }`}
      >
        Add to Cart
      </button>

      {/* Description based on spice level */}
      <p className="text-xs text-gray-600 mt-3 italic">
        {isSpicy
          ? '⚠️ This item is quite spicy. Have water ready!'
          : '👍 Perfect for those who prefer mild flavors.'}
      </p>
    </div>
  );
}

export default MenuItem;
