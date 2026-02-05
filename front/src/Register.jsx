import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { useState } from "react"
import './css/register.css'

function Register() {
    const [username, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [mdp, setMdp] = useState("");
    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
    const res = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, mdp })
    });

    } catch (err) {
        console.error(err);
        throw(err);
    }
};


    return(
    <>
        <Navbar/>
        <div className='register'>
        <p>Register</p>
        <form onSubmit={handleSubmit}>
            <label htmlFor='username'>username:</label>
            <input
                type="text"
                onChange={(e) => setUserName(e.target.value)}
                required
            />

            <label htmlFor='email'>email:</label>
            <input
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <label htmlFor='mdp'>password:</label>
            <input
                type="password"
                onChange={(e) => setMdp(e.target.value)}
                required
            />

            <button>register</button>
        </form>
        </div>
        <Footer/>
    </>
    );
}

export default Register
