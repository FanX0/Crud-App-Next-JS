import { Button } from "@/components/ui/button"
import type { Note } from "../types"

type NoteItemProps = {
  note: Note
  onEdit: (note: Note) => void
  onDelete: (id: string) => void
}

export function NoteItem({
  note,
  onEdit,
  onDelete,
}: NoteItemProps) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
              {note.category}
            </span>

            <span className="text-xs text-gray-500">
              {note.createdAt}
            </span>
          </div>

          <h3 className="text-xl font-semibold">
            {note.title}
          </h3>

          <p className="mt-3 leading-7 text-gray-600">
            {note.content}
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => onEdit(note)}
          >
            Edit
          </Button>

          <Button
            type="button"
            variant="danger"
            onClick={() => onDelete(note.id)}
          >
            Delete
          </Button>
        </div>
      </div>
    </article>
  )
}
