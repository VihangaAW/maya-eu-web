export default function EventsPage() {
  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Events</h1>
      <p className="mt-3 text-foreground/80 max-w-2xl">
        Talks, workshops, and community engagement activities.
      </p>
      <div className="mt-8 grid gap-4">
        <div className="rounded-lg border border-border p-6">
          <div className="text-sm text-foreground/60">No upcoming events</div>
          <div className="mt-1 text-base">Check back soon for updates.</div>
        </div>
      </div>
    </div>
  );
}


