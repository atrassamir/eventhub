export type TypeTicketType = 'FREE' | 'STANDARD' | 'VIP'

export type TypeRegistrationStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED'

export interface TypeEvent {
    id: string
    title: string
    description: string
    date: string
    location: string
    imageUrl?: string
    ticketType: TypeTicketType
}

export interface TypeTicketOption {
    type: TypeTicketType
    label: string
    price: number
    available: number
}

export interface TypeSimpleRegistrationData {
    fullname: string
    email: string
    phone: string
}

export interface FullRegistrationData {
  // Step 1
  fullName: string
  email: string
  phone: string
  city: string
  // Step 2
  ticketType: TypeTicketType
  ticketCount: number
  // Step 3 - calculated
  totalPrice?: number
}