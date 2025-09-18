import React from 'react'
import { products } from '../utils/Data'
import CardProduct from './CardProduct'

function FeatureProduct() {
  return (
    <div className='py-12 px-3 md:px-0'>
        <div className='max-w-6xl mx-auto'>
            <h2 className='text-3xl text-left font-bold'>Featured Products</h2>
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-5'>
                {
                    products.slice(0,5).map((product)=>{
                        return <CardProduct key={product.id} product={product}/>
                    })
                }
            </div>
            <div className='mt-8 text-center'>
                <button className='rounded-full border py-2 px-3 border-gray-500'>View all Products</button>
            </div>
        </div>
    </div>
  )
}

export default FeatureProduct