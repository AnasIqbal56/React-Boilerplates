import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'

export default function Signup(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    if(!email || !password){
      return
    }
    // Mock signup
    localStorage.setItem('auth','true')
    navigate('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h2 className="text-2xl font-semibold mb-4">Create account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Full name" value={name} onChange={e=>setName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <Input label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <div className="flex items-center justify-end">
            <Button type="submit" variant="primary">Create</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
