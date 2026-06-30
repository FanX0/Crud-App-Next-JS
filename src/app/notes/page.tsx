import { PageHeader } from "@/components/shared/page-header"
import { NotesCrud } from "@/features/notes/components/notes-crud"

export default function NotesPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10 text-gray-950">
      <div className="mx-auto max-w-6xl space-y-8">
        <PageHeader
          title="Notes CRUD App"
          description="Create, read, update, and delete your learning notes."
        />

        <NotesCrud />
      </div>
    </main>
  )
}
