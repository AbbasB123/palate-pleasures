import { useState } from "react";



function Login() {



  const [email,setEmail]=useState("");

  const [password,setPassword]=useState("");



  function handleSubmit(e){

    e.preventDefault();



    fetch("http://localhost:5000/auth/login",{

      method:"POST",

      headers:{"Content-Type":"application/json"},

      body:JSON.stringify({email,password})

    })

    .then(res=>res.json())

    .then(data=>{



      if(data.error){

        alert("Invalid login");

        return;

      }



      localStorage.setItem("token",data.token);

      localStorage.setItem("user_id",data.user_id);



      alert("Login success");

    });

  }



  return (

    <div className="container mt-5">

      <h2>Login</h2>



      <form onSubmit={handleSubmit}>



        <input className="form-control mt-2" placeholder="Email"

          value={email} onChange={e=>setEmail(e.target.value)} />



        <input className="form-control mt-2" placeholder="Password" type="password"

          value={password} onChange={e=>setPassword(e.target.value)} />



        <button className="btn btn-primary mt-3">Login</button>



      </form>

    </div>

  );

}



export default Login;

