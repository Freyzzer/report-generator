"use client"

import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import * as React from "react"
import type { User } from "@supabase/supabase-js"

interface SessionContextValue {
  user: User | null
  loading: boolean
}

const SessionContext = React.createContext<SessionContextValue>({
  user: null,
  loading: true,
})

function SessionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [user, setUser] = React.useState<User | null>(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    const supabase = createClient()

    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user ?? null)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
      router.refresh()
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [router])

  return (
    <SessionContext.Provider value={{ user, loading }}>
      {children}
    </SessionContext.Provider>
  )
}

function useSession() {
  return React.useContext(SessionContext)
}

export { SessionProvider, useSession }
