import React from 'react'

export default function Price({ price }) {
  return (
   <div className="ml-auto">
     <div className="badge badge-lg bg-red-600 text-white border-none text-xl font-bold px-4 py-3 gap-2">
       <span className="text-yellow-300">🔥 SALE!</span>
       ${price}
     </div>
   </div>
  )
}
