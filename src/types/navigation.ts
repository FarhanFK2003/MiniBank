export type PageId = 'dashboard' | 'fund-transfer' | 'p2m-payment' | 'transactions'

export interface NavItem {
  id: PageId
  label: string
}
