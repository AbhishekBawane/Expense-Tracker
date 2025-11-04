import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import './App.css' ;


const COLORS = ["#8A2BE2", "#FF8C00", "#FFD700"]; // Food, Entertainment, Travel
const defaultCategories = ["Food", "Entertainment", "Travel"];

function PieExpenseChart({ expenses }) {
  const [categoryData, setCategoryData] = useState(
    defaultCategories.map((cat, index) => ({
      name: cat,
      value: 0,
      fill: COLORS[index % COLORS.length],
    }))
  );

  useEffect(() => {
    if (expenses && expenses.length > 0) {
      const totals = expenses.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + Number(curr.price);
        return acc;
      }, {});

      const updatedData = defaultCategories.map((cat, index) => ({
        name: cat,
        value: totals[cat] || 0,
        fill: COLORS[index % COLORS.length],
      }));

      setCategoryData(updatedData);
    } else {
      setCategoryData(
        defaultCategories.map((cat, index) => ({
          name: cat,
          value: 0,
          fill: COLORS[index % COLORS.length],
        }))
      );
    }
  }, [expenses]);

  return (
    <div className="pieChart">
      <PieChart width={400} height={250}>
        <Pie
          data={categoryData}
          cx="50%"
          cy="50%"
          outerRadius={90}
          dataKey="value"
          labelLine={false}
        >
          {categoryData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default PieExpenseChart;
