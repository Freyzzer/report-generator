import { FileText } from "lucide-react"
import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 dark:bg-zinc-950 px-4">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2 font-semibold text-foreground"
      >
        <FileText className="size-6 text-primary" />
        ReportForge
      </Link>

      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-6 shadow-sm">
        {children}
      </div>
    </div>
  )
}
