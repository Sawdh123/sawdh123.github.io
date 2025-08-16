import './globals.css'

export const metadata = {
  title: 'Awadh Al-yzidi - Portfolio',
  description: 'Software Developer & AI Enthusiast Portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
