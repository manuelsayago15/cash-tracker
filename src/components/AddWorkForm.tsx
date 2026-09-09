import { useForm } from "react-hook-form"
import type { Work } from "../types"
import useClients from "../hooks/useClients"
import useWorksites from "../hooks/useWorksites"
import { addDoc, collection } from "firebase/firestore"
import { db } from "../firebase/config"
import { useState } from "react"

const AddWorkForm = () => {
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<Work>()
    const selectedClientId = watch("clientId")

    const { worksites } = useWorksites(selectedClientId)
    //const [showNewAddress, setShowNewAddress] = useState(false)

    const { clients, error } = useClients()

    const onSubmit = async (data: Work) => {
        console.log(data)
        try {
            await addDoc(collection(db, 'works'), { 
                clientId: data.clientId,
                worksiteId: data.worksiteId,
                date: data.date,
                concept: data.concept,
                isInvoice: data.isInvoice,
                isPending: data.isPending,
                amount: data.amount,
                balance: data.balance,
                paymentMethod: data.paymentMethod
            })
        
            reset()
            console.log('Trabajo guardado!')
        } catch (error) {
            console.error('Error al guardar trabajo: ', error)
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

                <select {...register("worksiteId", { required: "La dirección es obligatoria" })}>
                    <option value="">Selecciona una dirección</option>
                    {worksites.map(worksite => (
                        <option key={worksite.id} value={worksite.id}>{worksite.address}</option>
                    ))}
                </select>
                
                <label>Fecha: </label>
                <input type="date" {...register("date")} />
                {errors.date && <p>{errors.date.message}</p>}

                <label>Concepto: </label>
                <input {...register("concept")} />
                {errors.concept && <p>{errors.concept.message}</p>}

                {/* <button type="button" onClick={() => setShowNewAddress(true)}>
                    + Nueva Dirección
                </button>

                {showNewAddress && (
                    <>
                        <label>Nueva dirección: </label>
                        <input {...register("commune")} />
                        {errors.commune && <p>{errors.commune.message}</p>}

                        <input {...register("address")} />
                        {errors.address && <p>{errors.address.message}</p>}

                        <input {...register("aptNumber")} />
                        {errors.aptNumber && <p>{errors.aptNumber.message}</p>}

                        <button type="button" onClick={handleSubmit(onSubmit)}>
                            + Nueva Dirección
                        </button>
                    </>
                )} */}

                <label>Monto: </label>
                <input type="number" {...register("amount", { valueAsNumber: true, required: "El monto es obligatorio" })} />
                {errors.amount && <p>{errors.amount.message}</p>}
                
                <label>Abono: </label>
                <input type="number" {...register("balance", { valueAsNumber: true })} />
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