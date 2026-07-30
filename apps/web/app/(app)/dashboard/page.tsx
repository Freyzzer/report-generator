export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Reports", value: "12", change: "+2 this week" },
          { label: "Pending Runs", value: "3", change: "Needs attention" },
          { label: "Active Templates", value: "8", change: "2 new" },
          { label: "Storage Used", value: "2.4 GB", change: "of 10 GB" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-border bg-card p-4"
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-1 text-2xl font-semibold text-card-foreground">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold text-card-foreground">
          Recent Activity
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          No recent activity to display.
        </p>
      </div>
    </div>
  )
}
