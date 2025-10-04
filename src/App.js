import React, { useState } from "react";
import "./App.css";

function App() {
  const [groceries, setGroceries] = useState([
    { id: 1, name: "Apple", quantity: 5 },
    { id: 2, name: "Milk", quantity: 2 },
    { id: 3, name: "Bread", quantity: 1 }
  ]);

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleAddGrocery = (e) => {
    e.preventDefault();
    if (!name || !quantity) return;

    const newGrocery = {
      id: groceries.length + 1,
      name,
      quantity: parseInt(quantity, 10)
    };

    setGroceries([...groceries, newGrocery]);
    setName("");
    setQuantity("");
  };

  return (
    <div className="app-container">
      <h2>Grocery List</h2>
      <ul className="grocery-list">
        {groceries.map((item) => (
          <li key={item.id} className="grocery-item">
            <span>ID: {item.id}</span> | <span>Name: {item.name}</span> |{" "}
            <span>Quantity: {item.quantity}</span>
          </li>
        ))}
      </ul>

      <h3>Add New Grocery Item</h3>
      <form onSubmit={handleAddGrocery} className="grocery-form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="input-field"
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
          className="input-field"
        />
        <button type="submit" className="add-button">Add Grocery</button>
      </form>
    </div>
  );
}

export default App;
