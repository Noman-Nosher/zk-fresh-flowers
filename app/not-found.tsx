import Link from 'next/link'
import { FiHome, FiSearch } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20 pb-20">
      <div className="container-custom text-center">
        <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
        <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          Sorry, we couldn't find the page you're looking for. It might have been moved
          or doesn't exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary inline-flex items-center justify-center gap-2">
            <FiHome className="w-5 h-5" />
            Go Home
          </Link>
          <Link
            href="/products-services"
            className="btn-secondary inline-flex items-center justify-center gap-2"
          >
            <FiSearch className="w-5 h-5" />
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  )
}

