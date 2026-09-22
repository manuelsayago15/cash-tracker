import { NavLink } from "react-router-dom"

const NavItems = () => {
    const activeClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? "text-primary" : "text-muted"
    return (
        <>
            <li><NavLink to="/" className={activeClass}>Inicio</NavLink></li>
            <li><NavLink to="/works" className={activeClass}>Trabajos</NavLink></li>
            <li><NavLink to="/clients" className={activeClass}>Clientes</NavLink></li>
            <li><NavLink to="/expenses" className={activeClass}>Gastos</NavLink></li>
            <li><NavLink to="/balance" className={activeClass}>Deudas</NavLink></li>
        </>
    )
}

export default NavItems