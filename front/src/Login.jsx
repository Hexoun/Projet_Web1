import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { useState } from "react"

function Login() {

    const [pseudo, setPseudo] = useState("");
    const [mdp, setMdp] = useState("");
    const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
    const res = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pseudo, mdp })
    });
    
    } catch (err) {
        console.error(err);
        throw(err);
    }
};

    return(
    <>
        <Navbar/>
        <p>Login</p>
        <form onSubmit={handleSubmit}>
            <label htmlFor='pseudo'>pseudo:</label>
            <input
                type="text"
                onChange={(e) => setPseudo(e.target.value)}
                required
            />

            <label htmlFor='mdp'>Mdp:</label>
            <input
                type="text"
                onChange={(e) => setMdp(e.target.value)}
                required
            />

            <button>login</button>
        </form>
        <Footer/>
    </>
    );
}

export default Login