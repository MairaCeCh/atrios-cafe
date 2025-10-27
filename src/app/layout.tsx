import './globals.css'
import { Inter } from 'next/font/google'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import {Arima} from "next/font/google";

// Fuente por defecto (puedes cambiarla si quieres)
const inter = Inter({ subsets: ['latin'] })


const arima = Arima({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-roboto',
})



// Metadata por defecto
export const metadata = {
  title: 'Atrio Café',
  description: 'Donde cada taza cuenta una historia',
}


export default function RootLayout({ children }) {
  return (
     <html lang="es" className="h-full" id='inicio'> {/* AÑADIR h-full AQUÍ */}
      {/* Añadir min-h-screen o min-h-full si tu CSS no está funcionando */}
      <body className={`${inter.className} ${arima.className} flex flex-col min-h-screen`}> 
        <Navbar />
        <main className="flex-grow "> 
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}



 