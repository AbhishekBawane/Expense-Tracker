import React, { useState, useEffect } from "react";
import "./App.css";
import RecentTransactions from "./RecentTransaction";
import TopExpenses from "./TopExpanse";
import PieExpenseChart from "./PieChart";



function App() {
  const [expenses, setExpenses] = useState([]);
  const [balance, setBalance] = useState(5000);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isIncomeModalOpen, setIsIncomeModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: "", price: "", category: "Food", date: "" });
  const [editExpenseId, setEditExpenseId] = useState(null);
  const [isMounted, setIsMounted] = useState(false);


   useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    const storedBalance = JSON.parse(localStorage.getItem("balance")) || 5000;
    setExpenses(storedExpenses);
    setBalance(storedBalance);
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("expenses", JSON.stringify(expenses));
    }
  }, [expenses, isMounted]);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("balance", JSON.stringify(balance));
    }
  }, [balance, isMounted]);


 const handleAddIncome = (price) => {
  if (!price || Number(price) <= 0) return alert("Enter a valid price!");
  setBalance((prev) => prev + Number(price));
};


  const handleAddExpense = (e) => {
    e.preventDefault();
    const { title, price, category, date } = formData;
    if (!title || !price) return;

      if (Number(price) > balance) {
    alert("❌ Insufficient balance! Please add more income before spending.");
    return;
  }

    const newExpense = {
      id: Date.now(),
      title,
      price: Number(price),
      category,
    date: date || new Date().toLocaleDateString(),
    };

    setExpenses([...expenses, newExpense]);
    setBalance(balance - Number(price));
    setIsModalOpen(false);
    setFormData({ title: "", price: "", category: "Food", date: "" });
  };

  const handleDelete = (id, price) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
    setBalance(balance + Number(price));
  };

  const handleEdit = (expense) => {
    setEditExpenseId(expense.id);
    setFormData({
      title: expense.title,
      price: expense.price,
      category: expense.category,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateExpense = (e) => {
    e.preventDefault();
    const { title, price, category } = formData;
    if (!title || !price) return;

    const updatedExpenses = expenses.map((exp) => {
      if (exp.id === editExpenseId) {
        // Adjust balance correctly
        const balanceDiff = exp.price - Number(price);
        setBalance((prev) => prev + balanceDiff);
        return {
          ...exp,
          title,
          price: Number(price),
          category,
          date: new Date().toLocaleDateString(),
        };
      }
      return exp;
    });

    setExpenses(updatedExpenses);
    setIsEditModalOpen(false);
    setEditExpenseId(null);
    setFormData({ title: "", price: "", category: "Select Catefory" });
  };

  const totalExpense = expenses.reduce((sum, e) => sum + e.price, 0);

  return (
    <div>
      <header>
        <h1 style={{marginLeft: "20px"}}>Expense Tracker</h1>
      </header>

      <div className="cards-container">
        <div className="card balance wallet-card">
          <h2>Wallet Balance:<span> ₹{balance}</span></h2>
          <button className="add-income"  onClick={() => setIsIncomeModalOpen(true)}>+ Add Income</button>
        </div>

        <div className="card expence expense-card">
          <h2>Expenses:<span> ₹{totalExpense}</span></h2>
          <button className="add-expense" onClick={() => setIsModalOpen(true)}>+ Add Expense</button>
        </div>
   
      <PieExpenseChart  expenses={expenses}/>
    </div>
<div className="lower-chat">
  <RecentTransactions
        expenses={expenses}
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />
    
   <TopExpenses expenses={expenses} />      
   
</div>
      

      {/* Add Expense Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add Expense</h2>
            <form className="modal-form" onSubmit={handleAddExpense}>
             <input
  type="text"
  name="title"
  placeholder="Title"
  value={formData.title}
  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
/>
<input
  type="number"
  name="price"
  placeholder="Price"
  value={formData.price}
  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
/>

              <select
                value={formData.category}
                name="category"
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Shopping">Shopping</option>
              </select>
                <input
                  type="date"
                  name="date"
                   value={formData.date || ""}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                   />
              <div className="modal-buttons">
                <button type="submit" className="add-btn">Add Expense</button>
                <button type="button" className="cancel-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Expense Modal */}
      {isEditModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Expense</h2>
            <form className="modal-form" onSubmit={handleUpdateExpense}>
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
              <input
                type="number"
                placeholder="Amount"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Shopping">Shopping</option>
              </select>
              <div className="modal-buttons">
                <button type="submit" className="add-btn">Update</button>
                <button type="button" className="cancel-btn" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Income Modal */}
      {isIncomeModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add Income</h2>
            <form
              className="modal-form"
              onSubmit={(e) => {
                e.preventDefault();
                const price = e.target.income.value;
                if (price) handleAddIncome(price);
                e.target.reset();
                setIsIncomeModalOpen(false);
              }}
            >
              <input type="number" placeholder="Income Amount" name="income" required />

              <div className="modal-buttons">
                <button type="submit" className="add-btn">Add Balance</button>
                <button type="button" className="cancel-btn" onClick={() => setIsIncomeModalOpen(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
