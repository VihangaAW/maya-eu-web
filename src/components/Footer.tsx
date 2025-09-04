import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 mt-16">
      <div className="container py-10 grid gap-10 md:grid-cols-3">
        <div>
          <div className="text-base font-semibold">MAYA</div>
          <p className="mt-2 text-sm text-foreground/70">
            Empowering AYA cancer survivors to manage cardiovascular health
            through continuous monitoring and personalized, AI-driven
            interventions.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="text-sm font-medium mb-3">Explore</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:underline">About</Link></li>
              <li><Link href="/research" className="hover:underline">Research</Link></li>
              <li><Link href="/news" className="hover:underline">News</Link></li>
              <li><Link href="/events" className="hover:underline">Events</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-medium mb-3">Connect</div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/partners" className="hover:underline">Partners</Link>
              </li>
              <li>
                <a href="mailto:contact@maya-project.org" className="hover:underline">contact@maya-project.org</a>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-sm text-foreground/60 md:text-right">
          <div>&copy; {new Date().getFullYear()} MAYA Project</div>
          <div className="mt-1">All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}


