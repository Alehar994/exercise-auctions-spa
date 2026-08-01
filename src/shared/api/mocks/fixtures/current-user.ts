export interface MockCurrentUser {
  readonly subscriberId: number
  readonly organizationId: number
  readonly organizationName: string
  readonly organizationInn: string
  readonly contactName: string
  readonly contactPhone: string
  readonly vatRate: string
}

export const currentUser: MockCurrentUser = {
  subscriberId: 13,
  organizationId: 14,
  organizationName: 'ООО Север-Транс',
  organizationInn: '7701234567',
  contactName: 'Алексей Смирнов',
  contactPhone: '+7 900 123-45-67',
  vatRate: '20',
}
