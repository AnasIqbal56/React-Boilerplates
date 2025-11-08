import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="max-w-3xl mx-auto text-center py-20">
      <h1 className="text-4xl font-extrabold mb-4">Beautiful React Boilerplates</h1>
      <p className="text-slate-600 mb-8">A small collection of screens, components and routing patterns styled with Tailwind CSS.</p>
      <div className="flex items-center justify-center gap-4">
        <Link to="/signup" className="bg-accent text-white px-6 py-3 rounded-md font-medium">Get started</Link>
        <Link to="/dashboard" className="text-accent border border-accent/20 px-5 py-2 rounded-md">View dashboard</Link>
      </div>
    </section>
  )
}
