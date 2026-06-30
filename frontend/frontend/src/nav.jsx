import {Link} from 'react-router-dom'

export default function Navbar(){
    return (
        <>
            <nav className="navbar">
                <div className="logo">CRUD</div>

                <div className="nav-buttons">
                    <Link to="/">
                    <button>Login</button>
                    </Link>
                    <Link to="/signup">
                    <button>Sign Up</button>
                    </Link>
                </div>
            </nav>
        </>
    )
}