import React from 'react'
import clsx from 'clsx'

export default function Button({ children, className, variant = 'primary', ...props }){
  const base = 'inline-flex items-center justify-center rounded-md px-4 py-2 font-medium transition focus:outline-none'
  const variants = {
    primary: 'bg-accent text-white hover:bg-purple-600 shadow-sm',
    ghost: 'bg-transparent text-accent border border-accent/10 hover:bg-accent/5',
    subtle: 'bg-slate-100 text-slate-800 hover:bg-slate-200'
  }
  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </button>
  )
}
