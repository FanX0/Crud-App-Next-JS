"use client"

import { useState } from "react"
import { NoteForm } from "./note-form"
import { NoteList } from "./note-list"
import { initialNotes } from "../data"
import type { Note } from "../types"

export function NotesCrud() {
  const [notes, setNotes] = useState<Note[]>(initialNotes)
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const [content, setContent] = useState("")

  const isEditing = editingNoteId !== null

  function resetForm() {
    setTitle("")
    setCategory("")
    setContent("")
    setEditingNoteId(null)
  }

  function handleSubmit() {
    if (!title.trim() || !category.trim() || !content.trim()) {
      alert("Please fill all fields.")
      return
    }

    if (isEditing) {
      setNotes((currentNotes) =>
        currentNotes.map((note) =>
          note.id === editingNoteId
            ? {
                ...note,
                title,
                category,
                content,
              }
            : note
        )
      )

      resetForm()
      return
    }

    const newNote: Note = {
      id: crypto.randomUUID(),
      title,
      category,
      content,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    }

    setNotes((currentNotes) => [newNote, ...currentNotes])
    resetForm()
  }

  function handleEdit(note: Note) {
    setEditingNoteId(note.id)
    setTitle(note.title)
    setCategory(note.category)
    setContent(note.content)
  }

  function handleDelete(id: string) {
    const confirmed = confirm("Are you sure you want to delete this note?")

    if (!confirmed) {
      return
    }

    setNotes((currentNotes) =>
      currentNotes.filter((note) => note.id !== id)
    )

    if (editingNoteId === id) {
      resetForm()
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
      <NoteForm
        title={title}
        category={category}
        content={content}
        isEditing={isEditing}
        onTitleChange={setTitle}
        onCategoryChange={setCategory}
        onContentChange={setContent}
        onSubmit={handleSubmit}
        onCancelEdit={resetForm}
      />

      <NoteList
        notes={notes}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}
