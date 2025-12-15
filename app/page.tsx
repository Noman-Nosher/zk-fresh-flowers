import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import TestimonialCard from '@/components/TestimonialCard'
import siteConfig from '@/content/site-config.json'
import homepageContent from '@/content/homepage.json'
import servicesData from '@/content/services.json'
import testimonialsData from '@/content/testimonials.json'

export const metadata: Metadata = {
  title: 'Home',
  description: siteConfig.seo.defaultDescription,
  openGraph: {
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
  },
}

export default function HomePage() {
  const featuredServices = servicesData.services.filter((service) =>
    homepageContent.featuredServices.services.includes(service.id)
  )

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Why Choose Us Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {homepageContent.whyChooseUs.title}
            </h2>
            <p className="text-xl text-gray-600">
              {homepageContent.whyChooseUs.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {homepageContent.whyChooseUs.features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">
                    {feature.icon === 'fresh' && '🌸'}
                    {feature.icon === 'design' && '🎨'}
                    {feature.icon === 'delivery' && '🚚'}
                    {feature.icon === 'guarantee' && '✓'}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {homepageContent.featuredServices.title}
            </h2>
            <p className="text-xl text-gray-600">
              {homepageContent.featuredServices.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products-services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {homepageContent.testimonials.title}
            </h2>
            <p className="text-xl text-gray-600">
              {homepageContent.testimonials.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer CTA */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-4">
            {homepageContent.specialOffer.title}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {homepageContent.specialOffer.description}
          </p>
          <Link href={homepageContent.specialOffer.ctaLink} className="btn-secondary">
            {homepageContent.specialOffer.ctaText}
          </Link>
        </div>
      </section>
    </>
  )
}

