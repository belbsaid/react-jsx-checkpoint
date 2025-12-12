import React from 'react'
import Name from './Name'
import Price from './Price'
import Description from './Description'
import Image from './Image'


export default function Product() {
    const product = {
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life, superior sound quality, and comfortable over-ear design. Perfect for music lovers and professionals alike.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
    };


    const { name, price, description, image } = product;

  return (
  

    <div className="card bg-base-100 w-96 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 rounded-2xl overflow-hidden">
      <Image image={image} />
      <div className="card-body p-6">
        <Name name={name} />
        <Description description={description} />
        <div className="card-actions justify-end mt-4">
          <Price price={price} />
        </div>
      </div>
    </div>
  
  )
}



