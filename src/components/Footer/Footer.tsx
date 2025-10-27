"use client";
import React, { useEffect, useState } from 'react';

const Footer = () => {
  const [showScrollTopButton, setShowScrollTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTopButton(true);
      } else {
        setShowScrollTopButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-neutral-900 text-gray-300 py-12 px-4 md:px-8 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-gray-700 pb-8">

        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="mb-4">
            <h3 className="text-4xl font-light tracking-wider text-white">BOULE</h3>
            <p className="text-sm font-light text-gray-400 -mt-1 ml-1">PAN DE MASA MADRE</p>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
            Disfrutá de nuestros panes de masa madre. Horneamos todas las semanas.
            Tomamos pedidos hasta agotar stock. ¡Ingresá a la tienda y hacenos tu pedido!
          </p>
        </div>

        <div className="flex flex-col items-center md:items-start md:text-left">
          <h4 className="text-xl font-semibold text-white mb-4">Enlaces</h4>
          <ul className="space-y-2 text-center md:text-left">
            <li>
              <a href="#" className="flex items-center text-gray-400 hover:text-white transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Inicio
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center text-gray-400 hover:text-white transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Tienda
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center text-gray-400 hover:text-white transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Info
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-center md:items-start md:text-left">
          <h4 className="text-xl font-semibold text-white mb-4">Seguinos</h4>
          <ul className="space-y-2 text-center md:text-left">
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H2v-2a3 3 0 015.356-1.857M17 20v-2c0-.653-.306-1.267-.84-1.657m-4.657-4.657a4 4 0 115.657 5.657m-5.657-5.657a4 4 0 100-5.657m5.657 5.657a4 4 0 105.657-5.657" />
                </svg>
                Instagram
              </a>
            </li>
            <li>
              <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition-colors duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.155A5 5 0 015 12a5 5 0 013.288-3.155L6.5 7.5l.707-.707a.5.5 0 01.707 0l2.5 2.5a.5.5 0 010 .707l-2.5 2.5a.5.5 0 01-.707 0L6.5 16.5l1.788-1.788zM15.712 8.845A5 5 0 0119 12a5 5 0 01-3.288 3.155L17.5 16.5l-.707.707a.5.5 0 01-.707 0l-2.5-2.5a.5.5 0 010-.707l2.5-2.5a.5.5 0 01.707 0L17.5 7.5l-1.788 1.788z" />
                </svg>
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-8 text-gray-500 text-sm">
        <p className="mb-2 md:mb-0">© {new Date().getFullYear()} Boule El Pan</p>
        <div className="flex items-center space-x-2">
          <span className="text-gray-400 mr-2">Desarrollado por Agustina Peralta</span>
          <img src="https://www.svgrepo.com/show/452136/react.svg" alt="React" className="h-5 w-5" title="React" />
          <img src="https://www.svgrepo.com/show/374118/tailwind-css.svg" alt="Tailwind CSS" className="h-5 w-5" title="Tailwind CSS" />
          <img src="https://www.svgrepo.com/show/342171/next-js.svg" alt="Next.js" className="h-5 w-5" title="Next.js" />
        </div>
      </div>

      {/* Botón de Scroll-to-Top (Flotante) */}
      {showScrollTopButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 p-3 bg-white text-neutral-900 rounded-full shadow-lg hover:bg-gray-200 transition-colors duration-300 z-50 focus:outline-none"
          aria-label="Volver arriba"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </footer>
  );
};

export default Footer;