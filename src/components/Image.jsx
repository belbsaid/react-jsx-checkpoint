import React from 'react'

export default function Image({ image }) {
  return (
    <figure className="overflow-hidden">
      <img src={image} alt="Product" className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110" />
    </figure>
  )
}
