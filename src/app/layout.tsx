import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Rizwan Hssan Portfolio',
  description: 'Professional AI Developer Portfolio Website',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Header */}
        <header className="bg-blue-600 text-white">
          <nav className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">Rizwan Hassan</h1>
            <div className="space-x-6">
              <Link href="/" className="hover:text-gray-200">Home</Link>
              <Link href="/about" className="hover:text-gray-200">About</Link>
              <Link href="/contact" className="hover:text-gray-200">Contact</Link>
            </div>
          </nav>
        </header>

        {/* Main content */}
        <main className="container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-200 text-center py-4 mt-10">
          &copy; 2025 Rizwan Hassan | All rights reserved
        </footer>
      </body>
    </html>
  )
}
