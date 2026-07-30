import { SidebarProvider } from "@/features/dashboard/components/sidebar-context"
import { AppShell } from "./app-shell"

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppShell>{children}</AppShell>
    </SidebarProvider>
  )
}
