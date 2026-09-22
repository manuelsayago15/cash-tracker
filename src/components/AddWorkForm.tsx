import { useForm } from "react-hook-form"
import type { Work } from "../types"
import useClients from "../hooks/useClients"
import useWorksites from "../hooks/useWorksites"
import { addDoc, collection } from "firebase/firestore"
import { db } from "../firebase/config"
import { useState } from "react"
//import { useState } from "react"

const AddWorkForm = () => {
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<Work>()
    const selectedClientId = watch("clientId")

    const { worksites } = useWorksites(selectedClientId)
    //const [showNewAddress, setShowNewAddress] = useState(false)

    const { clients, error } = useClients()

    const [success, setSuccess] = useState(false)

    const onSubmit = async (data: Work) => {
        setSuccess(false)
        console.log(data)
        try {
            await addDoc(collection(db, 'works'), { 
                clientId: data.clientId,
                worksiteId: data.worksiteId,
                date: data.date,
                concept: data.concept,
                isInvoice: data.isInvoice,
                //isPending: data.isPending,
                amount: data.amount,
                balance: data.balance,
                paymentMethod: data.paymentMethod
            })
        
            reset()
            setSuccess(true)
            setTimeout(() => {
                setSuccess(false)
            }, 3000)
            console.log('Trabajo guardado!')
        } catch (error) {
            console.error('Error al guardar trabajo: ', error)
        }
    }

    if (error) return <p>Error: {error}</p>

    
    const inputClass = "w-full bg-surface border rounded-lg px-3 py-2 text-foreground"
    const labelClass = "text-sm text-muted mb-1 block"
    const errorClass = "text-danger text-sm mt-1"

    return (
        <div className="max-w-md mx-auto px-4">
            <h2 className="text-2xl font-bold text-foreground mb-4">Nuevo trabajo</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-surface rounded-xl p-6 shadow-sm border flex flex-col gap-4">
                <div>
                    <label className={labelClass}>Cliente:</label>
                    <select {...register("clientId", { required: "El cliente es obligatorio" })} className={inputClass}>
                        <option value="">Selecciona un cliente</option>
                        {clients.map(client => (
                            <option key={client.id} value={client.id}>{client.name}</option>
                        ))}
                    </select>
                </div>
                
                <div>
                    <label className={labelClass}>Dirección:</label>
                    <select {...register("worksiteId", { required: "La dirección es obligatoria" })} className={inputClass}>
                        <option value="">Selecciona una dirección</option>
                        {worksites.map(worksite => (
                            <option key={worksite.id} value={worksite.id}>{worksite.address}</option>
                        ))}
                    </select>
                </div>
                
                <div>
                    <label className={labelClass}>Fecha: </label>
                    <input type="date" {...register("date")} className={inputClass} />
                    {errors.date && <p className={errorClass}>{errors.date.message}</p>}
                </div>
                
                <div>
                    <label className={labelClass}>Concepto: </label>
                    <input {...register("concept")} className={inputClass} />
                    {errors.concept && <p className={errorClass}>{errors.concept.message}</p>}
                </div>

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
                <div>
                    <label className={labelClass}>Monto: </label>
                    <input type="number" {...register("amount", { valueAsNumber: true, required: "El monto es obligatorio" })} className={inputClass} />
                    {errors.amount && <p className={errorClass}>{errors.amount.message}</p>}
                </div>
                
                <div>
                    <label className={labelClass}>Abono: </label>
                    <input type="number" {...register("balance", { setValueAs: v => v === "" ? 0 : Number(v) })} className={inputClass} />
                    {errors.balance && <p className={errorClass}>{errors.balance.message}</p>}
                </div>
                
                <div>
                    <select {...register("paymentMethod")} className={inputClass}>
                        <option value="">Selecciona un método de pago</option>
                        <option value={"Tarjeta de Crédito"}>Tarjeta de Crédito</option>
                        <option value={"Banco Estado"}>Banco Estado</option>
                        <option value={"ScotiaBank"}>ScotiaBank</option>
                        <option value={"Mercadolibre"}>Mercadolibre</option>
                        <option value={"Efectivo"}>Efectivo</option>
                    </select>
                    {errors.paymentMethod && <p className={errorClass}>{errors.paymentMethod.message}</p>}
                </div>
                
                <div>
                    <label className="flex items-center gap-2">
                        <input type="checkbox" {...register("isInvoice")} />
                        <span className="text-sm text-foreground">Boleta</span>
                    </label>
                    {errors.isInvoice && <p className={errorClass}>{errors.isInvoice.message}</p>}
                </div>
                
                {/* <label className="flex items-center gap-2">
                    <input type="checkbox" {...register("isPending")} />
                    <span className="text-sm text-foreground">Abono</span>
                </label>
                {errors.isPending && <p className={errorClass}>{errors.isPending.message}</p>} */}
                
                <button type="submit" className="bg-primary text-surface px-4 py-2 rounded-lg cursor-pointer">Ingresar trabajo</button>
                <button type="button" onClick={() => reset()} className="border border-muted text-foreground px-4 py-2 rounded-lg">Limpiar formulario</button>

                {success && <p className="text-success text-sm">✓ Cliente agregado</p>}
            </form>
        </div>
    )
}

export default AddWorkForm