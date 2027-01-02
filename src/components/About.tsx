import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";
import TerminalWindow from "./TerminalWindow";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const specs = [
  { key: "os", value: "Arch Linux" },
  { key: "wm", value: "i3" },
  { key: "shell", value: "fish" },
  { key: "campus", value: "Gunadarma · S1 SI (GPA 3.69)" },
  { key: "location", value: "Cilandak, South Jakarta" },
  { key: "servers", value: "Ubuntu · Nginx · Docker · Cloudflare" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6">
      <Reveal>
        <TerminalWindow title="walman@portfolio:~$ cat about.md">
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-14">
            <div className="mx-auto md:mx-0">
              {/* Dua foto ditumpuk: dark mode → profile-dark, light mode → profile (cross-fade via CSS) */}
              <div className="relative h-48 w-48 sm:h-56 sm:w-56">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE_PATH}/profile-dark.jpeg`}
                  alt="Portrait of Faber Walman Sitorus"
                  width={1086}
                  height={1448}
                  className="profile-photo-dark absolute inset-0 h-full w-full rounded-md border border-border object-cover object-top"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE_PATH}/profile.jpeg`}
                  alt=""
                  aria-hidden="true"
                  width={1086}
                  height={1448}
                  className="profile-photo-light absolute inset-0 h-full w-full rounded-md border border-border object-cover object-top"
                />
              </div>
            </div>

            <div className="text-center md:text-left">
              <h2 className="font-mono text-2xl font-bold text-foreground">
                <span className="rainbow-ink"># </span>About Me
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                I&apos;m Faber Walman, a 7th-semester Information Systems
                student based in Cilandak, South Jakarta. Most of my time goes
                into building web apps with Laravel, Next.js, and MySQL, plus
                Rust tools for Linux desktop and home networking — from Arch
                Linux + i3 utilities to self-hosted DNS monitoring — then
                deploying and maintaining them on Linux servers.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                I like knowing what runs underneath the framework — from
                database schemas, Nginx sockets, and OpenWrt DNS routing to
                tracking down a live server issue without losing data.
              </p>

              {/* fastfetch-style real setup & info */}
              <dl className="mt-7 grid gap-x-8 gap-y-2 border-t border-border pt-5 text-left font-mono text-xs sm:grid-cols-2 sm:text-sm">
                {specs.map(({ key, value }) => (
                  <div key={key} className="flex gap-3">
                    <dt className="w-20 shrink-0 text-accent">{key}</dt>
                    <dd className="min-w-0 truncate text-muted">{value}</dd>
                  </div>
                ))}
              </dl>

              <SocialLinks className="mt-7 justify-center md:justify-start" />
            </div>
          </div>
        </TerminalWindow>
      </Reveal>
    </section>
  );
}
