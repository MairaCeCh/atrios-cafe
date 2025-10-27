
// import React from 'react'
// import "../../app/globals.css"

// const Cards = () => {
//   const products = [
//     {
//       id: 1,
//       title: 'Pan de masa madre',
//       price: '$1200',
//       description:
//         'Elaborado con masa madre de larga fermentación, este pan artesanal ofrece una corteza robusta y deliciosamente crocante. En su interior, la miga es tierna, suave y alveolada, con ese característico sabor ligeramente ácido y complejo que solo el proceso natural puede brindar.',
//       image:
//         'https://cuk-it.com/wp-content/uploads/2023/08/thumb02-3-1024x576.jpg',
//       isAvailable: true,
//     },
//     {
//       id: 2,
//       title: 'Cookies de chocolate',
//       price: '$800',
//       description:
//         'Crujientes por fuera y suaves por dentro, con chips de chocolate semi amargo que se derriten en la boca.',
//       image:
//         'https://simplelivingrecipes.com/wp-content/uploads/2022/03/fudgy-chocolate-cookies-with-cocoa-powder-s.jpg',
//       isAvailable: true,
//     },
//     {
//       id: 3,
//       title: 'Budín de limón',
//       price: '$950',
//       description:
//         'Textura húmeda y glaseado ácido, ideal para acompañar tu café o disfrutar de una merienda inolvidable.',
//       image:
//         'https://www.rionegro.com.ar/wp-content/uploads/2025/05/budin-limon-2.jpg?w=920',
//       isAvailable: true,
//     },
//   ]

//   return (
//     <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         {products.map((product) => (
//           <div
//             key={product.id}
//             className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden relative border border-gray-100 h-[550px]"
//           >
//             {/* Imagen */}
//             <div className="relative">
//               <img
//                 src={product.image}
//                 alt={product.title}
//                 className="w-full h-64 object-cover"
//               />

//               {/* Botón “Disponible” con efectos */}
//               {product.isAvailable && (
//             <span className="button-shine absolute top-5 left-60 z-10 
//                      bg-yellow-700 text-orange-200 
//                   transition-transform duration-200
//                  font-bold text-sm
//                   px-2 py-1
//                   rounded-full shadow-lg">
//                  ● Disponible
//                </span>
//               )}
//             </div>

//             {/* Contenido */}
//             <div className="flex flex-col flex-grow p-5">
//               <div className="flex justify-between items-center mb-2">
//                 <h2 className="text-lg font-semibold text-gray-800">
//                   {product.title}
//                 </h2>
//                 <p className="text-base font-bold text-green-600 whitespace-nowrap">
//                   {product.price}
//                 </p>
//               </div>

//               <p className="text-sm text-gray-600 flex-grow">
//                 {product.description}
//               </p>

//               {/* Botón “Agregar” siempre al fondo */}
//               <button
//                 className="mt-6 w-full bg-orange-200 text-yellow-700 hover:bg-orange-300 
//                 font-medium py-2 rounded-md transition duration-200 shadow-md flex items-center justify-center"
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-5 w-5 mr-2"
//                   viewBox="0 0 20 20"
//                   fill="currentColor"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
//                     clipRule="evenodd"
//                   />
//                 </svg>
//                 Agregar
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Cards


"use client";
import React, { useState } from "react";
import "../../app/globals.css";

const Cards = () => {
  const products = [
    {
      id: 1,
      title: "Pan de masa madre",
      price: "$1200",
      description:
        "Elaborado con masa madre de larga fermentación, este pan artesanal ofrece una corteza robusta y deliciosamente crocante.",
      image:
        "https://cuk-it.com/wp-content/uploads/2023/08/thumb02-3-1024x576.jpg",
      isAvailable: true,
    },
    {
      id: 2,
      title: "Cookies de chocolate",
      price: "$800",
      description:
        "Crujientes por fuera y suaves por dentro, con chips de chocolate semi amargo que se derriten en la boca.",
      image:
        "https://simplelivingrecipes.com/wp-content/uploads/2022/03/fudgy-chocolate-cookies-with-cocoa-powder-s.jpg",
      isAvailable: true,
    },
    {
      id: 3,
      title: "Budín de limón",
      price: "$950",
      description:
        "Textura húmeda y glaseado ácido, ideal para acompañar tu café o disfrutar de una merienda inolvidable.",
      image:
        "https://www.rionegro.com.ar/wp-content/uploads/2025/05/budin-limon-2.jpg?w=920",
      isAvailable: true,
    },
    {
      id: 4,
      title: "Tarta de manzana",
      price: "$1100",
      description:
        "Crujiente base de masa y relleno de manzanas caramelizadas con canela.",
      image:
        "https://images.unsplash.com/photo-1601050690597-2b92e3a7a6a3?auto=format&fit=crop&w=800&q=80",
      isAvailable: true,
    },
    {
      id: 5,
      title: "Brownie clásico",
      price: "$950",
      description:
        "Brownie húmedo con intenso sabor a chocolate, ideal para acompañar el café.",
      image:
        "https://images.unsplash.com/photo-1612198791375-4e89f84d0c34?auto=format&fit=crop&w=800&q=80",
      isAvailable: true,
    },
    {
      id: 6,
      title: "Medialunas de manteca",
      price: "$700",
      description:
        "Suaves, doradas y hojaldradas, perfectas para el desayuno o la merienda.",
      image:
        "https://images.unsplash.com/photo-1587731556938-38755b4803a6?auto=format&fit=crop&w=800&q=80",
      isAvailable: true,
    },
    {
      id: 7,
      title: "Tarta de frutillas",
      price: "$1300",
      description:
        "Base crocante, crema pastelera y frutillas frescas glaseadas.",
      image:
        "https://images.unsplash.com/photo-1599785209707-28f32c5a3a2d?auto=format&fit=crop&w=800&q=80",
      isAvailable: true,
    },
    {
      id: 8,
      title: "Muffins de arándanos",
      price: "$850",
      description:
        "Esponjosos y llenos de arándanos frescos, ideales para acompañar tu café.",
      image:
        "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
      isAvailable: true,
    },
    {
      id: 9,
      title: "Cheesecake de maracuyá",
      price: "$1400",
      description:
        "Cremoso cheesecake con cobertura fresca de maracuyá tropical.",
      image:
        "https://images.unsplash.com/photo-1617196034796-73dfa2df36c7?auto=format&fit=crop&w=800&q=80",
      isAvailable: true,
    },
    {
      id: 10,
      title: "Rogel artesanal",
      price: "$1600",
      description:
        "Capas crocantes de masa y dulce de leche, con un toque de merengue italiano.",
      image:
        "https://images.unsplash.com/photo-1599785209707-28f32c5a3a2d?auto=format&fit=crop&w=800&q=80",
      isAvailable: true,
    },
  ];

  // Estado: cuántos productos mostrar
  const [visible, setVisible] = useState(3);

  // Muestra 3 más cada vez que se aprieta
  const handleShowMore = () => {
    setVisible((prev) => prev + 3);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.slice(0, visible).map((product) => (
          <div
            key={product.id}
            className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden relative border border-gray-100 h-[550px]"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-64 object-cover"
              />
              {product.isAvailable && (
                <span className="button-shine absolute top-5 left-60 z-10 bg-yellow-700 text-orange-200 font-bold text-sm px-2 py-1 rounded-full shadow-lg">
                  ● Disponible
                </span>
              )}
            </div>

            <div className="flex flex-col flex-grow p-5">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold text-gray-800">
                  {product.title}
                </h2>
                <p className="text-base font-bold text-green-600 whitespace-nowrap">
                  {product.price}
                </p>
              </div>
              <p className="text-sm text-gray-600 flex-grow">
                {product.description}
              </p>
              <button className="mt-6 w-full bg-orange-200 text-yellow-700 hover:bg-orange-300 font-medium py-2 rounded-md transition duration-200 shadow-md flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
                Agregar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Botón "Ver más" solo si quedan productos */}
      {visible < products.length && (
        <div className="flex justify-center items-center py-10">
          <button
            onClick={handleShowMore}
            className="button-shine  bg-yellow-700 text-orange-200 transform -translate-x-1/2 z-10
                   font-bold text-sm px-6 py-3 rounded-full 
                   transition duration-500 ease-in-out 
                   uppercase tracking-wide"
          >
            Ver más
          </button>
        </div>
      )}
    </div>
  );
};

export default Cards;
