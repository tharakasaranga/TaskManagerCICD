"use client";

import { useEffect, useState } from "react";


export default function SimpleDashboard() {
    const [name, setName] = useState("Loading...")
    const[count,setCount] = useState(0);


    useEffect(() => {
        console.log("Page is Loading")
        setTimeout(() => {
            setName("John Doe");
        }, 2000);
    },[]);


    return(
        <div>
            <h1>Dashboard</h1>

            <p>User Name : <b>{name}</b></p>
            <button 
                onClick={() => setCount(count + 1)}
                style={{ padding: '10px', background: 'blue', color: 'white' }}
            >
                Click Me
            </button>

        </div>


    );

    

}