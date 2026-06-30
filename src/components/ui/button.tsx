type ButtonProps = {
  children: React.ReactNode
  type?: "button" | "submit"
  variant?: "primary" | "secondary" | "danger"
  onClick?: () => void
}

export function Button({
  children,
  type = "button",
  variant = "primary",
  onClick,
}: ButtonProps) {
  const variantClassName = {
    primary: "bg-gray-950 text-white hover:bg-gray-800",
    secondary: "border border-gray-300 bg-white text-gray-950 hover:bg-gray-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
  }[variant]

  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${variantClassName}`}
    >
      {children}
    </button>
  )
}
