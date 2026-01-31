import './ui/global.css'
import { montserrat } from './ui/fonts'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        {children}
        <footer className='py-10 flex justify-center items-center'>
          Hecho con amor por Luz Malaspina ❤️
        </footer>
      </body>
    
    </html>
  )
}
