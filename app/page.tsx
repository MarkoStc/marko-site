import Image from "next/image";
import type { ReactNode } from "react";

const navItems = [
  { label: "Profile", href: "#profile" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const profileItems = [
  {
    title: "Model quality & evaluation",
    description:
      "Experience with benchmarking, reproducible evaluation workflows, classification performance analysis, and systematic comparison of learning methods.",
  },
  {
    title: "LLMs & grounded reasoning",
    description:
      "Current work with Swiss AI involves long-context reasoning, QA-based evaluation, verifiable reward signals, and multi-hop reasoning tasks.",
  },
  {
    title: "Retrieval, ranking & classification interest",
    description:
      "Strong ML/statistics foundation with projects involving NLP, classifiers, robustness, feature selection, dimensionality reduction, and model behavior analysis.",
  },
  {
    title: "Production-minded engineering",
    description:
      "Industry experience at Nutanix working on low-level C++ changes for distributed storage systems, with focus on reliability, performance, and testing.",
  },
];

const research = [
  {
    title: "Swiss AI",
    role: "Student Researcher",
    date: "2026 – Present",
    description:
      "Working on long-context reasoning for the Apertus LLM through reinforcement learning, verifiable reward signals, QA-based evaluation, and multi-hop reasoning tasks.",
    tags: ["LLMs", "QA evaluation", "RL", "Long-context reasoning"],
    links: [
      {
        label: "QA Gym GitHub",
        href: "https://github.com/swiss-ai/qa-gym",
      },
    ],
  },
  {
    title: "EPFL Risk Analytics and Optimization Laboratory",
    role: "Research Student",
    date: "2025 – Present",
    description:
      "Researching robust Markov decision processes with applications in reinforcement learning, uncertainty-aware decision-making, and optimization under distributional shift.",
    tags: ["Robust MDPs", "RL", "Optimization", "Policy robustness"],
    links: [
      {
        label: "Semester Project GitHub",
        href: "https://github.com/MarkoStc/Semester-project---RAO-EPFL",
      },
      {
        label: "Project PDF",
        href: "/projects/rao-semester-project.pdf",
      },
    ],
  },
  {
    title: "Fellay Lab, EPFL",
    role: "Student Researcher",
    date: "2025 – Present",
    description:
      "Developed ML benchmarking pipelines for reproducible evaluation workflows and systematic comparative analysis across high-dimensional datasets.",
    tags: ["Benchmarking", "Model evaluation", "ML pipelines", "Reproducibility"],
    links: [
      {
        label: "Project PDF",
        href: "/projects/fellay-lab.pdf",
      },
    ],
  },
];

const projects = [
  {
    title: "Red Queen Moderation",
    description:
      "Offline reinforcement learning framework where an adversarial Evader agent learns text perturbations that fool a DistilBERT hate-speech classifier, followed by adversarial retraining to improve robustness.",
    tags: ["REINFORCE", "DistilBERT", "NLP", "PyTorch", "RunAI"],
    links: [
      {
        label: "Project PDF",
        href: "/projects/red-queen-moderation.pdf",
      },
    ],
  },
  {
    title: "Feature Selection & Dimensionality Reduction",
    description:
      "B.Sc. thesis evaluating filter, wrapper, and embedded feature selection methods, with analysis of classification performance, generalization, and model complexity.",
    tags: ["ML", "Statistics", "Classification", "Dimensionality reduction"],
    links: [
      {
        label: "Thesis PDF",
        href: "/projects/feature-selection-thesis.pdf",
      },
    ],
  },
  {
    title: "SOS Eau Giteranyi",
    description:
      "Environmental impact project contributing to water access and sustainability efforts.",
    tags: ["Impact", "Environment", "Sustainability"],
    links: [
      {
        label: "Website",
        href: "https://sos-eau-giteranyi.org",
      },
    ],
  },
];

const experience = [
  {
    role: "Software Engineering Intern",
    org: "Nutanix — Core Data Path Team",
    date: "Jun 2025 – Sep 2025",
    description:
      "Worked on operational log replication for distributed systems, developing and testing low-level C++ changes in a remote server environment with focus on performance, reliability, and parallelism.",
  },
  {
    role: "Student Assistant",
    org: "University of Belgrade",
    date: "2023 – 2025",
    description:
      "Supported courses in stochastic systems, signals and systems, and control systems through project evaluation, problem sessions, and student support.",
  },
  {
    role: "Logistics & Event Management",
    org: "Tribalion",
    date: "2023 – 2024",
    description:
      "Helped organize large-scale race operations, including logistics, infrastructure coordination, and on-site management.",
  },
];

const skills = [
  {
    title: "Applied ML",
    items: [
      "Model evaluation",
      "Classification",
      "Benchmarking",
      "Feature selection",
      "Dimensionality reduction",
      "Statistical analysis",
    ],
  },
  {
    title: "LLMs & learning systems",
    items: [
      "Large language models",
      "Deep reinforcement learning",
      "QA-based evaluation",
      "Multi-hop reasoning",
      "Neural networks",
      "Markov decision processes",
    ],
  },
  {
    title: "Engineering",
    items: [
      "Python",
      "C/C++",
      "PyTorch",
      "Hugging Face Transformers",
      "Git",
      "Linux",
      "SQL",
    ],
  },
  {
    title: "Systems & tooling",
    items: [
      "Distributed systems exposure",
      "Remote server development",
      "HPC clusters",
      "SLURM",
      "RunAI",
      "LaTeX",
    ],
  },
];

const awards = [
  "Dositeja Scholarship for studies abroad",
  "Scholarship for Gifted Students, 2019–2025",
  "1st Prize, Serbian National Mathematics Competition",
  "1st Prize, National French Language Competition",
  "1st Place, Automation at Elektrijada 2024",
  "Mensa Member",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-stone-50/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="font-semibold tracking-tight text-slate-950">
            Marko Stojanović
          </a>

          <div className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="/Marko_Stojanovic_CV.pdf"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            CV
          </a>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-20 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-28">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
            Applied ML · LLMs · Evaluation · Systems
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-slate-950 md:text-7xl">
            Marko Stojanović
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-700">
            EPFL M.Sc. student in Electrical Engineering on the AI & ML track,
            focused on reinforcement learning, LLM reasoning, robust
            decision-making, model evaluation, and scalable ML systems.
          </p>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            I am interested in building reliable machine learning systems that
            combine model quality, evaluation, retrieval, classification, and
            LLM-based reasoning.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#profile"
              className="rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              View profile
            </a>
            <a
              href="https://github.com/MarkoStc"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 transition hover:border-blue-700 hover:text-blue-700"
            >
              GitHub
            </a>
            <a
              href="mailto:marko.stojanovic@epfl.ch"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 transition hover:border-blue-700 hover:text-blue-700"
            >
              Email
            </a>
          </div>
        </div>

        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <Image
              src="/profile.jpg"
              alt="Marko Stojanović"
              width={900}
              height={900}
              className="h-80 w-full object-cover"
              priority
            />
          </div>

          <div className="mt-6 space-y-4">
            <MiniStat label="Current" value="EPFL M.Sc. AI & ML track" />
            <MiniStat label="Research" value="Swiss AI · EPFL RAO · Fellay Lab" />
            <MiniStat label="ML focus" value="LLMs · Evaluation · NLP · Retrieval" />
            <MiniStat label="Engineering" value="Python · PyTorch · C++ · Linux" />
          </div>
        </aside>
      </section>

      <Section id="profile" eyebrow="Profile" title="Applied machine learning & engineering">
        <p className="max-w-3xl text-lg leading-8 text-slate-700">
          My work connects research experimentation with practical engineering:
          training and evaluating models, building reproducible ML workflows,
          analyzing robustness, and contributing to reliable software systems.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {profileItems.map((item) => (
            <Card key={item.title}>
              <h3 className="text-xl font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="research" eyebrow="Research" title="Research experience">
        <div className="grid gap-6 md:grid-cols-3">
          {research.map((item) => (
            <Card key={item.title}>
              <p className="text-sm font-medium text-blue-700">{item.date}</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{item.role}</p>
              <p className="mt-4 leading-7 text-slate-600">
                {item.description}
              </p>
              <TagList tags={item.tags} />
              <LinkList links={item.links} />
            </Card>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Selected work" title="Projects">
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title}>
              <h3 className="text-2xl font-semibold text-slate-950">
                {project.title}
              </h3>
              <p className="mt-4 leading-7 text-slate-600">
                {project.description}
              </p>
              <TagList tags={project.tags} />
              <LinkList links={project.links} />
            </Card>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Industry & teaching" title="Experience">
        <div className="space-y-5">
          {experience.map((item) => (
            <div
              key={item.role}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                <div>
                  <h3 className="text-xl font-semibold text-slate-950">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-slate-500">{item.org}</p>
                </div>
                <p className="text-sm font-medium text-blue-700">{item.date}</p>
              </div>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Capabilities" title="Industry-oriented skills">
        <div className="grid gap-6 md:grid-cols-4">
          {skills.map((skill) => (
            <Card key={skill.title}>
              <h3 className="text-lg font-semibold text-slate-950">
                {skill.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                {skill.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="Education" title="Academic background">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <p className="text-sm font-medium text-blue-700">2025 – Present</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-950">EPFL</h3>
            <p className="mt-3 text-slate-600">
              M.Sc. Electrical Engineering, AI & ML Track
            </p>
            <p className="mt-2 text-slate-500">GPA: 5.58 / 6</p>
          </Card>

          <Card>
            <p className="text-sm font-medium text-blue-700">2021 – 2025</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-950">
              University of Belgrade
            </h3>
            <p className="mt-3 text-slate-600">
              B.Sc. Electrical Engineering, Signals and Systems
            </p>
            <p className="mt-2 text-slate-500">GPA: 9.85 / 10</p>
          </Card>
        </div>
      </Section>

      <Section id="awards" eyebrow="Recognition" title="Selected awards">
        <div className="grid gap-3 md:grid-cols-2">
          {awards.map((award) => (
            <div
              key={award}
              className="rounded-xl border border-slate-200 bg-white p-4 text-slate-700 shadow-sm"
            >
              {award}
            </div>
          ))}
        </div>
      </Section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white shadow-xl md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-300">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Let&apos;s connect.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-300">
            I&apos;m interested in industry ML opportunities involving model
            quality, LLM evaluation, retrieval, classification, RAG-style
            systems, and scalable ML engineering.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:marko.stojanovic@epfl.ch"
              className="rounded-full bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-blue-100"
            >
              Email me
            </a>
            <a
              href="/Marko_Stojanovic_CV.pdf"
              className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-blue-300 hover:text-blue-300"
            >
              Download CV
            </a>
            <a
              href="https://github.com/MarkoStc"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-blue-300 hover:text-blue-300"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 pb-10 text-sm text-slate-500">
        © {new Date().getFullYear()} Marko Stojanović. Built with Next.js.
      </footer>
    </main>
  );
}

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-14">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
        {eyebrow}
      </p>
      <h2 className="mb-8 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">
      {children}
    </div>
  );
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-600"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function LinkList({
  links,
}: {
  links: {
    label: string;
    href: string;
  }[];
}) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
          className="text-sm font-semibold text-blue-700 hover:text-blue-900"
        >
          {link.label} →
        </a>
      ))}
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-950">{value}</p>
    </div>
  );
}