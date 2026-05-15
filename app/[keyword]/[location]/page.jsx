import services from "@/data/services.json"
import spinTax from "@/utils/Spintax"
import generateSEO from "@/utils/GenerateSEO"

import ServiceCard from "@/components/ServiceCard"
import RelatedLinks from "@/components/RelatedLinks"
import { notFound } from "next/navigation"

export async function generateStaticParams() {
  return services.map(service => ({
    keyword: service.keyword,
    location: service.location,
  }))
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const seo = generateSEO(
    resolvedParams.keyword.split("_").map((word, index) => index === 0 ? word[0].toUpperCase() + word.slice(1) : word).join(" "),
    resolvedParams.location
  )

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,

    openGraph: {
      title: seo.title,
      description: seo.description,
      image: "/og-image.png",
    },

    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      image: "/og-image.png",
    },
  }
}


export default async function Page({ params }) {
  const resolvedParams = await params;
  const { keyword, location } = resolvedParams;

  const keywordWord = keyword.split("_").join(" ").toLowerCase();
  const locationWord = location.split("_").join(" ").toLowerCase();

  // Validate if keyword and location exist in services.json
  const isValid = services.some(
    (service) =>
      service.keyword.toLowerCase() === keywordWord.toLowerCase() &&
      service.location.toLowerCase() === locationWord.toLowerCase()
  );
  if (!isValid) {
    notFound();
  }

  const paragraphTemplate =
    "{Best|Top|Affordable|Professional} " +
    `${keyword} services in ${location}. ` +
    "{Fast response|Trusted experts|Reliable solutions} " +
    "for all your needs."

  const content = spinTax(paragraphTemplate)

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${keyword} Services in ${location}`,
    areaServed: location,
    serviceType: keyword,
  }

  return (
    <main className="max-w-4xl mx-auto p-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
      <ServiceCard
        keyword={keyword.split("_").map((word, index) => index === 0 ? word[0].toUpperCase() + word.slice(1) : word).join(" ")}
        location={location}
        content={content}
      />
      <RelatedLinks
        currentKeyword={keyword}
        currentLocation={location}
      />
    </main>
  )
}