"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, type LucideIcon } from "lucide-react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type Project = {
  title: string;
  description: string;
  stack: string[];
  href?: string;
  repo?: string;
  image?: string;
  imageAlt?: string;
  statusLabel?: string;
  icon: LucideIcon;
};

export default function ProjectCard({ project }: { project: Project }) {
  const {
    title,
    description,
    stack,
    href,
    repo,
    image,
    imageAlt,
    statusLabel,
    icon: Icon,
  } = project;

  const previewBody = image ? (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={`${BASE_PATH}${image}`}
      alt={imageAlt ?? `${title} preview`}
      loading="lazy"
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
    />
  ) : (
    <div className="ascii-stage relative flex h-full w-full flex-col items-center justify-center gap-2 text-muted">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-accent">
        <Icon size={22} aria-hidden="true" />
      </span>
      <span className="font-mono text-[11px] opacity-80">
        {href
          ? href.replace(/^https?:\/\//, "").replace(/\/$/, "")
          : (statusLabel ?? "private project")}
      </span>
    </div>
  );

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-accent/60 hover:shadow-[0_0_24px_rgba(34,197,94,0.08)]"
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-background"
        >
          {previewBody}
        </a>
      ) : (
        <div
          aria-hidden="true"
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border bg-background"
        >
          {previewBody}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-accent">
              <Icon size={16} aria-hidden="true" />
            </span>
            <h3 className="truncate font-mono text-base font-semibold text-foreground">
              {title}
            </h3>
          </div>
          {href && (
            <ArrowUpRight
              size={16}
              className="shrink-0 text-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              aria-hidden="true"
            />
          )}
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rainbow-box inline-flex w-fit items-center gap-2 rounded-md border px-4 py-2 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span aria-hidden="true">&gt;</span>
              View Project
            </a>
          ) : (
            <span className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-background px-4 py-2 font-mono text-xs text-muted">
              {statusLabel ?? "Private Repo"}
            </span>
          )}
          {repo && (
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code of ${title} on GitHub`}
              className="inline-flex w-fit items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 font-mono text-xs text-muted transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Github size={13} aria-hidden="true" />
              Source
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
