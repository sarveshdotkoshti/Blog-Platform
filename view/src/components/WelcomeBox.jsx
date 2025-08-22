import React from 'react';

import '../components style/WelcomeBox.css'
import Login from './Login';
import SignUp from './SignUp';

export default function WelcomeBox() {

    return (
        <div className="container">
            <h1 className="heading">Welcome to BlogAura</h1>
            <p className="message">
                We're excited to have you here! Please log in or sign up to continue. 
            </p>
            <Login/>
            <SignUp/>
            </div>
    );
}

