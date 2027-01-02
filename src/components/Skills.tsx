import { Folder } from "lucide-react";
import Reveal from "./Reveal";
import TerminalWindow from "./TerminalWindow";

const categories: { name: string; skills: string[] }[] = [
  { name: "Frontend/", skills: ["React", "Next.js", "TypeScript", "Vite", "Tailwind CSS", "Chart.js", "Framer Motion"] },
  { name: "Backend/", skills: ["Laravel", "PHP", "Rust", "Axum", "WebSocket", "Node.js", "REST API", "Sanctum", "Midtrans", "Nginx"] },
  { name: "Linux/", skills: ["Arch & Fedora", "i3wm", "GTK4", "Ubuntu Server", "Bash", "systemd"] },
  { name: "Cloud & Network/", skills: ["Cloudflare", "Vercel", "OpenWrt", "AdGuard Home", "DNS", "SSL"] },
  { name: "Database/", skills: ["MySQL", "MariaDB", "SQLite", "Supabase"] },
  { name: "Tools & Automation/", skills: ["Git", "Docker", "Telegram Bot", "Apps Script", "Google Sheets", "tmux", "Figma", "XAMPP"] },
  { name: "DataAnalytics/", skills: ["Python", "SQL", "R", "Spreadsheet", "Power BI"] },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6"
    >
      <Reveal>
        <h2 className="mb-8 font-mono text-xl text-foreground sm:text-2xl">
          <span className="text-muted">walman@portfolio:~$</span>{" "}
          <span className="text-accent">tree skills/</span>
        </h2>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, i) => (
          <Reveal key={cat.name} delay={i * 0.05}>
            <TerminalWindow title={`~/skills/${cat.name}`} className="h-full">
              <div className="flex items-center gap-2 font-mono text-sm text-foreground">
                <Folder size={15} className="rainbow-ink" aria-hidden="true" />
                {cat.name}
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </TerminalWindow>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
