import { useState } from "react";
import axios from "axios";

function Login({ setToken }) {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const login = async () => {

    const res = await axios.post("http://localhost:5000/login",{
      email,
      password
    });

    localStorage.setItem("token",res.data.token);
    setToken(res.data.token);   // 🔥 important

    alert("Login successful");
  };

  const signup = async () => {
    await axios.post("http://localhost:5000/signup",{
      email,
      password
    });

    alert("Signup successful. Now login.");
  };

  return (
    <div style={{marginTop:"100px",textAlign:"center"}}>

      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <br/><br/>

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <br/><br/>

      <button onClick={login}>Login</button>

      <br/><br/>

      <button onClick={signup}>
        Sign Up
      </button>

    </div>
  );
}

export default Login;