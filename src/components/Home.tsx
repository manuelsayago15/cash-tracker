import { Link } from "react-router-dom"

const Home = () => {
    return (
        <div className="max-w-md mx-auto px-4 flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-foreground">¡Hola!</h2>
            <div className="bg-surface rounded-xl p-6 shadow-sm border">
                <p className="text-muted text-sm">Te deben</p>
                <p className="text-danger text-3xl font-bold">$120.000</p>
            </div>

            <div className="bg-surface rounded-xl p-6 shadow-sm border">
                <p className="text-muted text-sm">Último cobro</p>
                <p className="text-success text-3xl font-bold">$150.000</p>
            </div>

            <div className="flex justify-center gap-3">
                <Link to="/addClients" className="bg-primary text-surface px-4 py-2 rounded-lg">
                    Nuevo cliente
                </Link>
                <Link to="/works" className="bg-primary text-surface px-4 py-2 rounded-lg">
                    Nuevo trabajo
                </Link>
            </div>
        </div>
    )
}

export default Home