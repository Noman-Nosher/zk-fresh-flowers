import Image from 'next/image'
import Link from 'next/link'
import homepageContent from '@/content/homepage.json'

export default function Hero() {
  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center justify-center mt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={homepageContent.hero.image}
          alt="Fresh flowers arrangement"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          {homepageContent.hero.title}
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          {homepageContent.hero.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href={homepageContent.hero.ctaLink} className="btn-primary">
            {homepageContent.hero.ctaText}
          </Link>
          <Link
            href={homepageContent.hero.secondaryCtaLink}
            className="btn-secondary bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20"
          >
            {homepageContent.hero.secondaryCtaText}
          </Link>
        </div>
      </div>
    </section>
  )
}

