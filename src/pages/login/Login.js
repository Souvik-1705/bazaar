import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../../redux/AuthSlice';
import "./Login.css";

function Login() {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const handleLogin=async()=>{
        try {
            await dispatch(loginUser({email,password})).unwrap();
            navigate("/cart");
        } catch (error) {
            alert("Login failed: " + error.message);
        }
    }
  return (
    <div className="login-container">
        <div className='login-box'>
        <h2>🔐 Login</h2>
        <input type='email'placeholder='Email'value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input type='password'placeholder='Password'value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <button onClick={handleLogin}>Login</button>
        <p>
          New user? <Link to="/signup">Create a new account</Link>
        </p>
        </div>
    </div>
  )
}

export default Login;