import { BookOpen } from "lucide-react"

interface CoverPlaceholderProps {
  title: string
  className?: string
}

const colors = [
  "from-orange-400 to-rose-400",
  "from-violet-400 to-purple-500",
  "from-cyan-400 to-blue-400",
  "from-emerald-400 to-teal-500",
  "from-amber-400 to-orange-400",
  "from-pink-400 to-rose-500",
  "from-indigo-400 to-violet-500",
  "from-lime-400 to-emerald-500",
]

function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash)
  }
  return Math.abs(hash)
}

export function CoverPlaceholder({ title, className }: CoverPlaceholderProps) {
  const colorIndex = hashString(title) % colors.length
  const gradient = colors[colorIndex]

  return (
    <div
      className={`flex flex-col items-center justify-center bg-gradient-to-br ${gradient} p-4 text-white ${className ?? ""}`}
    >
      <BookOpen className="mb-2 h-8 w-8 opacity-80" />
      <p className="text-center font-heading text-sm font-semibold leading-tight opacity-90">
        {title}
      </p>
    </div>
  )
}
