import React from "react";
import { BsCart3 } from "react-icons/bs";


function CardProduct({ product }) {
  return (
    <div className="overflow-hidden transition-all hover:shadow-md border border-gray-200 rounded-lg">
      <div>
        <div className="aspect-square relative bg-gray-200">
          <img
            src={product.image}
            alt=""
            className="object-cover w-full h-full"
          />
        </div>
        <div className="px-3">
          <p className="text-sm mt-2 text-gray-500">{product.category}</p>
          <h3 className="font-semibold text-sm mt-1 h-[40px] text-gray-800 line-clamp-2 ">{product.name}</h3>
          <p className="text-sm mt-1 text-gray-600">{product.quantity}</p>
          <p className="font-bold text-gray-700 mt-1">₹{product.price?.toFixed(2)}</p>
        </div>
      </div>
      <div className="p-4 pt-1">
        <button className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center py-2 rounded-lg cursor-pointer">
            <BsCart3 className="w-4 h-4 mr-2"/>Add to Cart
        </button>
      </div>
    </div>
  );
}

export default CardProduct;
