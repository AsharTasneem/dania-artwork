'use client'

import React, { createContext, useContext } from 'react'

const StoreSettingsContext = createContext<any>(null)

export function StoreSettingsProvider({
  children,
  settings,
}: {
  children: React.ReactNode
  settings?: any
}) {
  return (
    <StoreSettingsContext.Provider value={settings || {}}>
      {children}
    </StoreSettingsContext.Provider>
  )
}

export function useStoreSettings() {
  const context = useContext(StoreSettingsContext)
  return context || {}
}
