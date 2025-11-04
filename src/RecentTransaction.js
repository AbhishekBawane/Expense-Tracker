import React from "react";
import { FaUtensils, FaPlane, FaTv, FaShoppingBag } from "react-icons/fa";

const categoryIcons = {
  Food: <FaUtensils />,
  Travel: <FaPlane />,
  Entertainment: <FaTv />,
  Shopping: <FaShoppingBag />,
};

const RecentTransactions = ({ expenses, handleDelete, handleEdit }) => {
  return (
    <div className="transaction-card">
      <h2>Recent Transactions</h2>
    <div>
     
      {expenses.length === 0 ? (
        <p>No transactions yet</p>
      ) : (
        expenses.map((exp) => (
         <div className="transaction-item">
         <div className="left">
            <h4>{categoryIcons[exp.category]}</h4>
            <div>
                 <div className="title">{exp.title}</div>
                 <div className="date">{exp.date}</div>
            </div>    
        </div>
        <div className="right">
              <div className="amount">₹{exp.price}</div>
              <button className="edit" onClick={() => handleEdit(exp)}>✏️</button>
               <button className="delete" onClick={() => handleDelete(exp.id, exp.price)}>🗑️</button>
        </div>
   </div>

        ))
      )}
    </div>
</div>
  );
};

export default RecentTransactions;
