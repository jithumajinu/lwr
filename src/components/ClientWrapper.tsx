'use client'

import { useEffect } from 'react'

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize jQuery plugins after component mounts
    if (typeof window !== 'undefined') {
      // Add any client-side initialization here
    }
  }, [])

  return <div suppressHydrationWarning>{children}</div>
}