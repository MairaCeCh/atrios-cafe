

import React from 'react'
import { BiHome , BiInfoCircle , BiShoppingBag , BiCartAlt} from "react-icons/bi";

const Navbar = () => {
  return (
    // CAMBIOS CLAVE: fixed, top-0 y z-50
    <nav className="w-full h-12 bg-orange-200 flex items-center justify-around
 px-4  text-white text-xs "> 
      
      <ul className="flex gap-4">
        <li><a href="#inicio" className="hover:underline"><BiHome className='text-yellow-700 hover:text-yellow-600 w-7 h-7' /></a></li>
        <li><a href="#cards" className="hover:underline"><BiShoppingBag className='text-yellow-700 hover:text-yellow-600 w-7 h-7'/></a></li>
        <li><a href="#info" className="hover:underline"><BiInfoCircle className='text-yellow-700 hover:text-yellow-600 w-7 h-7'/></a></li>
      </ul>
      <div className="tracking-widest"><BiCartAlt className='text-yellow-700 hover:text-yellow-600  w-7 h-7'/>
      </div>
    </nav>
  )
}

export default Navbar