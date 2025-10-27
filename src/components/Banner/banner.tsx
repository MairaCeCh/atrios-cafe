
import React from 'react'
import {Dancing_Script} from "next/font/google";
import "../../app/globals.css"






const dancing = Dancing_Script({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-dancing',
})


const Banner = () => {
  return (
  <div id='cards' className="relative w-full h-96 overflow-hidden">
  {/* TÍTULO PRINCIPAL */}
  <h1 className={`${dancing.className} absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-white 
                 text-8xl font-display font-bold tracking-wider 
                 drop-shadow-lg whitespace-nowrap`}>
                  
    Atrios Cafe
  </h1>

  {/* SUBTÍTULO DEBAJO DEL H1 */}
  <h4 className={`${dancing.className} absolute top-[60%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-white 
                 text-5xl font-display font-bold tracking-wider 
                 drop-shadow-lg whitespace-nowrap`}>
    El verdadero café de autor
  </h4>

  {/* BOTÓN */}
 <button className="absolute bottom-6 left-1/2 button-shine  bg-yellow-700 text-orange-200 transform -translate-x-1/2 z-10
                   font-bold text-sm px-6 py-3 rounded-full 
                   transition duration-500 ease-in-out 
                   uppercase tracking-wide">
    Ir a la tienda
</button>




      {/* Imágenes pegadas */}
      <div className="flex w-full h-full">
        {/* Usamos un degradado sutil para asegurar que el texto sea legible sobre las imágenes */}
        <div className="absolute inset-0 bg-black opacity-30 z-0"></div> 
        
        <img src="/images/Gemini_Generated_Image_u33g9lu33g9lu33g(1).png" alt="Taza de café" className='w-1/3 h-full object-cover'/>
        <img
          src="images/Gemini_Generated_Image_u33g9lu33g9lu33g(2).png"
          alt="Cafetería 2"
          className="w-1/3 h-full object-cover"
        />
        <img
          src="images/Gemini_Generated_Image_xijizixijizixiji.png"
          alt="Cafetería 3"
          className="w-1/3 h-full object-cover"
        />
      </div>
    </div>
  )
}

export default Banner