import Link from "next/link"

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 text-center text-gray-950">
      <div className="max-w-md">
        <h1 className="text-4xl font-bold tracking-tight">
          Notes CRUD App
        </h1>

        <p className="mt-4 text-gray-600">
          A practice project for creating, reading, updating, and deleting data using React state in Next.js.
        </p>

        <div className="mt-8">
          <Link
            href="/notes"
            className="inline-flex rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Go to Notes
          </Link>
        </div>
      </div>
    </main>
  )
}
