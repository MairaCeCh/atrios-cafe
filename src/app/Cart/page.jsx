import React from 'react';

// Se asume que este componente recibirá cartItems, subtotal, total, 
// y funciones como onUpdateQuantity y onRemoveItem del componente padre.
const Cart = ({ 
    cartItems = [], 
    subtotal = 0, 
    shipping = 250, // Se mantiene un valor de envío predeterminado para el cálculo visual, pero debe ser dinámico
    total = 0,
    onUpdateQuantity = () => {}, // Función para cambiar cantidad
    onRemoveItem = () => {},     // Función para remover el ítem
    onCheckout = () => {}        // Función para finalizar compra
}) => {

  // Si no se reciben los valores de subtotal/total desde el padre, los calculamos (opcional, pero buena práctica)
  // En un entorno real, es mejor pasar los valores ya calculados para evitar recálculos.
  const calculatedSubtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const calculatedTotal = calculatedSubtotal + shipping;


  // Función de formato para moneda (ejemplo de pesos argentinos)
  const formatPrice = (price) => {
    return `$${price.toLocaleString('es-AR')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Encabezado */}
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
          Tu Carrito de Compras 🛒
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-xl shadow-lg border border-gray-100">
            <p className="text-lg text-gray-500">Tu carrito está vacío. ¡Añade algunos productos!</p>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Columna Izquierda: Artículos del Carrito */}
            <div className="lg:w-2/3 space-y-4">
              {cartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center bg-white p-4 rounded-xl shadow-md border border-gray-100 transition-shadow duration-300 hover:shadow-lg"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg mr-4 border border-gray-100"
                  />
                  
                  {/* Info del Producto */}
                  <div className="flex-grow">
                    <h2 className="text-lg font-semibold text-gray-800">{item.title}</h2>
                    <p className="text-sm text-gray-600 mt-1">{formatPrice(item.price)} x {item.quantity}</p>
                    <p className="text-sm font-bold text-orange-500 mt-1">
                      Total: {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>

                  {/* Controles de Cantidad y Eliminación */}
                  <div className="flex items-center space-x-2">
                    {/* Botones para +/- cantidad (Necesitarían lógica de onUpdateQuantity) */}
                    {/* <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                    <span className="font-bold">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button> */}

                    <button 
                        onClick={() => onRemoveItem(item.id)}
                        className="text-gray-500 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50"
                        title="Eliminar producto"
                    >
                      {/* Ícono de Basura */}
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 100 2v6a1 1 0 102 0V8a1 1 0 00-2 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Columna Derecha: Resumen de la Orden */}
            <div className="lg:w-1/3">
              <div className="bg-white p-6 rounded-xl shadow-2xl border border-gray-100 sticky top-4">
                <h2 className="text-xl font-bold text-gray-800 border-b pb-3 mb-4">Resumen de la Orden</h2>
                
                <div className="space-y-2 text-gray-600">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-medium">{formatPrice(calculatedSubtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Envío:</span>
                    <span className="font-medium">{formatPrice(shipping)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-200 pt-4 mt-4">
                  <span className="text-xl font-bold text-gray-800">Total:</span>
                  <span className="text-2xl font-extrabold text-green-600">{formatPrice(calculatedTotal)}</span>
                </div>

                {/* Botón de Finalizar Compra */}
                <button
                  onClick={onCheckout}
                  className="mt-6 w-full bg-yellow-700 text-white hover:bg-yellow-800 
                  font-semibold py-3 rounded-lg transition duration-300 shadow-md 
                  flex items-center justify-center uppercase tracking-wider"
                >
                  Finalizar Compra
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;