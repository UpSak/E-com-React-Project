import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/cart", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => setCartItems(data))
      .catch(err => console.log(err));
  }, []);

  const removeItem = async (id) => {
    try {
      await fetch(`http://localhost:8080/cart/remove/${id}`, {
        method: "DELETE",
        credentials: "include"
      });

      setCartItems(prev => prev.filter(item => item.id !== id));

    } catch (err) {
      console.log(err);
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h1>Your Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{ marginBottom: "20px" }}>
              <Link to={`/product/${item.product_id}`} style={{ textDecoration: "none", color: "black" }}>
                
                <img
                  src={item.image_url}
                  width="80"
                  alt={item.name}
                />

                <h3>{item.name}</h3>
              </Link>

              <p>£{item.price}</p>
              <p>Quantity: {item.quantity}</p>

              <button onClick={() => removeItem(item.id)}>
                Remove
              </button>

            </div>
          ))}

          <h2>Total: £{total.toFixed(2)}</h2>
        </>
      )}
    </div>
  );
}

export default Cart;