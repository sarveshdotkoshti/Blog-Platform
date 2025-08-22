import React, { useState } from 'react';
import { useNavigate,Link } from 'react-router-dom';
import '../components style/Login.css';


function SignUp() {
    const [username, setUsername] = useState(''); 
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate(); 

    const handleSignUp = async (e) => {
        e.preventDefault();

        const response = await fetch('http://localhost:3000/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (response.ok) {
            alert('Sign-up successful!');
            navigate('/login'); // Redirect to login page after successful signup
        } else {
            alert('Sign-up failed.');
        }
    };

    return (
        <form className='login-form' onSubmit={handleSignUp}>
            <h1>New Here! Create a new account...</h1>
            
            <div class="form-control">
                <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />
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
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <label>
                <span style={{ transitionDelay: '0ms' }}>E</span>
                <span style={{ transitionDelay: '50ms' }}>m</span>
                <span style={{ transitionDelay: '100ms' }}>a</span>
                <span style={{ transitionDelay: '150ms' }}>i</span>
                <span style={{ transitionDelay: '200ms' }}>l</span>
            </label>
            </div>

            <div class="form-control">
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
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
            <span class="button_top"> Sign Up </span>
            </button>   
            <span>Already have account.<Link to={"/login"}> Login</Link></span>      
        </form>
    );
}

export default SignUp;

            
             