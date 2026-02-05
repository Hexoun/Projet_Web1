import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { useState } from "react"
import './css/login.css'
function Login() {

    const [username, setUserName] = useState("");
    const [mdp, setMdp] = useState("");
    const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
    const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, mdp })
    });
    
    } catch (err) {
        console.error(err);
        throw(err);
    }
};

    return(
    <>
        <Navbar/>
        <div className='login'>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor='username'>username:</label>
            <input
                type="text"
                onChange={(e) => setUserName(e.target.value)}
                required
            />

            <label htmlFor='mdp'>password:</label>
            <input
                type="password"
                onChange={(e) => setMdp(e.target.value)}
                required
            />

            <button>login</button>
        </form>
        </div>
        <Footer/>
    </>
    );
}

export default Login