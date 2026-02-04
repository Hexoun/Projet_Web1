import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { useEffect, useState } from "react"


function Classement() {

    const [users, setUsers] = useState([])

    useEffect(() => {
    const fetchClassement = async () => {
        try {
            const res = await fetch("http://localhost:3000/classement")
            const data = await res.json()
            setUsers(data)
        } catch (err) {
            console.error(err)
        }
    }

    fetchClassement()
    }, [])

    return(
    <>
        <Navbar/>
        <p>Classement</p>

        <ol>
            {users.map((user, index) =>(
                <li key={`${user.username}-${index}`}>{user.username} {user.total_point}</li>
            ))}
        </ol>

        <Footer/>
    </>
    );
}

export default Classement
