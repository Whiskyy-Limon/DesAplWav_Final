import './globals.css'

export const metadata = {
  title: 'Next + Express Demo'
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  )
}
