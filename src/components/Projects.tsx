"use client";

import { Coffee, Heart, Gamepad2, Palmtree, Layers, MailOpen } from "lucide-react";
import Reveal from "./Reveal";
import ProjectCard, { type Project } from "./ProjectCard";

const projects: Project[] = [
  {
    title: "arch-dinamic",
    description:
      "Native Rust + GTK4 Dynamic Island and control center for Arch Linux + i3wm (~22–40 MB RAM) with quick settings, audio switcher, screen recording, and media controls.",
    stack: ["Rust", "GTK4", "Arch Linux", "i3"],
    href: "https://walman-s.github.io/arch-dinamic/",
    repo: "https://github.com/WaLMaN-s/arch-island/tree/feat/native-gtk",
    image: "/projects/arch-dinamic.webp",
    imageAlt: "Preview of Arch-dinamic v2 landing page",
    icon: Layers,
  },
  {
    title: "lorong-kopi",
    description:
      "Coffee shop online ordering platform with QR table scan, cart checkout, and an admin dashboard for menu and sales reports — live on Nginx and MySQL.",
    stack: ["Laravel 12", "MySQL", "Tailwind CSS"],
    href: "https://lorongkopi.my.id",
    image: "/projects/lorong-kopi.webp",
    imageAlt: "Preview of Lorong Kopi online ordering web app",
    icon: Coffee,
  },
  {
    title: "rivaria-wedding-organizer",
    description:
      "Landing page and company profile for RIVARIA Wedding & Event Organizer serving Cinere and Jabodetabek.",
    stack: ["React", "Vite", "CSS"],
    href: "https://walman-s.github.io/RIVARIA/",
    repo: "https://github.com/WaLMaN-s/RIVARIA",
    image: "/projects/rivaria.webp",
    imageAlt: "Preview of RIVARIA Wedding Organizer landing page",
    icon: Heart,
  },
  {
    title: "undangan-nikah",
    description:
      "Wedding Invitation Management System on Google Apps Script, Sheets, and Drive — personalized guest links, 10 themes, WhatsApp invites, RSVP tracking, and QR check-in.",
    stack: ["Apps Script", "Google Sheets", "Chart.js", "HTML/JS"],
    image: "/projects/undangan-nikah.webp",
    imageAlt: "Preview of Undangan Nikah Dark Boho wedding invitation theme",
    statusLabel: "Private Repo · Demo on Request",
    icon: MailOpen,
  },
  {
    title: "tiket-konser",
    description:
      "Concert ticketing system (PENTAS.HUB) with tiered pricing, payment confirmation, and an admin dashboard with Chart.js analytics.",
    stack: ["PHP", "MySQL", "Chart.js", "Bootstrap"],
    href: "https://tiket-konser.infinityfreeapp.com/",
    repo: "https://github.com/WaLMaN-s/project_tiket",
    icon: Gamepad2,
  },
  {
    title: "trip-rajaampat",
    description:
      "Tour package booking site for Raja Ampat with QRIS/bank transfer payment proof upload and an admin verification dashboard.",
    stack: ["PHP", "PDO", "MySQL", "Vanilla JS"],
    href: "https://triprajaampat.infinityfreeapp.com/public/",
    repo: "https://github.com/WaLMaN-s/trip_rajaampat",
    icon: Palmtree,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <h2 className="font-mono text-xl text-foreground sm:text-2xl">
          <span className="text-muted">walman@portfolio:~$</span>{" "}
          <span className="text-accent">ls projects</span>
        </h2>
      </Reveal>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.08} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
