
"use client";
import React, { useState } from 'react';

const Info = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id);
  };

  const sections = [
    {
      id: 'pedido',
      icon: '🛒',
      title: '¿Cómo hacer un pedido?',
      content: 'Puedes realizar tu pedido a través de nuestra página web, seleccionando los productos y completando tus datos en el carrito de compras. También puedes contactarnos por WhatsApp.',
    },
    {
      id: 'horario',
      icon: '⏰',
      title: 'Horario',
      content: 'Nuestro horario de atención es de Lunes a Viernes de 9:00 a 18:00 y Sábados de 9:00 a 13:00.',
    },
    {
      id: 'delivery',
      icon: '🛵',
      title: 'Delivery solo con Apps',
      content: 'El servicio de delivery está disponible exclusivamente a través de aplicaciones de terceros (Glovo, Rappi, Uber Eats) en zonas seleccionadas.',
    },
    {
      id: 'pickup',
      icon: '📍',
      title: 'Pick up',
      content: 'Puedes retirar tu pedido en nuestra sucursal. Te notificaremos cuando esté listo para ser recogido.',
    },
    {
      id: 'pago',
      icon: '💳',
      title: 'Métodos de pago',
      content: 'Aceptamos pagos con tarjeta de crédito/débito, transferencia bancaria y efectivo al momento del retiro o delivery.',
    },
  ];

  const getIconSvg = (icon) => {
    switch (icon) {
      case '🛒':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      case '⏰':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case '🛵':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.02.02l3.17-3.17a1 1 0 011.414 0l4.243 4.243a1 1 0 010 1.414l-3.17 3.17m-3.02-3.02l3.17 3.17a1 1 0 01-1.414 1.414l-3.17-3.17m-3.02-3.02L9 14M5 5a2 2 0 00-2 2v3a2 2 0 002 2h3.5a1.5 1.5 0 011.5 1.5v4.5a1 1 0 001 1h3a1 1 0 001-1v-4.5a1.5 1.5 0 011.5-1.5H19a2 2 0 002-2V7a2 2 0 00-2-2H5z" />
          </svg>
        );
      case '📍':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13 21.314v-4.83a.75.75 0 01.75-.75h4.5a.75.75 0 01.75.75v4.83l-4.657-4.657zM12 11a5 5 0 100-10 5 5 0 000 10z" />
          </svg>
        );
      case '💳':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H7a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div id='info' className="flex justify-center items-center py-16 px-4">
      {/* Usando el efecto de profundidad "Elevado" (shadow-2xl) */}
      <div className="w-full max-w-2xl border-2 border-gray-100 p-6 rounded-xl shadow-2xl bg-white">

        <div className="flex items-start mb-8">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-700 mr-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Información</h2>
            <p className="text-gray-600 text-sm">
              Todo lo que necesitas saber sobre cómo realizar un pedido, nuestros horarios,
              métodos de entrega y pago
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {sections.map((section) => (
            <div key={section.id} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                className="flex justify-between items-center w-full px-5 py-4 text-left focus:outline-none bg-white hover:bg-gray-50 transition-colors duration-200"
                onClick={() => toggleSection(section.id)}
              >
                <div className="flex items-center">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-50 text-green-600 mr-3">
                    {getIconSvg(section.icon)}
                  </div>
                  <span className="text-gray-700 font-medium">{section.title}</span>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 ${openSection === section.id ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              {/* Contenedor animado del contenido */}
              <div
                className={`
                  transition-all duration-1000 ease-in-out overflow-hidden
                  ${openSection === section.id ? 'max-h-96 border-t border-gray-200' : 'max-h-0'}
                `}
              >
                <div className="px-5 py-3 bg-gray-50 text-gray-700 text-sm">
                  {section.content}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Info;