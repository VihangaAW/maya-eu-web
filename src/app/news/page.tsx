export default function NewsPage() {
  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">News</h1>
      <p className="mt-3 text-foreground/80 max-w-2xl">
        Latest updates from the MAYA project, publications, and milestones.
      </p>
      <div className="mt-8 grid gap-4">
        <div className="rounded-lg border border-border p-6">
          <div className="text-sm text-foreground/60">Coming soon</div>
          <div className="mt-1 text-base">We will publish project news here.</div>
        </div>
      </div>
    </div>
  );
}


