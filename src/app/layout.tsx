import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sistema de Monitoreo',
  description: 'Dashboard industrial para monitoreo ambiental y de calidad del proceso de lixiviación de níquel',
  metadataBase: new URL('https://proyecto-ingeneria-ambiental.vercel.app'),
  openGraph: {
    title: 'Sistema de Monitoreo · Planta de NiSO₄',
    description: 'Dashboard industrial para monitoreo ambiental y de calidad del proceso de lixiviación de níquel',
    images: [{ url: '/og.png', width: 1440, height: 900 }],
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="bg-grid-pattern min-h-screen">
        {children}
      </body>
    </html>
  )
}


