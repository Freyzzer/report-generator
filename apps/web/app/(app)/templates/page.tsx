export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Templates</h2>
          <p className="text-sm text-muted-foreground">
            Design and manage report templates
          </p>
        </div>
      </div>
      <div className="rounded-lg border border-border bg-card p-12 text-center">
        <p className="text-sm text-muted-foreground">
          No templates yet. Create a template to define your report layout.
        </p>
      </div>
    </div>
  )
}
