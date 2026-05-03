import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

function Analytics() {
  const [chartData, setChartData] = useState([]);
  const [type, setType] = useState("weekly");

  const [totalRevenue, setTotalRevenue] = useState(0);
  const [topProducts, setTopProducts] = useState([]);

  // Chart
  useEffect(() => {
    fetch(`http://localhost:8080/analytics/${type}`, {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setChartData(data));
  }, [type]);

  // Total revenue
  useEffect(() => {
    fetch("http://localhost:8080/analytics/total", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setTotalRevenue(data.revenue));
  }, []);

  // Top products
  useEffect(() => {
    fetch("http://localhost:8080/analytics/top-products", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setTopProducts(data));
  }, []);

  return (
    <div>
      <h2>Analytics</h2>

      {/* 💰 TOTAL */}
      <h3>Total Revenue: £{Number(totalRevenue).toFixed(2)}</h3>

      {/* 🏆 TOP PRODUCTS */}
      <h3>Top 5 Comics This Month</h3>
      <ul>
        {topProducts.map((p, index) => (
          <li key={index}>
            {p.name} — {p.total_sold} sold
          </li>
        ))}
      </ul>

      {/* 🔘 FILTER */}
      <button onClick={() => setType("weekly")}>Weekly</button>
      <button onClick={() => setType("monthly")}>Monthly</button>
      <button onClick={() => setType("yearly")}>Yearly</button>

      {/* 📊 CHART */}
      <LineChart width={500} height={300} data={chartData}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="revenue" />
      </LineChart>
    </div>
  );
}

export default Analytics;