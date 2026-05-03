import { useState } from "react";

function Login(){
    const [data, setdata] = useState({
        email: "",
        password: ""
    });

    const datachange = (e) => {
        setdata((prev) =>({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handlesubmit = async(e) =>{
        e.preventDefault();

        try{
            const res = await fetch("http://localhost:8080/login",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify(data)
            });

            const result = await res.json();
            console.log(result);

            if(res.ok){
                alert("Login success")
            }else{
                alert(result.message);
            }
        }catch (err){
            console.log(err);
        }
    };

    return(
        <form onSubmit={handlesubmit}>
            <input placeholder="email" name ="email" onChange={datachange}></input>
            <input placeholder="password" name ="password" onChange={datachange}></input>
            <button type = "submit"> Submit</button>
        </form>
    )
}

export default Login;