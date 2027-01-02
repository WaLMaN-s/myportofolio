"use client";

import { Coffee, GraduationCap, Heart, Palmtree, Layers, MailOpen, Wifi } from "lucide-react";
import Reveal from "./Reveal";
import ProjectCard, { type Project } from "./ProjectCard";

const projects: Project[] = [
  {
    title: "ruangnalarkita",
    description:
      "Indonesian CAT exam prep platform for CPNS & PPPK (TWK, TIU, TKP, SKB) with slide-based lessons, server-authoritative tryout timer, Excel bulk import, and Midtrans billing.",
    stack: ["Next.js 16", "Laravel 13", "Sanctum", "Midtrans"],
    href: "https://ruangnalarkita.web.id/",
    image: "/projects/ruang-nalar.webp",
    imageAlt: "Preview of RuangNalarKita dashboard",
    icon: GraduationCap,
  },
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
    title: "wifi-monitor",
    description:
      "Self-hosted DNS & server health monitor for home WiFi with OpenWrt, AdGuard Home, Rust (Axum + SQLite), React, and a Telegram alert bot.",
    details: [
      "Live per-device DNS query feed (<5s latency) streamed over WebSocket.",
      "Device identification via AdGuard Clients, DHCP leases, and ARP table, including randomized-MAC detection.",
      "Real-time server & service health monitoring: AdGuard Home status, collector status, online devices, and daily query counts.",
      "Automatic category alerts (gambling, adult, malware/phishing) with dashboard pop-up alerts and one-tap whitelist.",
      "Interactive Telegram bot (/status, /perangkat, /hariini, /alert, /cari) with inline /menu buttons.",
      "Per-device summaries, CSV export, and automatic 30-day log retention cleanup.",
    ],
    stack: ["Rust", "Axum", "React", "AdGuard Home", "SQLite"],
    repo: "https://github.com/WaLMaN-s/wifi-monitor",
    image: "/projects/wifi-monitor.webp",
    imageAlt: "Architecture diagram of WiFi Monitor with OpenWrt, Raspberry Pi, AdGuard Home, and Rust backend",
    statusLabel: "Self-Hosted · Local Network",
    icon: Wifi,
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
    imageAlt: "Preview of Undangan Nikah admin dashboard overview",
    statusLabel: "Private Repo · Demo on Request",
    icon: MailOpen,
  },
  {
    title: "trip-rajaampat",
    description:
      "Tour package booking site for Raja Ampat with interactive Google Maps locations, QRIS/bank transfer payment proof upload, and an admin verification dashboard.",
    stack: ["PHP", "PDO", "MySQL", "Vanilla JS"],
    href: "https://trip-rajaampat.infinityfreeapp.com/trip_rajaampat/public/",
    repo: "https://github.com/WaLMaN-s/trip_rajaampat",
    image: "/projects/trip-rajaampat.webp",
    imageAlt: "Preview of Raja Ampat Trip booking website",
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
