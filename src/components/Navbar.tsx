import NavItems from "./NavItems"

const Navbar = () => {
    return (
        <nav className="fixed bottom-0 w-full bg-surface border-t p-3 md:hidden">
            <ul className="flex justify-around">
                <NavItems />
            </ul>
        </nav>
    )
}

export default Navbar