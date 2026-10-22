import { useContext } from 'react'
import { ToastContext } from '../context/toastStore'

export function useToast() {
  return useContext(ToastContext)
}
