import { Metadata } from 'next'
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'
import ContactForm from '@/components/ContactForm'
import siteConfig from '@/content/site-config.json'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact ${siteConfig.company.name} for custom flower arrangements, wedding flowers, and same-day delivery in Toronto. Get in touch today!`,
  openGraph: {
    title: `Contact Us | ${siteConfig.company.name}`,
    description: 'Get in touch for custom arrangements and flower delivery in Toronto.',
  },
}

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-accent-600 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Get in touch with us for custom arrangements, inquiries, or to place an order
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Address</h3>
                    <p className="text-gray-700">
                      {siteConfig.company.address.street}
                      <br />
                      {siteConfig.company.address.city}, {siteConfig.company.address.province}
                      <br />
                      {siteConfig.company.address.postalCode}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiPhone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Phone</h3>
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      {siteConfig.contact.phone}
                    </a>
                    {siteConfig.contact.whatsapp && (
                      <div className="mt-2">
                        <a
                          href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-green-600 hover:text-green-700 text-sm"
                        >
                          WhatsApp: {siteConfig.contact.whatsapp}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiMail className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Email</h3>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-primary-600 hover:text-primary-700"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FiClock className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Business Hours</h3>
                    <div className="text-gray-700 space-y-1 text-sm">
                      <p>
                        <strong>Monday - Friday:</strong>{' '}
                        {siteConfig.contact.hours.monday}
                      </p>
                      <p>
                        <strong>Saturday:</strong> {siteConfig.contact.hours.saturday}
                      </p>
                      <p>
                        <strong>Sunday:</strong> {siteConfig.contact.hours.sunday}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8">
                <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                  <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.5!2d-79.2620!3d43.7315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDQzJzUzLjQiTiA3OcKwMTUnNDMuMiJX!5e0!3m2!1sen!2sca!4v1234567890`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

