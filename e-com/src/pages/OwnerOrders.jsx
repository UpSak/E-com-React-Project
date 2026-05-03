import { useEffect, useState } from "react";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/admin/orders", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div>
      <h1>All Orders</h1>

      {orders.map(order => (
        <div key={order.order_id}>
          <h3>Order #{order.order_id}</h3>
          <p>User: {order.email}</p>
          <p>Total: £{order.total}</p>
          <p>{new Date(order.created_at).toLocaleString()}</p>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;