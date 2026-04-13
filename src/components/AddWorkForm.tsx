import { useForm } from "react-hook-form"
import type { Work, Property } from "../types"
import useClients from "../hooks/useClients"
import { addDoc, collection } from "firebase/firestore"
import { db } from "../firebase/config"
import { useState } from "react"

const AddWorkForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<Work>()
    const { register: registerProperty, handleSubmit: handleProperty, formState: { errors: propertyErrors } } = useForm<Omit<Property, 'id' | 'clientId'>>()
    const [showNewAddress, setShowNewAddress] = useState(false)

    const { clients, error } = useClients()

    const onSubmit = async (data: Work) => {
        console.log(data)
        try {
            await addDoc(collection(db, 'clients'), data)
            reset()
            console.log('Trabajo guardado!')
        } catch (error) {
            console.error('Error al guardar trabajo: ', error)
        }
    }

    const onSubmitProperty = async (data: Omit<Property, 'id' | 'clientId'>) => {
        // guardar la nueva dirección en Firebase
        console.log(data)
        try {
            await addDoc(collection(db, 'properties'), data)
            reset()
            console.log('Nueva dirección guardada!')
        } catch (error) {
            console.error('Error al guardar nueva dirección: ', error)
        }
    }

    

    if (error) return <p>Error: {error}</p>

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <select {...register("clientId", { required: "El cliente es obligatorio" })}>
                    <option value="">Selecciona un cliente</option>
                    {clients.map(client => (
                        <option key={client.id} value={client.id}>{client.name}</option>
                    ))}
                </select>
                
                <label>Fecha: </label>
                <input type="date" {...register("date")} />
                {errors.date && <p>{errors.date.message}</p>}

                <label>Concepto: </label>
                <input {...register("concept")} />
                {errors.concept && <p>{errors.concept.message}</p>}

                <button type="button" onClick={() => setShowNewAddress(true)}>
                    + Nueva Dirección
                </button>

                {showNewAddress && (
                    <>
                        <label>Nueva dirección: </label>
                        <input {...registerProperty("commune")} />
                        {propertyErrors.commune && <p>{propertyErrors.commune.message}</p>}

                        <input {...registerProperty("address")} />
                        {propertyErrors.address && <p>{propertyErrors.address.message}</p>}

                        <input {...registerProperty("aptNumber")} />
                        {propertyErrors.aptNumber && <p>{propertyErrors.aptNumber.message}</p>}

                        <button type="button" onClick={handleProperty(onSubmitProperty)}>
                            + Nueva Dirección
                        </button>
                    </>
                )}

                <label>Monto: </label>
                <input {...register("amount", { valueAsNumber: true })} />
                {errors.amount && <p>{errors.amount.message}</p>}
                
                <label>Abono: </label>
                <input {...register("balance", { valueAsNumber: true })} />
                {errors.balance && <p>{errors.balance.message}</p>}
                
                <select {...register("paymentMethod")}>
                    <option value="">Selecciona un método de pago</option>
                    <option value={"Tarjeta de Crédito"}>Tarjeta de Crédito</option>
                    <option value={"Banco Estado"}>Banco Estado</option>
                    <option value={"ScotiaBank"}>ScotiaBank</option>
                    <option value={"Mercadolibre"}>Mercadolibre</option>
                    <option value={"Efectivo"}>Efectivo</option>
                </select>
                {errors.paymentMethod && <p>{errors.paymentMethod.message}</p>}
                
                <label>Boleta: </label>
                <input type="checkbox" {...register("isInvoice")} />
                {errors.isInvoice && <p>{errors.isInvoice.message}</p>}
                
                <label>Abono:</label>
                <input type="checkbox" {...register("isPending")} />
                {errors.isPending && <p>{errors.isPending.message}</p>}
                
                <button type="submit">Ingresar trabajo</button>
                <button type="button" onClick={() => reset()}>Limpiar formulario</button>
            </form>
        </>
    )
}

export default AddWorkForm