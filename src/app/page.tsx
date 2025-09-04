import Link from "next/link";
import Image from "next/image";

const partners = [
  { src: "/partners/rgu.jpg", alt: "University A logo", name: "Robert Gordon University" },
  { src: "/partners/uoi.jpg", alt: "University B logo", name: "Panepistimio Ioanninon" },
  { src: "/partners/partner-3.svg", alt: "University C logo", name: "University C" },
  { src: "/partners/partner-4.svg", alt: "University D logo", name: "University D" },
  { src: "/partners/partner-5.svg", alt: "University E logo", name: "University E" },
  { src: "/partners/partner-6.svg", alt: "University F logo", name: "University F" },
];

export default function Home() {
  return (
    <div className="font-sans">
      {/* Background Image */}
      <section className="relative overflow-hidden min-h-[70vh] md:min-h-[85vh]">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{ backgroundImage: "url(/images/background-image-maya.png)" }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(7,10,18,0.0),rgba(7,10,18,0.1))]" />
        </div>
        <div className="container py-20 md:py-28 flex items-center">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
              MAYA: Empowering AYA cancer survivors’ cardiovascular health
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/90">
              Leveraging the iCARE health hub with a smart mirror and an
              AI-powered conversational agent, MAYA enables continuous
              monitoring and personalized interventions to improve outcomes and
              quality of life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow-sm hover:opacity-90 transition"
              >
                Learn more
              </Link>
              <Link
                href="/research"
                className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-medium bg-white/10 text-white backdrop-blur hover:bg-white/20 transition"
              >
                Explore research
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="container py-10 md:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
            <div className="text-3xl font-semibold">70%</div>
            <div className="mt-1 text-sm text-foreground/70">
              Target improvement in cardiovascular outcomes among AYA survivors
              in clinical study.
            </div>
          </div>
          <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
            <div className="text-3xl font-semibold">30%</div>
            <div className="mt-1 text-sm text-foreground/70">
              Aim to reduce major cardiac events via continuous monitoring and
              tailored interventions.
            </div>
          </div>
          <div className="rounded-lg border border-border bg-background p-6 shadow-sm">
            <div className="text-3xl font-semibold">Risk factors</div>
            <div className="mt-1 text-sm text-foreground/70">
              Managing hypertension, obesity, and diabetes through
              personalized, context-aware care.
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="container py-10 md:py-16">
        <div className="max-w-2xl">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
            An integrated, human-centered approach
          </h2>
          <p className="mt-3 text-foreground/80">
            MAYA combines advanced monitoring systems, AI-driven analysis, and
            participatory research, including social innovation, stakeholder
            engagement, Living Labs, and co-research.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-border p-6">
            <div className="text-base font-medium">Real-time monitoring</div>
            <p className="mt-2 text-sm text-foreground/70">
              Physiological and behavioral biomarker tracking via the iCARE
              health hub.
            </p>
          </div>
          <div className="rounded-lg border border-border p-6">
            <div className="text-base font-medium">AI-driven insights</div>
            <p className="mt-2 text-sm text-foreground/70">
              Analyzing diverse datasets to pinpoint the most impactful
              cardiovascular risk factors.
            </p>
          </div>
          <div className="rounded-lg border border-border p-6">
            <div className="text-base font-medium">Participatory research</div>
            <p className="mt-2 text-sm text-foreground/70">
              Co-design with survivors through Living Labs and multi-stakeholder
              engagement.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-16">
        <div className="rounded-xl border border-border bg-muted p-8 md:p-10">
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                Get involved
              </h3>
              <p className="mt-2 text-sm text-foreground/70 max-w-2xl">
                We welcome collaborators, clinicians, patient advocates, and
                AYA survivors to co-create better cardiovascular outcomes.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-md bg-brand px-4 py-2 text-sm font-medium text-brand-foreground shadow-sm hover:opacity-90 transition"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="container pb-16">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight">Partners</h2>
        <div className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((p) => (
            <div
              key={p.src}
              className="flex flex-col items-center justify-center bg-background p-4 transition"
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={220}
                height={100}
                className="h-auto w-full max-w-[200px] object-contain"
              />
              <div className="mt-2 text-md text-foreground/70 text-center">{p.name}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
