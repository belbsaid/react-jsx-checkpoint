import React from 'react'

export default function Name({ name }) {
  return (
    <div>
      <h2 className="card-title text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">{name}</h2>
    </div>
  )
}
