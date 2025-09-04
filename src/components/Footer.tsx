import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 mt-16">
      <div className="container py-12 md:py-16 grid gap-12 md:grid-cols-3">
        {/* Funding */}
        <div>
          <div className="text-md tracking-widest font-semibold text-foreground/80">FUNDING</div>
          <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
          This project has received funding from the 2024 EU Cancer Mission call, topic 05: Improving the understanding and 
          management of late-effects in adolescents and young 
          adults (AYA) with cancer (RIA). The EU Cancer Mission is part of the Horizon 
          Europe framework programme, supporting collaborative research to advance 
          cancer prevention, diagnosis, treatment, and survivorship.
          </p>
          <div className="mt-8">
            <Image
              src="/funders/EU-Horizon-Europe.jpg"
              alt="Funder logo"
              width={110}
              height={30}
              className="h-auto w-auto"
            />
          </div>
        </div>

        {/* Project facts */}
        <div>
          <div className="text-md tracking-widest font-semibold text-foreground/80">PROJECT FACTS</div>
          <dl className="mt-4 space-y-3 text-sm text-foreground/85">
            <div>
              <dt className="font-medium">Project Coordinator</dt>
              <dd className="text-foreground/80">To be announced</dd>
            </div>
            <div>
              <dt className="font-medium">Duration</dt>
              <dd className="text-foreground/80">45 months</dd>
            </div>
          </dl>
        </div>

        {/* Contact */}
        <div>
          <div className="text-md tracking-widest font-semibold text-foreground/80">CONTACT US</div>
          <div className="mt-4 text-sm">
            <div className="font-medium">Email</div>
            <a href="mailto:maya.eu@rgu.ac.uk" className="text-foreground/80 hover:underline">
              maya.eu@rgu.ac.uk
            </a>
          </div>
          <div className="mt-6 text-sm">
            <div className="font-medium">Project Lead</div>
            <div className="text-foreground/80">Prof. Dimitrios Fotiadis</div>
            <div className="text-foreground/70">Unit of Medical Technology and Intelligent Information Systems
            Department of Materials Science and Engineering,</div>
            <div className="text-foreground/70">University of Ioannina</div>

            <div className="text-foreground/70">T.Th.1186, T.K, CampusIoannina University</div>
            <div className="text-foreground/70">Ioannina 451 10, Greece</div>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container py-6 text-xs text-foreground/60 flex items-center justify-between">
          <div>&copy; {new Date().getFullYear()} MAYA Project</div>
          <div className="space-x-4">
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/accessibility" className="hover:underline">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


