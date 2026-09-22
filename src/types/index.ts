export type ExpenseType = "Material" | "Gasto" | "Stock" | "Retención" | "Equipo"

export type PaymentMethod = "Tarjeta de Crédito" | "Banco Estado" | "ScotiaBank" | "Mercadolibre" | "Efectivo"

export type AddClient = Omit<Client, 'id'> & Omit<WorkSite, 'id' | 'clientId'>

export interface Client {
    id: string
    name: string
}

export interface Work {
    id: string
    clientId: string
    worksiteId: string
    date: string
    concept: string
    isInvoice: boolean
    //isPending: boolean
    amount: number
    balance: number
    paymentMethod: PaymentMethod
}

export interface Expense {
    id: string
    date: string
    store: string
    commune: string
    address: string
    aptNumber?: number
    concept: string
    destiny: ExpenseType
    amount: number
    paymentMethod: PaymentMethod
}

export interface WorkSite {
    id: string
    clientId: string
    commune: string
    address: string
    aptNumber?: number
}