"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X, ZoomIn, type LucideIcon } from "lucide-react";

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
  details?: string[];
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
    details,
    icon: Icon,
  } = project;

  const [zoomOpen, setZoomOpen] = useState(false);
  const hasModal = !href && Boolean(image || details?.length);
  const canZoom = hasModal;

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [zoomOpen]);

  const previewBody = image ? (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE_PATH}${image}`}
        alt={imageAlt ?? `${title} preview`}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
      {canZoom && (
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded border border-border bg-background/85 px-2 py-1 font-mono text-[10px] text-foreground opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
          <ZoomIn size={12} className="text-accent" aria-hidden="true" />
          Zoom
        </span>
      )}
    </>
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
    <>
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
        ) : canZoom ? (
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={`Perbesar preview ${title}`}
            className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b border-border bg-background text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
          >
            {previewBody}
          </button>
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
            {href ? (
              <ArrowUpRight
                size={16}
                className="shrink-0 text-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                aria-hidden="true"
              />
            ) : (
              canZoom && (
                <ZoomIn
                  size={15}
                  className="shrink-0 text-muted opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                />
              )
            )}
          </div>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
            {description}
            {details && details.length > 0 && canZoom && (
              <>
                {" "}
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="font-mono text-xs text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Details
                </button>
              </>
            )}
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
            ) : canZoom ? (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="rainbow-box inline-flex w-fit items-center gap-2 rounded-md border px-4 py-2 font-mono text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ZoomIn size={13} aria-hidden="true" />
                {details && details.length > 0 ? "View Details" : "Preview Image"}
              </button>
            ) : (
              <span className="inline-flex w-fit items-center gap-2 rounded-md border border-border bg-background px-4 py-2 font-mono text-xs text-muted">
                {statusLabel ?? "Private Repo"}
              </span>
            )}
            {canZoom && statusLabel && (
              <span className="font-mono text-[11px] text-muted">
                {statusLabel}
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

      <AnimatePresence>
        {zoomOpen && image && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Preview ${title}`}
            onClick={() => setZoomOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-background/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              onClick={(event) => event.stopPropagation()}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-md border border-border bg-card shadow-[0_8px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-background/60 px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-1 shrink-0 rounded-[1px] bg-accent"
                  />
                  <span className="truncate font-mono text-xs text-foreground">
                    {title} — {details?.length ? "details" : "preview"}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="hidden select-none font-mono text-[10px] tracking-widest text-muted/60 sm:inline"
                  >
                    [i3]
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoomOpen(false)}
                    aria-label="Tutup preview"
                    className="flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors duration-200 hover:bg-card hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="overflow-y-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE_PATH}${image}`}
                  alt={imageAlt ?? `${title} preview`}
                  className={`${
                    details?.length ? "max-h-[55vh]" : "max-h-[78vh]"
                  } w-full bg-background object-contain`}
                />
                {details && details.length > 0 && (
                  <div className="border-t border-border bg-card p-5 sm:p-6">
                    <p className="font-mono text-xs text-accent">
                      <span className="text-muted">$</span> cat features.md
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {description}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {details.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm leading-relaxed text-foreground/90"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 font-mono text-xs text-accent"
                          >
                            &gt;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
