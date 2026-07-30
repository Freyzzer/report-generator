"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"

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
import { createMetric } from "../actions"

const initialState: { error?: string; success?: string } = {}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Adding..." : "Add metric"}
    </Button>
  )
}

export function MetricForm({ reportId }: { reportId: string }) {
  const boundAction = createMetric.bind(null, reportId)
  const [state, formAction] = useActionState(boundAction, initialState)

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          placeholder="e.g. Total Revenue"
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="field">Field</Label>
          <Input
            id="field"
            name="field"
            placeholder="e.g. amount"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="aggregation">Aggregation</Label>
          <Select name="aggregation">
            <SelectTrigger>
              <SelectValue placeholder="Select aggregation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sum">Sum</SelectItem>
              <SelectItem value="avg">Average</SelectItem>
              <SelectItem value="count">Count</SelectItem>
              <SelectItem value="min">Minimum</SelectItem>
              <SelectItem value="max">Maximum</SelectItem>
              <SelectItem value="distinct">Distinct count</SelectItem>
            </SelectContent>
          </Select>
        </div>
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
