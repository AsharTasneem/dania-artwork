'use client'

import React, { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Global Application Error:', error)
  }, [error])

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#FBEFEF] flex items-center justify-center p-6 text-stone-800 font-sans">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-stone-200 p-8 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-purple-100 text-[#2D2037] flex items-center justify-center font-bold text-xl">
            !
          </div>
          <h2 className="text-xl font-serif font-bold text-[#2D2037] mb-2">
            Something went wrong
          </h2>
          <p className="text-sm text-stone-600 mb-6">
            An unexpected error occurred while loading this page.
          </p>
          <button
            onClick={() => reset()}
            className="px-6 py-2.5 bg-[#C5B3D3] hover:bg-[#B49FC4] text-[#2D2037] text-sm font-medium rounded-full shadow-sm transition-all"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  )
}
