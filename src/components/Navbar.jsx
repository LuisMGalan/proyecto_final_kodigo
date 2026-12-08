import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                ⚡ JSON<span>Placeholder</span>
            </div>

            <div className="nav-links">
                <NavLink to="/" end>
                    Inicio
                </NavLink>

                <NavLink to="/usuarios">
                    Usuarios
                </NavLink>

                <NavLink to="/publicaciones">
                    Publicaciones
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;