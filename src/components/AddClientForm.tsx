import { useForm } from "react-hook-form"
import type { AddClient, WorkSite } from "../types"
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useState } from "react"

const AddClientForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<AddClient>()

    const [success, setSuccess] = useState(false)
    
    const onSubmit = async (data: AddClient) => {
        console.log(data)
        setSuccess(false)
        try {
            const clientRef = await addDoc(collection(db, 'clients'), { name: data.name})
            
            const worksiteData: Omit<WorkSite, 'id'> = {
                clientId: clientRef.id,
                commune: data.commune,
                address: data.address,
            }

            // agregar aptNumber SOLO si tiene valor
            if (data.aptNumber) {
                worksiteData.aptNumber = data.aptNumber
            }
            await addDoc(collection(db, 'worksites'), worksiteData)
            reset()
            console.log('Cliente guardado!')
            setSuccess(true)
            setTimeout(() => {
                setSuccess(false)
            }, 3000);
        } catch (error) {
            console.error('Error al guardar cliente: ', error)
        }
    }

    const inputClass = "w-full bg-surface border rounded-lg px-3 py-2 text-foreground"
    const labelClass = "text-sm text-muted mb-1 block"
    const errorClass = "text-danger text-sm mt-1"

    return (
        <div className="max-w-md mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-4">Nuevo cliente</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-surface rounded-xl p-6 shadow-sm border flex flex-col gap-4">
                <div>
                    <label className={labelClass}>Nombre cliente: </label>
                    <input {...register("name", { required: "El nombre es obligatorio" })} className={inputClass} />
                    {errors.name && <p className={errorClass}>{errors.name.message}</p>}
                </div>
                
                <div>
                    <label className={labelClass}>Comuna: </label>
                    <input {...register("commune", { required: "La comuna es obligatoria" })} className={inputClass} />
                    {errors.commune && <p className={errorClass}>{errors.commune.message}</p>}
                </div>

                <div>
                    <label className={labelClass}>Dirección: </label>
                    <input {...register("address", { required: "La dirección es obligatoria" })} className={inputClass} />
                    {errors.address && <p className={errorClass}>{errors.address.message}</p>}
                </div>

                <div>
                    <label className={labelClass}>N° Departamento: </label>
                    <input type="number" {...register("aptNumber", { setValueAs: v => v === "" ? undefined : Number(v) })} className={inputClass} />
                    {errors.aptNumber && <p className={errorClass}>{errors.aptNumber.message}</p>}
                </div>

                <button type="submit" className="bg-primary text-surface px-4 py-2 rounded-lg cursor-pointer">Agregar cliente</button>
                <button type="button" onClick={() => reset()} className="border border-muted text-foreground px-4 py-2 rounded-lg">Limpiar formulario</button>

                {success && <p className="text-success text-sm">✓ Trabajo agregado</p>}
            </form>
        </div>
    )
}

export default AddClientForm