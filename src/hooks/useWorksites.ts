import { useEffect, useState } from "react";
import type { WorkSite } from "../types";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/config";

const useWorksites = (clientId: string) => {

    const [worksites, setWorksites] = useState<WorkSite[]>([])
    const [error, setError] =useState<string | null>(null)
    
    useEffect(() => {
        if (!clientId) {
            return
        }
        const getClients = async () => {
            try {
                const q = query(collection(db, 'worksites'), where('clientId', '==', clientId))
                const snapshot = await getDocs(q)
                console.log(snapshot)
                setWorksites(snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data() as Omit<WorkSite, 'id'>
                })))
            } catch (err) {
                setError('Error al cargar las direcciones: ' + err)
            }
        }
        getClients()
    
    }, [clientId])
         

    const visibleWorksites = clientId ? worksites : []
    return { worksites: visibleWorksites, error }
}

export default useWorksites