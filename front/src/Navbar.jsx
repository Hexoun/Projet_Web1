import './css/nav.css'
import {Link} from 'react-router-dom'

function Navbar() {
    return(
        <header>
            <h1>CodeArena</h1>
            <nav>
            <Link to="/Accueil"className ="nav">Accueil</Link>
            <Link  to='/Defi'className ="nav">Défi</Link>
            <Link  to='/Classement'className ="nav">Classement</Link>
            <Link  to='/Login'className ="nav">Login</Link>
            <Link  to='/Register'className ="nav">Register</Link>
        </nav>
        </header>
    );
}

export default Navbar
