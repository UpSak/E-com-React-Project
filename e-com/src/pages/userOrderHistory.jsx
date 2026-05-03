import { useEffect, useState } from "react";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/orders", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div>
      <h1>Your Orders</h1>

      {orders.map(item => (
        <div key={item.order_id}>
          <h3>Order #{item.order_id}</h3>
          <p>{new Date(item.created_at).toLocaleString()}</p>

          <img src={item.image_url} width="80" />
          <p>{item.name}</p>
          <p>Quantity: {item.quantity}</p>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default OrderHistory;