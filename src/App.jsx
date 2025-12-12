import React from 'react'
import Product from './components/Product'
import Greeting from './components/Greeting'

export default function App() {
  const firstName = "Said";

  return (
    <div className="flex flex-col justify-center items-center bg-gradient-to-r from-primary to-secondary min-h-screen p-8">
      <Product />
      <Greeting firstName={firstName} />
    </div>
  )
}
