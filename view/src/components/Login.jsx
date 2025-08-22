import React, { useState } from 'react';
import { useNavigate,Link } from 'react-router-dom';

import '../components style/Login.css';

function Login() {
    const [identifier, setIdentifier] = useState(''); // Can be email or username
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try{
            const response = await fetch('http://localhost:8000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ identifier, password }),
                credentials: 'include', // Important for sending cookies
            });
    
            if (response.ok) {
                alert('Login successful!');
                navigate('/posts');
            } else {
                alert('Login failed.');
            }
        } catch(err) {
            alert('error while loging in');
        }
    };

    return (
        <form className='login-form' onSubmit={handleLogin}>
            <h1 class='head'>Hello user ! Login to continue...</h1>
            <div class="form-control">
            <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required/>                
                <label>
                <span style={{ transitionDelay: '0ms' }}>U</span>
                <span style={{ transitionDelay: '50ms' }}>s</span>
                <span style={{ transitionDelay: '100ms' }}>e</span>
                <span style={{ transitionDelay: '150ms' }}>r</span>
                <span style={{ transitionDelay: '200ms' }}>n</span>
                <span style={{ transitionDelay: '250ms' }}>a</span>
                <span style={{ transitionDelay: '300ms' }}>m</span>
                <span style={{ transitionDelay: '350ms' }}>e</span>
                </label>
            </div>
            <div class="form-control">
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required />

                <label>
                <span style={{ transitionDelay: '0ms' }}>P</span>
                <span style={{ transitionDelay: '50ms' }}>a</span>
                <span style={{ transitionDelay: '100ms' }}>a</span>
                <span style={{ transitionDelay: '150ms' }}>s</span>
                <span style={{ transitionDelay: '200ms' }}>w</span>
                <span style={{ transitionDelay: '250ms' }}>o</span>
                <span style={{ transitionDelay: '300ms' }}>r</span>
                <span style={{ transitionDelay: '350ms' }}>d</span>
                </label>
            </div>
            <button type="submit">
            <span class="button_top"> Login </span>
            </button>    
            <span>Don't have account.<Link to={"/signup"}> SignUp</Link></span>    
         </form>
    );
}

export default Login;
