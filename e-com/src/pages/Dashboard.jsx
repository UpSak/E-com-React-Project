import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Analytics from "./analytics";

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

useEffect(() => {
  fetch("http://localhost:8080/me", {
    credentials: "include"
  })
    .then(res => {
      if (!res.ok) {
        navigate("/login");
        return;
      }
      return res.json();
    })
    .then(data => {
      if (data) setUser(data);
    });
}, [navigate]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h1>Dashboard</h1>

      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

      {/* 👤 USER DASHBOARD */}
      {user.role === "user" && (
        <div>
          <h2>Your Account</h2>

          <Link to="/cart">
            <button>View Cart</button>
          </Link>

          <Link to="/orders">
            <button>Order History</button>
          </Link>

        </div>
      )}

      {/* 👑 OWNER DASHBOARD */}
      {user.role === "owner" && (
        <div>
          <h2>Owner Panel</h2>

          <Analytics/>

          <Link to="/add-product">
            <button>Add Product</button>
          </Link>

          <Link to="/manage-products">
            <button>Manage Products</button>
          </Link>

          <Link to="/admin/orders">
            <button>View All Orders</button>
          </Link>

        </div>
      )}

    </div>
  );
}

export default Dashboard;