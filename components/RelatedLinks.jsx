import Link from "next/link"
import services from "@/data/services.json"

export default function RelatedLinks({ currentKeyword, currentLocation }) {
  const related = services.filter(
    item =>
      !(
        item.keyword === currentKeyword &&
        item.location === currentLocation
      )
  )
  
  const newRelated = related.map(item => item.keyword.split(" ").length > 1 ? {...item, param: item.keyword.split(" ").join("_").toLowerCase()} : {...item, param: item.keyword.toLowerCase()});

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-semibold mb-4">
        Related Services
      </h2>

      <ul className="space-y-2">
        {newRelated.map((item, index) => (
          <li key={index}>
            <Link
              className="text-blue-600 underline"
              href={`/${item.param}/${item.location}`}
            >
              {item.keyword} in {item.location}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}