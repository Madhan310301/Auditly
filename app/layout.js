import './globals.css'
import Sidebar from '@/components/Sidebar'

export const metadata = {
  title: 'Auditly | AI Financial Coach',
  description: 'Your intelligent personal financial advisor and wealth coach.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
