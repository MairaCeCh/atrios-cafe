import React from 'react'
import "../../app/globals.css"

const Navbar = () => {


  return (
 <div className="w-full h-16 bg-orange-200 overflow-hidden relative"> {/* VISOR */}
  <div className="marquee-track flex whitespace-nowrap animate-marquee"> {/* TRACK (DONDE ESTÁ LA FRASE) */}
  <span className="font-bold text-sm mr-8 py-6 text-yellow-700">
          HORNEAMOS TODAS LAS SEMANAS · TOMAMOS PEDIDOS HASTA AGOTAR STOCK ·
        </span>
        <span className="font-bold text-sm mr-8 py-6 text-yellow-700">
          HORNEAMOS TODAS LAS SEMANAS · TOMAMOS PEDIDOS HASTA AGOTAR STOCK ·
        </span>
        <span className="font-bold text-sm mr-8 py-6 text-yellow-700">
          HORNEAMOS TODAS LAS SEMANAS · TOMAMOS PEDIDOS HASTA AGOTAR STOCK ·
        </span>
        <span className="font-bold text-sm mr-8 py-6 text-yellow-700">
          HORNEAMOS TODAS LAS SEMANAS · TOMAMOS PEDIDOS HASTA AGOTAR STOCK ·
        </span>
    
  </div>
</div>

  )
}

export default Navbar
