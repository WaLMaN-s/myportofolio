import Reveal from "./Reveal";
import Timeline, { type TimelineEntry } from "./Timeline";

const entries: TimelineEntry[] = [
  {
    year: "2026 — Now",
    title: "Full Stack Developer — Freelance",
    description:
      "Building and deploying Laravel 12 & Next.js apps end-to-end — including Lorong Kopi (lorongkopi.my.id), Nginx virtual hosts, PHP-FPM, and Cloudflare Tunnel.",
  },
  {
    year: "2025",
    title: "Backend & Linux Server Focus",
    description:
      "Focused on reservation systems, MySQL/MariaDB schemas, file permission hardening, and troubleshooting production downtime without data loss.",
  },
  {
    year: "2024",
    title: "Web Projects & Coursework",
    description:
      "Shipped concert ticketing (PENTAS.HUB), tour booking (Trip Raja Ampat), and small business sites with PHP, JavaScript, and SQL.",
  },
  {
    year: "2023",
    title: "Started Coding & Linux",
    description:
      "Entered Information Systems at Universitas Gunadarma, wrote my first PHP/SQL pages, and moved my laptop to Linux.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <h2 className="mb-10 font-mono text-xl text-foreground sm:text-2xl">
          <span className="text-muted">walman@portfolio:~$</span>{" "}
          <span className="text-accent">git log --experience</span>
        </h2>
      </Reveal>
      <Timeline entries={entries} />
    </section>
  );
}
