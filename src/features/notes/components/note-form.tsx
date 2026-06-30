import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type NoteFormProps = {
  title: string
  content: string
  category: string
  isEditing: boolean
  onTitleChange: (value: string) => void
  onContentChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onSubmit: () => void
  onCancelEdit: () => void
}

export function NoteForm({
  title,
  content,
  category,
  isEditing,
  onTitleChange,
  onContentChange,
  onCategoryChange,
  onSubmit,
  onCancelEdit,
}: NoteFormProps) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">
          {isEditing ? "Edit Note" : "Create Note"}
        </h2>

        <p className="mt-1 text-sm text-gray-600">
          {isEditing
            ? "Update your selected note."
            : "Add a new learning note."}
        </p>
      </div>

      <div className="space-y-4">
        <Input
          id="title"
          name="title"
          label="Title"
          value={title}
          placeholder="Example: Learn Next.js"
          onChange={onTitleChange}
        />

        <Input
          id="category"
          name="category"
          label="Category"
          value={category}
          placeholder="Example: Next.js"
          onChange={onCategoryChange}
        />

        <Textarea
          id="content"
          name="content"
          label="Content"
          value={content}
          placeholder="Write your note content here..."
          onChange={onContentChange}
        />

        <div className="flex flex-wrap gap-3">
          <Button type="button" onClick={onSubmit}>
            {isEditing ? "Update Note" : "Create Note"}
          </Button>

          {isEditing && (
            <Button
              type="button"
              variant="secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
