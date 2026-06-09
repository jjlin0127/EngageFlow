import { useState, useEffect, type FormEvent, type ReactNode } from 'react'
import { Lock } from 'lucide-react'

const AUTH_KEY = 'engageflow_authenticated'
const ACCESS_PASSWORD = import.meta.env.VITE_ACCESS_PASSWORD || 'Aa123456'

interface PasswordGateProps {
  children: ReactNode
}

export default function PasswordGate({ children }: PasswordGateProps) {
  const [authenticated, setAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (sessionStorage.getItem(AUTH_KEY) === 'true') {
      setAuthenticated(true)
    }
  }, [])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (password === ACCESS_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, 'true')
      setAuthenticated(true)
      setError('')
    } else {
      setError('密碼錯誤，請重新輸入')
    }
  }

  if (authenticated) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-800 to-indigo-700 text-white p-6 text-center">
          <Lock className="w-8 h-8 mx-auto mb-2 opacity-90" />
          <h1 className="text-lg font-bold">游府文定暨午宴</h1>
          <p className="text-sm opacity-80 mt-1">請輸入訪問密碼以查看流程表</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              訪問密碼
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="請輸入密碼"
              autoFocus
            />
          </div>
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}
          <button
            type="submit"
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            進入流程表
          </button>
        </form>
      </div>
    </div>
  )
}
