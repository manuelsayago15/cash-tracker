import { Link } from "react-router-dom"

const Navbar = () => {
    return (
        <nav className="navbar">
            <ul className="nav-links">
                <Link to="/works">Trabajos</Link>
                <Link to="/works">Gastos</Link>
                <Link to="/works">Deudores</Link>
                <Link to="/works">Balance Mensual</Link>
            </ul>
        </nav>
    )
}

export default Navbar