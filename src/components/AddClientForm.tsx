import { useForm } from "react-hook-form"
import type { AddClient } from "../types"
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

const AddClientForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<AddClient>()
    
    const onSubmit = async (data: AddClient) => {
        console.log(data)
        try {
            const clientRef = await addDoc(collection(db, 'clients'), { name: data.name})
            await addDoc(collection(db, 'worksites'), { 
                clientId: clientRef.id, 
                commune: data.commune, 
                address: data.address, 
                aptNumber: data.aptNumber
            })
            reset()
            console.log('Cliente guardado!')
        } catch (error) {
            console.error('Error al guardar cliente: ', error)
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label>Nombre cliente: </label>
                <input {...register("name", { required: "El nommbre es obligatorio" })} />
                {errors.name && <p>{errors.name.message}</p>}
                <label>Comuna: </label>
                <input {...register("commune", { required: "La comuna es obligatoria" })} />
                {errors.commune && <p>{errors.commune.message}</p>}
                <label>Dirección: </label>
                <input {...register("address", { required: "La dirección es obligatoria" })} />
                {errors.address && <p>{errors.address.message}</p>}
                <label>N° Departamento: </label>
                <input type="number" {...register("aptNumber", { valueAsNumber: true })} />
                {errors.aptNumber && <p>{errors.aptNumber.message}</p>}
                <button type="submit">Agregar cliente</button>
                <button type="button" onClick={() => reset()}>Limpiar formulario</button>
            </form>
        </>
    )
}

export default AddClientForm