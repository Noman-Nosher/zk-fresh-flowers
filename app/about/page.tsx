import { Metadata } from 'next'
import Image from 'next/image'
import aboutContent from '@/content/about.json'
import siteConfig from '@/content/site-config.json'

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${siteConfig.company.name}, Toronto's premier florist. Our mission, values, and commitment to delivering fresh, beautiful flowers.`,
  openGraph: {
    title: `About Us | ${siteConfig.company.name}`,
    description: `Learn about ${siteConfig.company.name}, Toronto's premier florist.`,
  },
}

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-accent-600 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">About ZK Fresh Flowers</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Your trusted local florist in Toronto, delivering fresh, beautiful flowers
            for every occasion since 2025.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">{aboutContent.mission.title}</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {aboutContent.mission.content}
            </p>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">{aboutContent.history.title}</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {aboutContent.history.content}
            </p>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Company Information</h3>
              <ul className="space-y-2 text-gray-700">
                <li>
                  <strong>Legal Name:</strong> {siteConfig.company.legalName}
                </li>
                <li>
                  <strong>Ontario Corporation Number:</strong>{' '}
                  {siteConfig.company.corporationNumber}
                </li>
                <li>
                  <strong>Date of Incorporation:</strong>{' '}
                  {siteConfig.company.incorporationDate}
                </li>
                <li>
                  <strong>Jurisdiction:</strong> {siteConfig.company.jurisdiction}
                </li>
                <li>
                  <strong>Service Area:</strong> {siteConfig.company.serviceArea}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutContent.values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">
                    {index === 0 && '✨'}
                    {index === 1 && '🎨'}
                    {index === 2 && '💝'}
                    {index === 3 && '🤝'}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="section-padding bg-secondary-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">{aboutContent.guarantee.title}</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {aboutContent.guarantee.content}
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">{aboutContent.team.title}</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {aboutContent.team.content}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

