interface AuthorPlaceholderProps {
  name: string
  className?: string
}

export function AuthorPlaceholder({ name, className }: AuthorPlaceholderProps) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <div
      className={`flex items-center justify-center bg-muted text-muted-foreground font-heading font-bold text-xl ${className ?? ""}`}
    >
      {initials}
    </div>
  )
}
