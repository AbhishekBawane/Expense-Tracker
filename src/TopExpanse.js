import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import React, { useState, useEffect } from "react";

// Example data generator (put this near top of your App.js)
const defaultCategories = ["Food", "Entertainment", "Travel"];

function TopExpenses({ expenses }) {
  const [data, setData] = useState(
    defaultCategories.map((cat) => ({ name: cat, value: 0 }))
  );

  useEffect(() => {
    if (expenses && expenses.length > 0) {
      const categoryTotals = expenses.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + Number(item.amount);
        return acc;
      }, {});

      const updated = defaultCategories.map((cat) => ({
        name: cat,
        value: categoryTotals[cat] || 0,
      }));

      setData(updated);
    } else {
      setData(defaultCategories.map((cat) => ({ name: cat, value: 0 })));
    }
  }, [expenses]);

  return (
    <div className="chart-section">
      <h3>Top Expenses</h3>
      <div className="bar-section">
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical">
            <XAxis type="number" />
            <YAxis type="category" dataKey="name" />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" barSize={25} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
  
export default TopExpenses;
