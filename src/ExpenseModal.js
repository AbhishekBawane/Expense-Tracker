import React, { useState } from "react";
import "./App.css";

const ExpenseModal = ({ type, onClose, onAdd }) => {
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(type, amount, category, title);
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{type === "income" ? "Add Income" : "Add Expense"}</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          {
            type ==="expense" && (
              <input type ="text" 
              placeholder="Title"
              value ={title}
              onChange={(e) => setTitle(e.target.value)}></input>
            )
          }
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          {type === "expense" && (
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Food</option>
              <option>Entertainment</option>
              <option>Travel</option>
            </select>
          )}
          <div className="modal-buttons">
            <button className="add-btn" type="submit ">{type === "income" ? "Add Income" : "Add Expense"}</button>
            <button className="cancel-btn" type="button " onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExpenseModal;
