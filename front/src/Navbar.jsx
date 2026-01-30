import './css/nav.css'
import {Link} from 'react-router-dom'

function Navbar() {
    return(
        <header>
            <h1>CodeArena</h1>
            <nav>
            <Link to="/Accueil"class ="nav">Accueil</Link>
            <Link  to='/Defi'class ="nav">Défi</Link>
            <Link  to='/Classement'class ="nav">Classement</Link>
            <Link  to='/Login'class ="nav">Login</Link>
            <Link  to='/Register'class ="nav">Register</Link>
        </nav>
        </header>
    );
}

export default Navbar
