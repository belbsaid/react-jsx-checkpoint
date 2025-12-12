import React from 'react'

export default function Greeting({ firstName }) {
  return (
    <div className="mt-8 flex items-center gap-4 bg-base-100 px-6 py-4 rounded-xl shadow-lg">
      <div className="avatar">
        <div className="w-12 h-12 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName}`} alt="Avatar" />
        </div>
      </div>
      <p className="text-2xl font-semibold">
        Hello, <span className="text-primary">{firstName}</span>! 👋
      </p>
    </div>
  )
}
