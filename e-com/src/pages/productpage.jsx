import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductPage(){
    const { id } = useParams();
    const [product, setPorduct] = useState(null);

    useEffect(() =>{
        fetch(`http://localhost:8080/products/${id}`)
        .then(res => res.json())
        .then(data => setPorduct(data))
        .catch(err => console.log(err));
    }, [id]);

    const addToCart = async (id) => {
        await fetch("http://localhost:8080/cart/add", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ productId: id })
  });
};
    return(
        <div>
            <h1>{product.name}</h1>
            <img
            src = {product.imgage_url}
            style = {{ width: "400px"}}
            alt = {product.name}
            />

            <p>{product.description}</p>
            <p>{product.price}</p>

        <button onClick={() => addToCart(product.id)}> Add to Cart </button>
        </div>
    );
}

export default ProductPage;