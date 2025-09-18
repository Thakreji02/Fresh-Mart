import React from 'react'
import lll from "../assets/dairy.png"

function CardCat({name, image}) {
  return (
    <div className='overflow-hidden transition-all hover:shadow-md border border-gray-200 rounded-xl '>
        <div className='aspect-square relative bg-gray-200'>
            <img src={image} alt={name} className='object-cover w-full h-full' />
        </div>
        <div className='text-center p-4'>
            {name}
        </div>
    </div>
  )
}

export default CardCat