import React from 'react'

export default function Input({ label, id, className, ...props }){
  return (
    <label className="block text-sm">
      {label && <span className="text-slate-700 mb-1 block">{label}</span>}
      <input
        id={id}
        className={"w-full rounded-md border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-accent/30 " + (className||"")}
        {...props}
      />
    </label>
  )
}
