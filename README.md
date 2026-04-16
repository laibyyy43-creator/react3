# 🍚 Biryani Junction - Restaurant Menu Assignment

A complete React application demonstrating **dynamic rendering**, **state management**, **conditional rendering**, **array filtering**, and **Tailwind CSS styling**.

## 📚 Learning Concepts Covered

### 1. **React Lists & Keys (.map())**
- Located in: [App.js](App.js) lines 45-55
- **Concept**: The `.map()` method loops through the `menuItems` array and creates a `<MenuItem />` component for each item
- **Why Keys Matter**: Every item must have a unique `key` prop. React uses keys to identify which items have changed, been added, or removed
- **Error Prevention**: Without unique keys, React throws a red warning in the console

```javascript
{filteredItems.map((item) => (
  <MenuItem 
    key={item.id}  // ✅ UNIQUE key required!
    id={item.id}
    name={item.name}
    price={item.price}
    isSpicy={item.isSpicy}
  />
))}
```

### 2. **React State (useState)**
- Located in: [App.js](App.js) lines 22-26
- **Concept**: State stores whether to show all items or only non-spicy items
- **How It Works**: `useState()` returns a state variable and a function to update it
- **State Updates**: Clicking the button toggles `showNonSpicyOnly` between `true` and `false`

```javascript
const [showNonSpicyOnly, setShowNonSpicyOnly] = useState(false);
```

### 3. **Array Filter (ES6)**
- Located in: [App.js](App.js) lines 28-31
- **Concept**: The `.filter()` method creates a new array with only non-spicy items when the button is clicked
- **Logic**: 
  - If `showNonSpicyOnly` is `true`: Show only items where `isSpicy === false`
  - If `showNonSpicyOnly` is `false`: Show all items

```javascript
const filteredItems = showNonSpicyOnly 
  ? menuItems.filter(item => item.isSpicy === false)
  : menuItems;
```

### 4. **Conditional Rendering (Ternary Operator)**
- Located in: [MenuItem.js](MenuItem.js) and [App.js](App.js)
- **Concept**: Use the `condition ? valueIfTrue : valueIfFalse` pattern to change UI based on data
- **Examples**:
  - Show 🔥 emoji for spicy items, ❄️ for non-spicy
  - Red background for spicy, green for non-spicy
  - Different button text and colors based on filter state

```javascript
{isSpicy ? (
  <span className="ml-2 text-2xl">🔥</span>
) : (
  <span className="ml-2 text-2xl">❄️</span>
)}
```

## 📂 Project Structure

```
d:\react3\
├── public/
│   └── index.html          # Main HTML entry point
├── App.js                  # Main component with menu data & state logic
├── App.css                 # App-specific styles
├── MenuItem.js             # Menu item card component
├── index.js                # React app bootstrap
├── index.css               # Global styles
└── package.json            # Dependencies & scripts
```

## 🎯 Features

✅ **Dynamic Menu Array** - 8 menu items with different spice levels
✅ **.map() Loop** - Renders MenuItem component for each item with unique `key` prop
✅ **State Management** - "Show Non-Spicy Only" button filters the menu
✅ **Array Filtering** - Uses `.filter()` to show/hide spicy items
✅ **Conditional Styling** - Tailwind CSS classes change based on `isSpicy` property:
  - Spicy items: Red/orange gradient background, red left border, 🔥 emoji
  - Non-spicy items: Green gradient background, green left border, ❄️ emoji
✅ **Ternary Operators** - Used throughout for conditional rendering
✅ **Responsive Design** - Responsive grid (1 col mobile, 2 col tablet, 3 col desktop)

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm start
```
The app will open at `http://localhost:3000`

### Build for Production
```bash
npm build
```

## 📊 Menu Items Data Structure

```javascript
const menuItems = [
  { 
    id: 1,                    // Unique identifier for key prop
    name: "Chicken Biryani",  // Dish name
    price: 500,               // Price in rupees
    isSpicy: true             // Spice level indicator
  },
  // ... more items
];
```

## 🎨 Styling Details

### Tailwind CSS Classes Used
- **Grid Layout**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- **Gradients**: `bg-gradient-to-br from-red-100 to-orange-100`
- **Responsive Text**: `text-sm md:text-base lg:text-lg`
- **Hover Effects**: `hover:scale-105 transition-transform`
- **Conditional Classes**: Ternary operators build dynamic className strings

### Color Scheme
- **Spicy Items**: Red/Orange theme
- **Non-Spicy Items**: Green/Emerald theme
- **Background**: Amber/Orange gradient (restaurant theme)

## 🔍 Common Beginner Mistakes (Watch Out!)

❌ **Missing Key Props**
```javascript
// ❌ DON'T DO THIS
{items.map(item => <MenuItem />)}  // No key!

// ✅ DO THIS
{items.map(item => <MenuItem key={item.id} />)}
```

❌ **Using Index as Key** (Bad practice)
```javascript
// ⚠️ Avoid this for dynamic lists
{items.map((item, index) => <MenuItem key={index} />)}

// ✅ Use unique identifier
{items.map(item => <MenuItem key={item.id} />)}
```

❌ **Mutating State Directly**
```javascript
// ❌ DON'T DO THIS
menuItems[0].name = "New Name";

// ✅ DO THIS
const newArray = [...menuItems];  // Create new array
newArray[0].name = "New Name";
setMenuItems(newArray);
```

## 🎓 Exercises to Extend This Project

1. **Add a Price Range Filter** - Add another button to filter by price range
2. **Add Sorting** - Sort items by price (low to high) or by name
3. **Add Search** - Search for items by name
4. **Add a Counter** - Track total items in cart
5. **Add Rating System** - Each item has a rating, display with stars
6. **Save Filter to URL** - Use React Router to save filter state in URL
7. **Dark Mode** - Toggle between light and dark theme

## 📝 Key Takeaways

| Concept | Usage | Location |
|---------|-------|----------|
| **.map()** | Loop & render items | [App.js](App.js#L45) |
| **Key Props** | Unique identifier for each item | [App.js](App.js#L46) |
| **useState()** | Toggle filter state | [App.js](App.js#L22) |
| **.filter()** | Create filtered array | [App.js](App.js#L28) |
| **Ternary (? :)** | Conditional styling/rendering | [MenuItem.js](MenuItem.js) & [App.js](App.js) |
| **Props** | Pass data to components | [App.js](App.js#L47-L52) |
| **Tailwind CSS** | Style components with classes | All files |

## 🔗 Helpful Resources

- [W3Schools React Lists](https://www.w3schools.com/react/react_lists.asp)
- [W3Schools React Keys](https://www.w3schools.com/react/react_keys.asp)
- [W3Schools React Conditionals](https://www.w3schools.com/react/react_conditionals.asp)
- [W3Schools Array Filter](https://www.w3schools.com/jsref/jsref_filter.asp)
- [React Official Docs - Lists and Keys](https://react.dev/learn#rendering-lists)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Happy Learning! 🎉** Now you understand how React handles dynamic data with state, lists, filtering, and conditional rendering!
