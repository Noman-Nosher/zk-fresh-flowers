import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

interface Service {
  id: string
  title: string
  description: string
  image: string
  features: string[]
  startingPrice: string
}

interface ServiceCardProps {
  service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-48">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
        <p className="text-gray-600 mb-4">{service.description}</p>
        <ul className="space-y-2 mb-4">
          {service.features.slice(0, 3).map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <span className="text-primary-600 mt-1">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between">
          <span className="text-primary-600 font-bold">{service.startingPrice}</span>
          <Link
            href={`/products-services#${service.id}`}
            className="text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-2"
          >
            Learn More
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}

