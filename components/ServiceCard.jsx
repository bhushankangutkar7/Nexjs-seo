export default function ServiceCard({ keyword, location, content }) {
  return (
    <section className="border p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold mb-4 capitalize">
        {keyword} Services in {location}
      </h1>

      <p className="text-gray-400 leading-7">
        {content}
      </p>
    </section>
  )
}