import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

function NavItem({to, children}){
  return (
    <NavLink to={to} className={({isActive}) => "px-3 py-2 rounded-md text-sm font-medium " + (isActive ? 'bg-accent/10 text-accent' : 'text-slate-700 hover:bg-slate-100') }>
      {children}
    </NavLink>
  )
}

export default function NavBar(){
  const navigate = useNavigate()
  const isAuth = typeof window !== 'undefined' && localStorage.getItem('auth') === 'true'

  function handleLogout(){
    localStorage.removeItem('auth')
    navigate('/')
  }

  return (
    <header className="border-b bg-white/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-xl font-semibold text-primary">React Boiler</div>
          <nav className="hidden md:flex items-center gap-1">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/dashboard">Dashboard</NavItem>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          {isAuth ? (
            <button onClick={handleLogout} className="text-sm text-slate-700 hover:text-slate-900">Logout</button>
          ) : (
            <>
              <NavLink to="/login" className="text-sm text-slate-700 hover:text-slate-900">Login</NavLink>
              <NavLink to="/signup" className="ml-3 text-sm text-white bg-accent px-3 py-1 rounded-md">Get Started</NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
