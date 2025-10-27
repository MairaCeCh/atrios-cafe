import React from 'react'
import "../../app/globals.css"

const Button = () => {
  return (
    <div className='flex justify-center items-center py-20'>
   <button className=" button-shine  bg-yellow-700 text-orange-200 transform -translate-x-1/2 z-10
                   font-bold text-sm px-6 py-3 rounded-full 
                   transition duration-500 ease-in-out 
                   uppercase tracking-wide">
    Ver más
</button>
</div>
  )
}

export default Button
