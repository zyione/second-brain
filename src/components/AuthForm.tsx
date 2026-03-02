'use client'

import { useState } from 'react'

export function AuthForm({ type }: { type: 'login' | 'signup' }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const route = type === 'login' ? '/api/auth/login' : '/api/auth/signup'

    try {
      const res = await fetch(route, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed')
      }

      // Supabase sets cookies on success, redirect handling happens in Next.js Server Actions or API response handling.
      // For simplicity, we redirect manually if the API succeeds.
      window.location.href = '/'
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm p-6 bg-slate-900 border border-slate-800 rounded-xl shadow-xl">
      <h2 className="text-2xl font-semibold text-white mb-2">
        {type === 'login' ? 'Log In' : 'Sign Up'}
      </h2>
      
      {error && (
        <div className="bg-red-900/50 border border-red-500/50 text-red-200 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm text-slate-400">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
          placeholder="you@example.com"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm text-slate-400">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
          placeholder="••••••••"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-4 bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Processing...' : type === 'login' ? 'Log In' : 'Sign Up'}
      </button>
      
      <p className="text-sm text-center text-slate-500 mt-2">
        {type === 'login' ? (
          <>
            Don't have an account? <a href="/signup" className="text-blue-400 hover:underline">Sign up</a>
          </>
        ) : (
          <>
            Already have an account? <a href="/login" className="text-blue-400 hover:underline">Log in</a>
          </>
        )}
      </p>
    </form>
  )
}
