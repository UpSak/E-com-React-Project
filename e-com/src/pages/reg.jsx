import './reg.css'
import { useState } from 'react';

function Home() {
  const [formdata, setformdata] = useState({
    fname: "",
    lname: "",
    email: "",
    password: ""
  });

  const handlechange = (e) => {
    setformdata((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) =>{
    e.preventDefault();

    try{
      const res = await fetch("http://localhost:8080/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formdata)
      });

      const data = await res.json();
      console.log(data);
    } catch(err){
      console.log(err);
    }
  }


  return (
    <form onSubmit={handleSubmit}>
        <input placeholder="First Name" name='fname' onChange={handlechange}></input>
        <input placeholder="Surname" name ="lname" onChange={handlechange}></input>
        <input placeholder="Email" name ="email" onChange={handlechange}></input>
        <input placeholder="Password" name = "password" onChange={handlechange}></input>
        <button type='submit'> Submit </button>
    </form>
  );
}

export default Home;