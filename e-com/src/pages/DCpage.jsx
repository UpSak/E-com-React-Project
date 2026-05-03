import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function DCpage() {
    const [products, setProduct] = useState([]);

    useEffect(() =>{
        fetch("http://localhost:8080/products/category/dc")
        .then(res => res.json())
        .then(data => setProduct(data));
    }, []);

    return (
    <div>
      <h1>DC Comics</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map(product => (
          <div key={product.id}>
            <Link to={`/product/${product.id}`}>
              <img src={product.image_url} width="150" />
              <h3>{product.name}</h3>
            </Link>
            <p>£{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DCpage;