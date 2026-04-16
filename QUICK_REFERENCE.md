# ⚡ Quick Reference Guide - Common Patterns

A cheat sheet for the React patterns used in this assignment.

---

## Array & Data Operations

### Creating Data
```javascript
// Array of Objects
const menuItems = [
  { id: 1, name: "Chicken Biryani", price: 500, isSpicy: true },
  { id: 2, name: "Vegetable Biryani", price: 350, isSpicy: false },
];

// Accessing properties
console.log(menuItems[0].name);        // "Chicken Biryani"
console.log(menuItems[1].isSpicy);     // false
```

### Filtering Data
```javascript
// Show only non-spicy items
const nonSpicy = menuItems.filter(item => item.isSpicy === false);

// Show only items under 400
const budget = menuItems.filter(item => item.price < 400);

// Show only expensive items
const expensive = menuItems.filter(item => item.price > 600);

// Combine filters
const affordable = menuItems.filter(item => 
  item.price < 500 && item.isSpicy === false
);
```

### Sorting Data
```javascript
// Sort by name (A-Z)
const sorted = [...menuItems].sort((a, b) => 
  a.name.localeCompare(b.name)
);

// Sort by price (low to high)
const byPrice = [...menuItems].sort((a, b) => 
  a.price - b.price
);

// Important: Create new array with [...] to avoid modifying original
```

### Searching Data
```javascript
// Find items matching search term
const search = "biryani";
const results = menuItems.filter(item =>
  item.name.toLowerCase().includes(search.toLowerCase())
);
```

---

## React State Patterns

### Basic State
```javascript
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

### Toggle State (Boolean)
```javascript
const [isMenuOpen, setIsMenuOpen] = useState(false);

<button onClick={() => setIsMenuOpen(!isMenuOpen)}>
  {isMenuOpen ? 'Close Menu' : 'Open Menu'}
</button>
```

### Multiple State Variables
```javascript
const [filter, setFilter] = useState('all');
const [sortBy, setSortBy] = useState('name');
const [search, setSearch] = useState('');

// Update each separately
setFilter('spicy');
setSortBy('price');
setSearch('chicken');
```

### State with Objects
```javascript
// ❌ DON'T mutate directly
state.name = 'new value';
setState(state);

// ✅ DO create new object
setState({ ...state, name: 'new value' });
```

### State with Arrays
```javascript
// ❌ DON'T push/modify original
menuItems.push(newItem);
setMenuItems(menuItems);

// ✅ DO create new array
setMenuItems([...menuItems, newItem]);

// Remove item
setMenuItems(menuItems.filter(item => item.id !== idToRemove));

// Update item
setMenuItems(menuItems.map(item =>
  item.id === idToUpdate ? { ...item, name: 'Updated' } : item
));
```

---

## Rendering Lists

### Basic .map() Pattern
```javascript
const items = [
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
];

{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}
```

### .map() with Component
```javascript
{items.map(item => (
  <MenuItem 
    key={item.id}
    id={item.id}
    name={item.name}
    onDelete={() => deleteItem(item.id)}
  />
))}
```

### .map() with Index (⚠️ Use carefully)
```javascript
{items.map((item, index) => (
  <div key={`${item.id}-${index}`}>{item.name}</div>
))}
```

### Filtering Before Display
```javascript
{items
  .filter(item => item.isSpicy === false)
  .map(item => (
    <MenuItem key={item.id} {...item} />
  ))
}
```

### Sorting + Filtering + Display
```javascript
{items
  .filter(item => item.isSpicy === filter)
  .sort((a, b) => a.price - b.price)
  .map(item => (
    <MenuItem key={item.id} {...item} />
  ))
}
```

---

## Conditional Rendering

### Ternary Operator (? :)
```javascript
// Single line
{isSpicy ? '🔥' : '❄️'}

// Multi-line for components
{isSpicy ? (
  <div className="red">Spicy!</div>
) : (
  <div className="green">Mild</div>
)}
```

### Logical AND (&&)
```javascript
// Show element only if condition is true
{isSpicy && <span>🔥 This is spicy!</span>}

// Show nothing if isSpicy is false
{!isSpicy && <span>Very mild</span>}
```

### if-else (Outside JSX)
```javascript
let display;
if (isSpicy) {
  display = <span>🔥 Spicy</span>;
} else {
  display = <span>❄️ Mild</span>;
}

return <div>{display}</div>;
```

### Conditional Classes
```javascript
// Single condition
<div className={isSpicy ? 'bg-red' : 'bg-green'}>
  Item
</div>

// Multiple conditions
<div className={`
  base-style
  ${isSpicy ? 'bg-red' : 'bg-green'}
  ${isExpensive ? 'border-gold' : 'border-gray'}
`}>
  Item
</div>
```

---

## Props Patterns

### Passing Individual Props
```javascript
<MenuItem 
  id={item.id}
  name={item.name}
  price={item.price}
  isSpicy={item.isSpicy}
/>
```

### Spreading Props (Short hand)
```javascript
// Instead of passing each prop individually
<MenuItem {...item} />

// Function receives all props
function MenuItem(props) {
  return <h2>{props.name}</h2>;
}

// Or destructure
function MenuItem({ id, name, price, isSpicy }) {
  return <h2>{name}</h2>;
}
```

### Passing Functions
```javascript
<MenuItem 
  onDelete={() => deleteItem(item.id)}
  onEdit={(newName) => editItem(item.id, newName)}
/>

// In child component
function MenuItem({ onDelete, onEdit }) {
  return (
    <>
      <button onClick={onDelete}>Delete</button>
      <button onClick={() => onEdit('New Name')}>Edit</button>
    </>
  );
}
```

---

## Common Patterns in This Assignment

### Pattern 1: Filter + Display
```javascript
// State for filter
const [showNonSpicyOnly, setShowNonSpicyOnly] = useState(false);

// Calculate filtered array
const filteredItems = showNonSpicyOnly
  ? menuItems.filter(item => !item.isSpicy)
  : menuItems;

// Display
{filteredItems.map(item => <MenuItem key={item.id} {...item} />)}
```

### Pattern 2: Conditional Styling Based on Data
```javascript
<div className={`
  p-6 rounded-lg
  ${item.isSpicy 
    ? 'bg-red-100 border-red-600' 
    : 'bg-green-100 border-green-600'
  }
`}>
  {item.name}
</div>
```

### Pattern 3: Conditional UI Based on State
```javascript
<button 
  className={showNonSpicyOnly ? 'bg-green' : 'bg-orange'}
  onClick={() => setShowNonSpicyOnly(!showNonSpicyOnly)}
>
  {showNonSpicyOnly ? '✓ Showing Non-Spicy' : 'Show Non-Spicy'}
</button>
```

### Pattern 4: Display Count
```javascript
<p>Showing {filteredItems.length} of {menuItems.length} items</p>
```

---

## Tailwind CSS Quick Reference

### Layout
```javascript
// Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// Flex
<div className="flex gap-4 justify-center items-center">

// Full width/height
<div className="w-full h-full">
```

### Spacing
```javascript
// Padding
p-4    // padding all sides
px-4   // padding left & right
py-4   // padding top & bottom
pt-4   // padding top only

// Margin
m-4    // margin all sides
mx-4   // margin left & right
my-4   // margin top & bottom
```

### Colors
```javascript
// Text color
<span className="text-red-600">Red text</span>

// Background color
<div className="bg-green-100">Green background</div>

// Border color
<div className="border-2 border-orange-600">Orange border</div>

// Gradient
<div className="bg-gradient-to-br from-red-100 to-orange-100">
```

### Typography
```javascript
// Font size
<h1 className="text-5xl">Large heading</h1>
<p className="text-sm">Small text</p>

// Font weight
className="font-bold"    // 700
className="font-semibold" // 600
className="font-normal"   // 400

// Text alignment
className="text-center"
className="text-right"
```

### Effects
```javascript
// Shadow
<div className="shadow-lg">Box shadow</div>

// Hover effects
<button className="hover:bg-green-700">
  Background darkens on hover
</button>

<div className="hover:scale-105 transition-transform">
  Scales up on hover
</div>

// Transitions
className="transition-all duration-300"
```

### Responsive Design
```javascript
// Mobile first
className="text-sm md:text-base lg:text-lg"

// Grid responsive
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Hide/show responsive
className="hidden md:block"  // Hide on mobile, show on medium+
className="md:hidden"         // Show on mobile, hide on medium+
```

---

## Debugging Tips

### Console Logging
```javascript
// Check state value
console.log('Current state:', showNonSpicyOnly);

// Check filtered array
console.log('Filtered items:', filteredItems);

// Check props in child component
console.log('Props received:', { id, name, price, isSpicy });
```

### React DevTools
1. Install React DevTools browser extension
2. Open DevTools (F12)
3. Go to Components tab
4. See component tree and props/state values
5. Super useful for debugging!

### Common Error Messages
```
"Each child in a list should have a unique key prop"
→ Add key={item.id} to your .map()

"Cannot read property 'name' of undefined"
→ Check that item/prop exists before accessing properties

"Objects are not valid as a React child"
→ Don't render plain objects, use properties instead
→ ❌ {item}  ✅ {item.name}
```

---

## Performance Tips

### Use useMemo for expensive calculations
```javascript
import { useMemo } from 'react';

const filteredItems = useMemo(() => {
  return menuItems.filter(item => item.isSpicy === false);
}, [menuItems, showNonSpicyOnly]);
```

### Use useCallback for stable function references
```javascript
import { useCallback } from 'react';

const handleDelete = useCallback((id) => {
  setMenuItems(prev => prev.filter(item => item.id !== id));
}, []);
```

---

## Testing with Console

```javascript
// Test filter function
const items = [
  { id: 1, isSpicy: true },
  { id: 2, isSpicy: false },
];

const result = items.filter(item => !item.isSpicy);
console.log(result);  // Should show only id: 2

// Test map function
const components = items.map(item => ({ 
  key: item.id, 
  name: `Item ${item.id}` 
}));
console.log(components);  // Check output structure
```

---

**Use this guide as a quick reference while coding! 💨**

