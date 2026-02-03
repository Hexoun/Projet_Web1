import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { useState } from "react"


function Classement() {

    const [username, setUserName] = useState("");
    const [point, setPoint] = useState("");
    
    try {
    const res = async (e) => await fetch("http://localhost:3000/classement", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, point })
    });
    
    } catch (err) {
        console.error(err);
        throw(err);
    }
;

    return(
    <>
        <Navbar/>
        <p>Classement</p>


        <Footer/>
    </>
    );
}

export default Classement
