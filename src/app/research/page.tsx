export default function ResearchPage() {
  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-2xl md:3xl font-semibold tracking-tight">Research</h1>
      <div className="mt-4 max-w-4xl space-y-6">
        <section>
          <h2 className="text-lg font-medium">Objectives</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-foreground/85 space-y-1">
            <li>Improve cardiovascular outcomes in AYA survivors through digital interventions.</li>
            <li>Continuously monitor physiological and behavioural biomarkers via iCARE.</li>
            <li>Identify high-impact risk factors for reducing cardiac event likelihood.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-lg font-medium">Methods</h2>
          <p className="mt-2 text-sm text-foreground/85">
            We integrate advanced monitoring systems, AI-driven analysis, and Social Sciences and Humanities
            (SSH) methodologies including Living Labs and co-research, engaging survivors and stakeholders
            throughout the research cycle.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-medium">Components</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-border p-4">
              <div className="text-sm font-medium">iCARE health hub</div>
              <p className="mt-1 text-sm text-foreground/70">Smart mirror, sensors, and home integration.</p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <div className="text-sm font-medium">AI conversational agent</div>
              <p className="mt-1 text-sm text-foreground/70">Personalized guidance and engagement.</p>
            </div>
            <div className="rounded-lg border border-border p-4">
              <div className="text-sm font-medium">Analytics & insights</div>
              <p className="mt-1 text-sm text-foreground/70">Risk prediction and tailored interventions.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


