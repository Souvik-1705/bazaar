import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { signUpUser } from '../../redux/AuthSlice';
import "./Signup.css";

function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSignup = async () => {
        try {
            await dispatch(signUpUser({ email, password })).unwrap();
            navigate("/login");
        } catch (error) {
            alert("Signup failed: " + error.message);
        }
    }

    return (
        <div className='signup-container'>
            <div className='signup-box'>
                <h2>📝 Sign Up</h2>
                <input type='email' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                <button onClick={handleSignup}>Sign Up</button>

                <p>
                    Already a user? <Link to="/login">Login here</Link>
                </p>
            </div>
        </div>
    )
}

export default Signup