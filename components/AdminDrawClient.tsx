'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminDrawClient() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const triggerDraw = async () => {
    setLoading(true)
    setError('')
    setSuccessMsg('')

    try {
      const res = await fetch('/api/admin/draw', {
        method: 'POST',
      })
      const json = await res.json()
      
      if (!res.ok) {
        throw new Error(json.error || 'Failed to execute draw')
      }

      setSuccessMsg(`Draw executed successfully! Found ${json.winnerCount} new winners.`)
      router.refresh()
    } catch (err: unknown) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-medium text-gray-900">Trigger Monthly Draw</h3>
          <p className="mt-2 text-sm text-gray-500">
            This will automatically generate 5 random numbers, compute logic against all appropriately active user scores, and cleanly map the prize winners directly into the database.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            onClick={triggerDraw}
            disabled={loading}
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:bg-indigo-300 cursor-pointer transition-all"
          >
            {loading ? 'Processing Match Matrix...' : 'Execute Draw'}
          </button>
        </div>
      </div>
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {successMsg && <p className="mt-4 text-sm text-green-600 font-medium">{successMsg}</p>}
    </div>
  )
}
