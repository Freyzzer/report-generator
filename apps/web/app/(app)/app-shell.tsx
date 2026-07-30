"use client"

import { Sidebar } from "@/features/dashboard/components/sidebar"
import { Navbar } from "@/features/dashboard/components/navbar"
import { useSidebar } from "@/features/dashboard/components/sidebar-context"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { Sidebar as MobileSidebar } from "@/features/dashboard/components/sidebar"
import { cn } from "@/lib/utils"

function AppShell({ children }: { children: React.ReactNode }) {
  const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar()

  return (
    <div className="flex min-h-screen">
      <div className="hidden md:block">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
        />
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <MobileSidebar
            collapsed={false}
            onToggle={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div
        className={cn(
          "flex flex-1 flex-col transition-all duration-300",
          collapsed ? "md:ml-16" : "md:ml-64"
        )}
      >
        <Navbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}

export { AppShell }
