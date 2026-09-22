import { Link } from "react-router-dom"
import useClients from "../hooks/useClients"

const Clients = () => {
    const {clients, error} = useClients()
    
    if (error) return <p>Error: {error}</p>

    return (
        <div className="max-w-md mx-auto px-4 flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-foreground mb-4">Clientes</h1>
                <Link to="/addClients" className="bg-primary text-surface px-4 py-2 rounded-lg self-start">
                    + Nuevo cliente
                </Link>
                {clients.length === 0 ? (
                    <p className="text-muted">Aún no hay clientes registrados.</p>
                ) : (
                    <ul className="flex flex-col gap-3">
                        {clients.map(client => (
                            <li key={client.id} className="bg-surface rounded-lg p-4 shadow-sm border">
                                <p className="text-foreground font-medium">{client.name}</p>
                            </li>
                        ))}
                    </ul>
                )}
        </div>
    )
}

export default Clients