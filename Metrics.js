import React from "react";
import { PieChart, Pie, Tooltip, Legend } from "recharts";

const Metrics = () => {
  const data = [
    { name: "Accuracy", value: 96 },
    { name: "Precision", value: 94 },
    { name: "Recall", value: 92 },
  ];

  return (
    <div className="metrics">
      <h2>📊 Model Performance</h2>

      <PieChart width={400} height={400}>
        <Pie data={data} dataKey="value" outerRadius={130} label />
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default Metrics;