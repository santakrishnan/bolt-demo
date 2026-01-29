export default function TestColorsPage() {
  return (
    <div className="space-y-4 p-8">
      <h1 className="font-bold text-2xl">CSS Variable Test</h1>

      <div className="space-y-2">
        <div className="bg-primary p-4 text-primary-foreground">
          Primary Background (bg-primary)
        </div>
        <div className="bg-secondary p-4 text-secondary-foreground">
          Secondary Background (bg-secondary)
        </div>
        <div className="bg-accent p-4 text-accent-foreground">
          Accent Background (bg-accent)
        </div>
        <div className="bg-muted p-4 text-muted-foreground">
          Muted Background (bg-muted)
        </div>
      </div>

      <div className="space-y-2">
        <div className="border border-border p-4">Border (border-border)</div>
        <div className="border bg-card p-4 text-card-foreground">
          Card (bg-card)
        </div>
      </div>

      <div className="space-y-2">
        <p style={{ color: "var(--primary)" }}>
          Direct CSS Variable: var(--primary)
        </p>
        <p
          style={{
            backgroundColor: "var(--primary)",
            color: "var(--primary-foreground)",
            padding: "1rem",
          }}
        >
          Direct CSS Variable Background
        </p>
      </div>
    </div>
  );
}
