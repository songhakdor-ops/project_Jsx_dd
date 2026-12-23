import "./Register.css";

import React, { useState } from 'react';

const MENU_ITEMS = [
  { id: 1, name: 'Amok Trey (Fish Amok)', category: 'Khmer', price: 6.50, description: 'Steamed coconut fish curry served in a banana leaf cup.' },
  { id: 2, name: 'Lok Lak (Beef)', category: 'Khmer', price: 7.00, description: 'Stir-fried marinated beef cubes with lime-pepper dipping sauce.' },
  { id: 3, name: 'Margherita Pizza', category: 'Western', price: 9.50, description: 'Classic tomato sauce, fresh mozzarella, and basil.' },
  { id: 4, name: 'Cheeseburger & Fries', category: 'Western', price: 8.00, description: 'Grilled beef patty with cheddar, lettuce, and crispy fries.' },
  { id: 5, name: 'Iced Khmer Coffee', category: 'Drinks', price: 2.50, description: 'Strong roasted coffee sweetened with condensed milk over ice.' },
  { id: 6, name: 'Fresh Coconut', category: 'Drinks', price: 2.00, description: 'Chilled young coconut served whole.' },
];

export default function Register() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);

  const categories = ['All', 'Khmer', 'Western', 'Drinks'];

  const filteredMenu = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === item.id);
      if (existing) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prevCart, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <header style={{ borderBottom: '2px solid #eee', paddingBottom: '15px', marginBottom: '20px' }}>
        <h1>🍜 Food Order App</h1>
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: '8px', width: '100%', maxWidth: '300px', fontSize: '16px' }}
        />
      </header>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: '2', minWidth: '300px' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '8px 16px',
                  cursor: 'pointer',
                  backgroundColor: selectedCategory === cat ? '#ff6b00' : '#f0f0f0',
                  color: selectedCategory === cat ? '#fff' : '#333',
                  border: 'none',
                  borderRadius: '4px',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gap: '15px' }}>
            {filteredMenu.map((item) => (
              <div
                key={item.id}
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '15px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 5px 0' }}>{item.name}</h3>
                  <p style={{ margin: '0 0 8px 0', color: '#666', fontSize: '14px' }}>{item.description}</p>
                  <strong>${item.price.toFixed(2)}</strong>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  style={{
                    padding: '8px 14px',
                    backgroundColor: '#28a745',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  + Add
                </button>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            flex: '1',
            minWidth: '250px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            height: 'fit-content',
            backgroundColor: '#fafafa',
          }}
        >
          <h2>🛒 Your Cart</h2>
          {cart.length === 0 ? (
            <p style={{ color: '#888' }}>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '10px',
                    borderBottom: '1px solid #eee',
                    paddingBottom: '8px',
                  }}
                >
                  <div>
                    <div>{item.name}</div>
                    <small>${item.price.toFixed(2)} x {item.qty}</small>
                  </div>
                  <div style={{ display: 'flex', gap: '5px' }}>
                    <button onClick={() => removeFromCart(item.id)}>-</button>
                    <button onClick={() => addToCart(item)}>+</button>
                  </div>
                </div>
              ))}
              <h3>Total: ${totalPrice.toFixed(2)}</h3>
              <button
                onClick={() => {
                  alert(`Order placed! Total: $${totalPrice.toFixed(2)}`);
                  setCart([]);
                }}
                style={{
                  width: '100%',
                  padding: '10px',
                  backgroundColor: '#ff6b00',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '16px',
                  cursor: 'pointer',
                }}
              >
                Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
