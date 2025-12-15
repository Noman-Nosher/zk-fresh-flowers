import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FiCheck, FiArrowRight } from 'react-icons/fi'
import servicesData from '@/content/services.json'
import siteConfig from '@/content/site-config.json'

export const metadata: Metadata = {
  title: 'Products & Services',
  description: `Explore our range of floral services including custom arrangements, wedding flowers, same-day delivery, and subscriptions. Serving Toronto, Ontario.`,
  openGraph: {
    title: `Products & Services | ${siteConfig.company.name}`,
    description: 'Custom flower arrangements, wedding flowers, and same-day delivery in Toronto.',
  },
}

export default function ProductsServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-accent-600 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">Our Products & Services</h1>
          <p className="text-xl max-w-2xl mx-auto">
            From custom arrangements to wedding flowers, we offer a full range of
            floral services to meet your needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-24">
            {servicesData.services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 items-center`}
              >
                <div className="flex-1 relative h-96 w-full rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-4xl font-bold mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-700 mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <FiCheck className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Starting at</p>
                      <p className="text-3xl font-bold text-primary-600">
                        {service.startingPrice}
                      </p>
                    </div>
                    <Link href="/contact" className="btn-primary">
                      Order Now
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your floral needs. We're here to help create
            something beautiful for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-secondary">
              Get in Touch
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="btn-secondary"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

