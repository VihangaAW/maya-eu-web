export default function ContactPage() {
  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-3 text-foreground/80 max-w-2xl">
        Interested in collaborating or learning more? Reach out.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <form className="rounded-lg border border-border p-6 bg-background">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input className="mt-1 w-full rounded-md border border-border bg-background p-2 focus:outline-none focus:ring-2 focus:ring-brand" />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium">Email</label>
            <input type="email" className="mt-1 w-full rounded-md border border-border bg-background p-2 focus:outline-none focus:ring-2 focus:ring-brand" />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium">Message</label>
            <textarea rows={5} className="mt-1 w-full rounded-md border border-border bg-background p-2 focus:outline-none focus:ring-2 focus:ring-brand" />
          </div>
          <button type="button" className="mt-6 inline-flex items-center rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow-sm hover:opacity-90 transition">
            Send
          </button>
        </form>
        <div className="rounded-lg border border-border p-6">
          <div className="text-sm font-medium">Email</div>
          <a href="mailto:contact@maya-project.org" className="mt-1 block text-sm text-foreground/80 hover:underline">
            contact@maya-project.org
          </a>
          <div className="mt-6 text-sm font-medium">Follow</div>
          <div className="mt-1 text-sm text-foreground/80">LinkedIn, X, and community channels.</div>
        </div>
      </div>
    </div>
  );
}


