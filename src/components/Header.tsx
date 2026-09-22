import NavItems from "./NavItems"

const Header = () => {
    return (
        <header className="fixed top-0 w-full bg-surface border-b p-4 flex items-center justify-between">
            <h1 className="font-bold text-xl text-foreground">Cash Tracker</h1>
            <ul className="hidden md:flex gap-10">
                <NavItems />
            </ul>
        </header>
    )
}

export default Header