import { FiStar } from 'react-icons/fi'

interface Testimonial {
  id: number
  name: string
  location: string
  rating: number
  text: string
  service: string
}

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <FiStar key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-gray-700 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
      <div className="border-t pt-4">
        <p className="font-semibold text-gray-900">{testimonial.name}</p>
        <p className="text-sm text-gray-600">{testimonial.location}</p>
        <p className="text-xs text-primary-600 mt-1">{testimonial.service}</p>
      </div>
    </div>
  )
}

