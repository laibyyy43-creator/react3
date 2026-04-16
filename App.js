import React, { useState } from 'react';
import MenuItem from './MenuItem';
import './App.css';

function App() {
  // Menu items array with objects containing id, name, price, and isSpicy
  const menuItems = [
    { id: 1, name: "Chicken Biryani", price: 500, isSpicy: true },
    { id: 2, name: "Mutton Biryani", price: 650, isSpicy: true },
    { id: 3, name: "Vegetable Biryani", price: 350, isSpicy: false },
    { id: 4, name: "Paneer Biryani", price: 400, isSpicy: false },
    { id: 5, name: "Fish Biryani", price: 600, isSpicy: true },
    { id: 6, name: "Egg Biryani", price: 300, isSpicy: false },
    { id: 7, name: "Shrimp Biryani", price: 700, isSpicy: true },
    { id: 8, name: "Mixed Veg Biryani", price: 380, isSpicy: false },
  ];

  // State to track if we're showing only non-spicy items
  const [showNonSpicyOnly, setShowNonSpicyOnly] = useState(false);

  // Filter array based on state
  const filteredItems = showNonSpicyOnly 
    ? menuItems.filter(item => item.isSpicy === false)
    : menuItems;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-orange-900 mb-2 text-center">
          🍚 Biryani Junction
        </h1>
        <p className="text-center text-orange-700 mb-8 text-lg">
          Authentic Biryani Delivery on FoodPanda
        </p>

        {/* Filter Button */}
        <div className="text-center mb-8">
          <button
            onClick={() => setShowNonSpicyOnly(!showNonSpicyOnly)}
            className={`px-8 py-3 font-bold text-lg rounded-lg transition-all duration-300 ${
              showNonSpicyOnly
                ? 'bg-green-600 text-white shadow-lg hover:bg-green-700'
                : 'bg-orange-600 text-white shadow-lg hover:bg-orange-700'
            }`}
          >
            {showNonSpicyOnly ? '✓ Showing Non-Spicy Only' : '🌶️ Show Non-Spicy Only'}
          </button>
          <p className="text-orange-700 mt-2 text-sm">
            {filteredItems.length} of {menuItems.length} items displayed
          </p>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Using .map() to loop through filtered array */}
          {filteredItems.map((item) => (
            // Every item in .map() MUST have a unique key prop
            <MenuItem 
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              isSpicy={item.isSpicy}
            />
          ))}
        </div>

        {/* Empty State Message */}
        {filteredItems.length === 0 && (
          <div className="text-center mt-12 p-8 bg-white rounded-lg shadow">
            <p className="text-xl text-gray-600">
              No items to display. Try showing all items!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
