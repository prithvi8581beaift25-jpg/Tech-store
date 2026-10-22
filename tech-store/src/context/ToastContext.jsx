import { useState, useCallback } from 'react'
import { ToastContext } from './toastStore'

export function ToastProvider({ children }) {
  const [toastMessage, setToastMessage] = useState('')

  const showToast = useCallback((message) => setToastMessage(message), [])
  const clearToast = useCallback(() => setToastMessage(''), [])

  const value = { toastMessage, showToast, clearToast }

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}
