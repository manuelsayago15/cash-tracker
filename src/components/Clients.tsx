import useClients from "../hooks/useClients"

const Clients = () => {
    const {clients, error} = useClients()
    
    if (error) return <p>Error: {error}</p>

    return (
        <>
            <h1>Clients</h1>
            <ul>
                {clients.map(client => (
                    <li key={client.id}>
                        <p>{client.name}</p>
                        <p>{client.commune}</p>
                        <p>{client.address}</p>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default Clients