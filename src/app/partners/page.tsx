import Image from "next/image";

const partners = [
  { src: "/partners/partner-1.svg", alt: "University A logo", name: "University A" },
  { src: "/partners/partner-2.svg", alt: "University B logo", name: "University B" },
  { src: "/partners/partner-3.svg", alt: "University C logo", name: "University C" },
  { src: "/partners/partner-4.svg", alt: "University D logo", name: "University D" },
  { src: "/partners/partner-5.svg", alt: "University E logo", name: "University E" },
  { src: "/partners/partner-6.svg", alt: "University F logo", name: "University F" },
];

export default function PartnersPage() {
  return (
    <div className="container py-12 md:py-16">
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Partners</h1>
      <p className="mt-3 text-foreground/80 max-w-2xl">
        MAYA collaborates with universities, hospitals, research institutes, and patient organizations.
      </p>

      <div className="mt-10">
        <h2 className="text-sm font-medium text-foreground/70">MAYA Partners</h2>
        <div className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {partners.map((p) => (
            <div
              key={p.src}
              className="flex flex-col items-center justify-center rounded-md border border-border bg-background p-4 shadow-sm hover:shadow transition"
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={220}
                height={100}
                className="h-auto w-full max-w-[200px] object-contain"
              />
              <div className="mt-2 text-xs text-foreground/70 text-center">{p.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-lg border border-border bg-muted p-6">
        <div className="text-sm text-foreground/70">
          Replace placeholders with university logos in the `public/partners/` folder. Accepted formats: SVG, PNG.
        </div>
      </div>
    </div>
  );
}


