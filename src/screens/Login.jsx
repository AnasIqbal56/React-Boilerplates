import React, {useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    if(!email || !password){
      setError('Please fill out both fields')
      return
    }
    // Minimal mock auth - replace with real API
    localStorage.setItem('auth','true')
    navigate('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h2 className="text-2xl font-semibold mb-4">Welcome back</h2>
        <p className="text-sm text-muted mb-4">Sign in to continue to your dashboard</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <Input label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <div className="flex items-center justify-between">
            <Button type="submit">Sign in</Button>
            <Link to="/signup" className="text-sm text-accent">Create account</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
