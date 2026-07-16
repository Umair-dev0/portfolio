import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import umairAsset from "@/assets/umair.jpg.asset.json";
import {
  Mail, Phone, Github, Linkedin, MapPin, ArrowUpRight, Send,
  Code2, Server, Cpu, Layers, Database, Terminal, GraduationCap,
  Award, Cake, ChefHat, Languages,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Umair Sanderwale — Full-Stack Java Developer" },
      { name: "description", content: "Portfolio of Umair Sanderwale — Spring Boot, React, MySQL. Building scalable full-stack web applications." },
      { property: "og:title", content: "Umair Sanderwale — Full-Stack Java Developer" },
      { property: "og:description", content: "Spring Boot · React · MySQL · PostgreSQL — full-stack web apps." },
    ],
  }),
  component: Index,
});

const ROLES = ["Spring Boot Engineer", "Backend Builder", "Java Developer", "API Architect"];

function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[i];
    const speed = deleting ? 35 : 85;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = full.slice(0, text.length + 1);
        setText(next);
        if (next === full) setTimeout(() => setDeleting(true), 1500);
      } else {
        const next = full.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setI((i + 1) % ROLES.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i]);

  return (
    <span className="serif-italic text-secondary">
      {text}
      <span className="caret">|</span>
    </span>
  );
}

function Nav() {
  const links = [
    ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
    ["Education", "#education"], ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-secondary" />
          <span className="font-display text-2xl">Umair Sanderwale</span>
        </a>
        <ul className="hidden md:flex items-center gap-7 text-sm">
          {links.map(([l, h]) => (
            <li key={l}><a href={h} className="story-link text-foreground/80 hover:text-foreground">{l}</a></li>
          ))}
        </ul>
        <a href="#contact"
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-foreground transition-colors">
          Hire me <ArrowUpRight className="size-3.5" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-16 pb-20">
      <div className="fade-up">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-secondary" />
          </span>
          <span className="font-mono uppercase tracking-wider text-muted-foreground">Open to Full-Stack roles</span>
        </div>

        <h1 className="mt-8 font-display text-6xl sm:text-7xl lg:text-[8rem] leading-[0.9] tracking-tight">
          Hi, I'm <span className="serif-italic">Umair</span>.<br />
          A <Typewriter />
        </h1>

        <div className="mt-10 grid md:grid-cols-[1fr,auto] gap-10 items-end">
          <p className="max-w-xl text-lg text-muted-foreground leading-relaxed">
            I engineer scalable backends with <span className="text-foreground">Spring Boot</span>,{" "}
            <span className="text-foreground">Hibernate</span> and{" "}
            <span className="text-foreground">REST APIs</span> — paired with React on the front.
            Based in Kudachi, Karnataka. Currently shipping full-stack web projects.
          </p>

          {/* Small portrait */}
          <div className="flex items-center gap-4">
            <img
              src={umairAsset.url}
              alt="Umair Sanderwale"
              className="size-20 rounded-full object-cover border-2 border-secondary"
              loading="eager"
            />
            <div className="font-mono text-xs text-muted-foreground">
              <div>UMAIR SANDERWALE</div>
              <div className="text-foreground">est. 2003</div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-foreground transition-colors">
            Explore my work <ArrowUpRight className="size-4" />
          </a>
          <a href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium hover:border-secondary hover:text-secondary transition-colors">
            <Mail className="size-4" /> Let's talk
          </a>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-20 overflow-hidden border-y border-border py-5">
        <div className="marquee flex whitespace-nowrap gap-12 font-display text-3xl">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex gap-12 shrink-0">
              {["Java", "Spring Boot", "React", "MySQL", "PostgreSQL", "Hibernate", "REST APIs", "MongoDB", "Node.js"].map(w => (
                <span key={w} className="flex items-center gap-12">
                  <span>{w}</span>
                  <span className="text-secondary">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border">
        {[
          ["7.1", "B.E CGPA"],
          ["75%", "PUC Score"],
          ["02", "Major Projects"],
          ["01", "Certification"],
        ].map(([n, l]) => (
          <div key={l} className="bg-card p-6">
            <div className="font-display text-5xl">{n}</div>
            <div className="mt-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">— {kicker}</div>
      <h2 className="mt-3 font-display text-5xl sm:text-6xl leading-[1.05]">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        kicker="About"
        title={<>A developer who <span className="serif-italic text-secondary">ships</span>.</>}
      />
      <div className="grid lg:grid-cols-[1.4fr,1fr] gap-6">
        <div className="rounded-2xl border border-border bg-card p-8">
          <p className="text-lg leading-relaxed">
            I'm <span className="serif-italic">Umair Sanderwale</span>, a full-stack developer
            from Kudachi, Karnataka. I enjoy turning real problems into clean, working products —
            from a water-can delivery tracker to a complete salon management platform.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            My core is Java + Spring Boot on the backend with React on the front. I care about
            readable code, sensible APIs, and shipping things that actually run in production.
            Right now I'm focused on building <span className="text-foreground">full-stack web projects</span>.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">Personal</div>
          <ul className="space-y-5">
            {[
              [Cake, "Born", "27 February 2003"],
              [ChefHat, "Hobbies", "Cooking, Coding"],
              [Languages, "Languages", "English · Hindi · Urdu"],
              [MapPin, "Location", "Kudachi, Karnataka"],
            ].map(([Icon, k, v]: any) => (
              <li key={k} className="flex items-start gap-4">
                <Icon className="size-4 mt-1 text-secondary" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{k}</div>
                  <div className="font-medium">{v}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const SKILL_GROUPS = [
  { icon: Code2, title: "Languages", items: ["Java", "JavaScript", "SQL"] },
  { icon: Server, title: "Backend & Frameworks", items: ["Spring Boot", "Spring MVC", "Hibernate (JPA)", "REST APIs"] },
  { icon: Cpu, title: "Core Concepts", items: ["OOP", "Data Structures", "Collections", "Exception Handling"] },
  { icon: Layers, title: "Frontend", items: ["React", "HTML", "CSS", "JavaScript"] },
  { icon: Database, title: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB"] },
  { icon: Terminal, title: "Tools", items: ["Git", "GitHub", "IntelliJ IDEA", "VS Code"] },
];

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        kicker="Skills"
        title={<>What I <span className="serif-italic">work with</span>.</>}
        sub="The tools and concepts I reach for when building backends and full-stack apps."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden border border-border">
        {SKILL_GROUPS.map(({ icon: Icon, title, items }) => (
          <div key={title} className="group bg-card p-6 hover:bg-secondary/10 transition-colors">
            <div className="flex items-center justify-between">
              <Icon className="size-5 text-foreground" />
              <span className="font-mono text-xs text-muted-foreground">0{SKILL_GROUPS.findIndex(g => g.title === title) + 1}</span>
            </div>
            <h3 className="mt-6 font-display text-2xl">{title}</h3>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {items.map(s => (
                <span key={s} className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-mono">{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const PROJECTS = [
  {
    name: "Water Cans Delivery Management System",
    blurb: "An online platform to order water cans, track empty-can returns, manage daily deliveries, and auto-generate late-return fees. Helps distributors digitize their day-to-day operations and stay on top of every customer balance.",
    features: ["Order & delivery tracking", "Empty-can return ledger", "Auto late-fee billing"],
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    name: "Salon Management System",
    blurb: "A single web app that runs the day-to-day operations of a salon — appointment booking, services catalog, staff scheduling, billing, and customer history — all from one clean dashboard.",
    features: ["Appointment booking", "Staff & services management", "Billing + customer history"],
    tech: ["React", "Spring Boot", "PostgreSQL"],
  },
];

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        kicker="Selected work"
        title={<>Projects I've <span className="serif-italic text-secondary">built</span>.</>}
        sub="Full-stack apps shipped end-to-end — from schema to UI."
      />
      <div className="grid lg:grid-cols-2 gap-6">
        {PROJECTS.map((p, idx) => (
          <article key={p.name} className="group rounded-2xl border border-border bg-card p-8 hover:border-secondary transition-colors">
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Project 0{idx + 1}</span>
              <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-secondary group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="mt-5 font-display text-3xl leading-tight">{p.name}</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">{p.blurb}</p>

            <ul className="mt-5 space-y-2">
              {p.features.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm">
                  <span className="text-secondary">→</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {p.tech.map(t => (
                <span key={t} className="rounded-md bg-primary px-2.5 py-1 text-xs font-mono text-primary-foreground">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  const items = [
    {
      degree: "B.E — Computer Science Engineering",
      org: "Maratha Mandal's Engineering College, Belagavi",
      meta: "CGPA 7.1 / 10",
      year: "Graduating",
    },
    {
      degree: "Pre-University (PCMB — Science Stream)",
      org: "B. Shankaranand PU College, Kudachi",
      meta: "75%",
      year: "Completed",
    },
  ];
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        kicker="Education"
        title={<>Where I learned the <span className="serif-italic">craft</span>.</>}
      />
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((e) => (
          <div key={e.degree} className="rounded-2xl border border-border bg-card p-7 hover:border-secondary transition-colors">
            <div className="flex items-center justify-between">
              <GraduationCap className="size-5 text-secondary" />
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{e.year}</span>
            </div>
            <h3 className="mt-5 font-display text-2xl leading-tight">{e.degree}</h3>
            <p className="mt-2 text-muted-foreground">{e.org}</p>
            <div className="mt-5 inline-flex rounded-md border border-border bg-background px-3 py-1 text-xs font-mono">{e.meta}</div>
          </div>
        ))}
      </div>

      {/* Certification */}
      <div className="mt-8">
        <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">— Certifications</div>
        <div className="rounded-2xl border border-border bg-card p-7 flex items-center gap-5 hover:border-secondary transition-colors">
          <Award className="size-6 text-secondary" />
          <div className="flex-1">
            <h3 className="font-display text-2xl leading-tight">Full Stack Java Development</h3>
            <p className="text-sm text-muted-foreground">KodNest</p>
          </div>
          <span className="hidden sm:inline-flex rounded-md bg-secondary px-3 py-1 text-xs font-mono text-secondary-foreground">Completed</span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const cards = [
    { icon: Mail, label: "Email", value: "umaircs112@gmail.com", href: "mailto:umaircs112@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 95383 13733", href: "tel:+919538313733" },
    { icon: Github, label: "GitHub", value: "Umair-dev0", href: "https://github.com/Umair-dev0" },
    { icon: Linkedin, label: "LinkedIn", value: "umair-sanderwale", href: "https://www.linkedin.com/in/umair-sanderwale-8a6618261" },
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle
        kicker="Contact"
        title={<>Let's <span className="serif-italic text-secondary">build</span> something.</>}
        sub="Open to internship and junior full-stack roles. The fastest way to reach me is email."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border border-border">
        {cards.map(c => (
          <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
            className="group bg-card p-5 hover:bg-secondary/10 transition-colors">
            <div className="flex items-center justify-between">
              <c.icon className="size-4" />
              <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-secondary transition-colors" />
            </div>
            <div className="mt-6 text-xs font-mono uppercase tracking-wider text-muted-foreground">{c.label}</div>
            <div className="mt-1 font-medium truncate">{c.value}</div>
          </a>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-primary text-primary-foreground p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-4xl leading-tight">Have a project in <span className="serif-italic text-secondary">mind</span>?</h3>
          <p className="mt-2 text-primary-foreground/70">Drop a message — I'll get back within 24 hours.</p>
        </div>
        <a href="mailto:umaircs112@gmail.com"
          className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground hover:scale-105 transition-transform">
          <Send className="size-4" /> Send a message
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>© {new Date().getFullYear()} Umair Sanderwale</div>
        <div className="font-mono text-xs">Kudachi · Karnataka · India</div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
