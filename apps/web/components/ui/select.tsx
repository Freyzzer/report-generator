"use client"

import * as React from "react"
import {
  Root,
  Trigger,
  Value,
  Icon,
  Portal,
  Content,
  Viewport,
  Item,
  ItemText,
  ItemIndicator,
  Label,
  Separator,
} from "radix-ui/select"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

function Select({
  name,
  required,
  onValueChange,
  ...props
}: React.ComponentProps<typeof Root> & {
  name?: string
  required?: boolean
}) {
  return (
    <Root
      data-slot="select"
      onValueChange={(value) => {
        if (onValueChange) onValueChange(value)
        const input = document.querySelector<HTMLInputElement>(
          `input[name="${name}"]`
        )
        if (input) {
          input.value = value
          input.dispatchEvent(new Event("input", { bubbles: true }))
        }
      }}
      {...props}
    >
      {name && (
        <input type="hidden" name={name} required={required} />
      )}
      <SelectTrigger>
        <SelectValue />
        <SelectIcon />
      </SelectTrigger>
      <SelectContent>
        <SelectViewport>{props.children}</SelectViewport>
      </SelectContent>
    </Root>
  )
}

function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Trigger>) {
  return (
    <Trigger
      data-slot="select-trigger"
      className={cn(
        "flex h-9 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-1 text-sm shadow-xs transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children}
    </Trigger>
  )
}

function SelectValue({
  className,
  ...props
}: React.ComponentProps<typeof Value>) {
  return (
    <Value
      data-slot="select-value"
      className={cn("text-sm text-foreground placeholder:text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectIcon({
  className,
  ...props
}: React.ComponentProps<typeof Icon>) {
  return (
    <Icon
      data-slot="select-icon"
      className={cn("text-muted-foreground", className)}
      {...props}
    >
      <ChevronDown className="size-4" />
    </Icon>
  )
}

function SelectPortal({
  ...props
}: React.ComponentProps<typeof Portal>) {
  return <Portal data-slot="select-portal" {...props} />
}

function SelectContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Content>) {
  return (
    <SelectPortal>
      <Content
        data-slot="select-content"
        className={cn(
          "relative z-50 max-h-96 min-w-32 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          className
        )}
        {...props}
      >
        {children}
      </Content>
    </SelectPortal>
  )
}

function SelectViewport({
  className,
  ...props
}: React.ComponentProps<typeof Viewport>) {
  return (
    <Viewport
      data-slot="select-viewport"
      className={cn("p-1", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Item>) {
  return (
    <Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        <ItemIndicator>
          <ChevronDown className="size-4 rotate-180 text-primary" />
        </ItemIndicator>
      </span>
      <ItemText>{children}</ItemText>
    </Item>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="select-label"
      className={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="select-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

export {
  Select,
  SelectTrigger,
  SelectValue,
  SelectIcon,
  SelectContent,
  SelectViewport,
  SelectItem,
  SelectLabel,
  SelectSeparator,
}
