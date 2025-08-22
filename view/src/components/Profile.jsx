import React, { useEffect, useState } from 'react';

export default function Profile() {
    const [User, setUser] = useState(null);
            const fetchUser = async () => {
                try {
                    const response = await fetch("http://localhost:8000/me");
    
                    if (!response.ok) {
                        throw new Error(`Error ${response.status}: ${response.statusText}`);
                    }
                    const user = await response.json();
                    setUser(user);
                } catch (error) {
                    console.log(error);
                }
            };
            fetchUser();
 
        if (!User) {
            return <p>Loading...</p>;
        }
    return(
        <>
        <h1>this is user profile</h1>
        <p>{User}</p>
        </>
    );
}