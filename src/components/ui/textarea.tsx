type TextareaProps = {
  id: string
  name: string
  label: string
  value: string
  placeholder?: string
  onChange: (value: string) => void
}

export function Textarea({
  id,
  name,
  label,
  value,
  placeholder,
  onChange,
}: TextareaProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <textarea
        id={id}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        rows={5}
        className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none transition focus:border-gray-950"
      />
    </div>
  )
}
