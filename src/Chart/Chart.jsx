// BarChartComponent.jsx
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const Chart = ({ lawyer }) => {
  const data = [{ name: lawyer.name, fee: Number(lawyer.ConsultationFee) }];

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="text-lg font-semibold mb-2 text-center">{lawyer.name}</h3>
      <BarChart width={250} height={150} data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="fee" fill="#3182ce" />
      </BarChart>
    </div>
  );
};

export default Chart;
