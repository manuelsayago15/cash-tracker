import { useEffect, useState } from "react";
import type { Client } from "../types";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

const useClients = () => {

    const [clients, setClients] = useState<Client[]>([])
    const [error, setError] =useState<string | null>(null)
    
    useEffect(() => {
        const getClients = async () => {
            try {
                const snapshot = await getDocs(collection(db, 'clients'))
                console.log(snapshot)
                setClients(snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data() as Omit<Client, 'id'>
                })))
            } catch (err) {
                setError('Error al cargar los clientes: ' + err)
            }
        }
        getClients()
    
    }, [])
         

    return { clients, error }
}

export default useClients