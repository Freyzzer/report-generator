"use client"

import * as React from "react"
import { Root, Viewport, Scrollbar, Thumb } from "radix-ui/scroll-area"

import { cn } from "@/lib/utils"

function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Root>) {
  return (
    <Root
      data-slot="scroll-area"
      className={cn("relative overflow-hidden", className)}
      {...props}
    >
      <Viewport data-slot="scroll-area-viewport" className="size-full rounded-[inherit]">
        {children}
      </Viewport>
      <Scrollbar
        data-slot="scroll-area-scrollbar"
        orientation="vertical"
        className="flex touch-none select-none p-0.5 transition-colors w-2.5"
      >
        <Thumb
          data-slot="scroll-area-thumb"
          className="relative flex-1 rounded-full bg-border"
        />
      </Scrollbar>
    </Root>
  )
}

export { ScrollArea }
