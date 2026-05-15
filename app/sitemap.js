import services from "@/data/services.json"

export default function sitemap() {
  const baseUrl = "https://example.com"

  const servicePages = services.map(service => ({
    url: `${baseUrl}/${service.keyword}/${service.location}`,
    lastModified: new Date(),
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },

    ...servicePages,
  ]
}