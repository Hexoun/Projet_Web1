import {BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Accueil from './Accueil.jsx'
import Defi from './Defi.jsx'
import Classement from './Classement.jsx'
import Login from './Login.jsx'
import Register from './Register.jsx'
import { useEffect, useState } from "react";

function App() {
    const [message, setMessage] = useState("");
    useEffect(() => {
    fetch("http://localhost:3000")
        .then(res => res.json())
        .then(data => setMessage(data.message));
    }, []);

    return(
    <Router>
            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/Accueil" element={<Accueil />} />
                <Route path="/Defi" element={<Defi />} />
                <Route path="/Classement" element={<Classement />} />
                <Route path="/Login" element={<Login />} />
                <Route path="/Register" element={<Register />} />
            </Routes>
    </Router>

    
    );}

export default App
