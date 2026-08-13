import { createContext, useContext } from 'react'

export const AppContext = createContext(null)

// Custom Hook giúp mọi component dùng Context nhất quán và báo lỗi rõ ràng.
export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext phải được dùng bên trong AppProvider')
  return context
}
