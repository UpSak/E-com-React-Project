import { useState } from "react";
import './addcomic.css';

function AddComic() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image_url: "",
    category: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      console.log(data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Comic name" name="name" onChange={handleChange}></input>

      <input placeholder="Description" name="description" onChange={handleChange}></input>

      <input placeholder="Price" name="price" onChange={handleChange}></input>

      <input placeholder="Image URL" name="image_url" onChange={handleChange}></input>

      <input placeholder="Category (dc / marvel)" name="category" onChange={handleChange}></input>

      <button type="submit">Submit</button>
    </form>
  );
}

export default AddComic;