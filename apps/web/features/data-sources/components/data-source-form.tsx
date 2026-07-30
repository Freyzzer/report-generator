"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createDataSource } from "../actions"

const initialState: { error?: string; success?: string } = {}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Creating..." : "Create data source"}
    </Button>
  )
}

export function DataSourceForm() {
  const [state, formAction] = useActionState(createDataSource, initialState)

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          placeholder="e.g. Monthly Sales Data"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Type</Label>
        <Select name="type" required>
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="csv">CSV</SelectItem>
            <SelectItem value="excel">Excel</SelectItem>
            <SelectItem value="database">Database</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="file">File (CSV or Excel)</Label>
        <div className="flex items-center gap-2">
          <Input
            id="file"
            name="file"
            type="file"
            accept=".csv,.xlsx,.xls"
            className="file:text-foreground"
          />
          <Upload className="size-4 shrink-0 text-muted-foreground" />
        </div>
        <p className="text-xs text-muted-foreground">
          Upload a CSV or Excel file. For database connectors, no file is needed.
        </p>
      </div>

      {state?.error && (
        <p className="text-sm text-destructive">{state.error}</p>
      )}
      {state?.success && (
        <p className="text-sm text-green-600 dark:text-green-400">
          {state.success}
        </p>
      )}

      <SubmitButton />
    </form>
  )
}
