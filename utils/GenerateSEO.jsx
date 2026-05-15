const generateSEO = (keyword, location) => {
  return {
    title: `${keyword} Services in ${location}`,
    description: `Find the best ${keyword} services in ${location}. Fast, reliable and affordable solutions near you.`,
    keywords: `${keyword}, ${location}, ${keyword} services`,
  }
}

export default generateSEO;