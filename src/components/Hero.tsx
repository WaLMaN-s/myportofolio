"use client";

import { motion } from "framer-motion";
import TerminalWindow from "./TerminalWindow";
import FolderItem from "./FolderItem";
import Button from "./Button";
import Cursor from "./Cursor";
import AsciiLogo from "./AsciiLogo";
import { hasBlogArticles } from "./Blog";

const folders = [
  { name: "01_about_me", href: "#about" },
  { name: "02_projects", href: "#projects" },
  { name: "03_experience", href: "#experience" },
  { name: "04_skills", href: "#skills" },
  ...(hasBlogArticles ? [{ name: "05_blog", href: "#blog" }] : []),
  {
    name: hasBlogArticles ? "06_certificate" : "05_certificate",
    href: "#certificate",
  },
  {
    name: hasBlogArticles ? "07_contact" : "06_contact",
    href: "#contact",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
  return (
    <section id="home" className="mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:pt-36">
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <TerminalWindow title="walman@portfolio:~$ whoami">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-8 md:flex-row md:items-center"
          >
            <div className="min-w-0 flex-1">
              <motion.p
                variants={item}
                className="font-mono text-sm text-muted"
              >
                Hi, I&apos;m
              </motion.p>
              <motion.h1
                variants={item}
                className="mt-2 font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl xl:text-[2.75rem]"
              >
                Faber Walman Sitorus
                <Cursor className="ml-2" />
              </motion.h1>
              <motion.p
                variants={item}
                className="mt-3 font-mono text-base text-accent sm:text-lg"
              >
                Full Stack Developer &amp; Linux Enthusiast
              </motion.p>
              <motion.p
                variants={item}
                className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
              >
                Information Systems student at Universitas Gunadarma building
                full-stack PHP &amp; Laravel web apps and running them on Ubuntu
                Server, Nginx, and Cloudflare Tunnel.
              </motion.p>
              <motion.div
                variants={item}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button href="#projects">View Projects</Button>
                <Button href="/CV_baru.pdf" variant="ghost" external>
                  Download CV
                </Button>
              </motion.div>
            </div>

            <motion.div variants={item} className="shrink-0">
              <AsciiLogo />
            </motion.div>
          </motion.div>
        </TerminalWindow>

        <TerminalWindow
          title="walman@portfolio:~$ ls -a"
          className="hidden h-fit lg:block"
        >
          <p className="mb-3 font-mono text-xs text-muted">
            <span className="rainbow-ink">$</span> ls -a ./sections
          </p>
          <nav aria-label="Section shortcuts" className="flex flex-col gap-1">
            {folders.map((folder) => (
              <FolderItem key={folder.name} {...folder} />
            ))}
          </nav>
        </TerminalWindow>
      </div>
    </section>
  );
}
