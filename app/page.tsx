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
    title: "Reinforcement learning for LLMs",
    description:
      "Current work focuses on using reinforcement learning, verifiable reward signals, QA-based evaluation, and multi-hop reasoning tasks to improve long-context LLM behavior.",
  },
  {
    title: "Reasoning, agents & long trajectories",
    description:
      "Interested in methods that help models reason over long contexts, revise outputs, learn from structured feedback, and handle complex multi-step tasks.",
  },
  {
    title: "Experiment-driven research",
    description:
      "Experience building reproducible ML pipelines, evaluating model behavior, comparing learning methods, and analyzing results across high-dimensional datasets.",
  },
  {
    title: "Strong engineering foundation",
    description:
      "Industry experience at Nutanix working with low-level C++ changes for distributed storage systems, with focus on performance, reliability, and testing.",
  },
];

const research = [
  {
    title: "Swiss AI",
    role: "Student Researcher",
    date: "2026 – Present",
    description:
      "Working on improving long-context reasoning capabilities of the Apertus LLM through reinforcement learning. Designing RL training pipelines with verifiable reward signals, QA-based evaluation, and multi-hop reasoning tasks.",
    tags: [
      "LLMs",
      "Reinforcement learning",
      "Verifiable rewards",
      "Long-context reasoning",
      "PyTorch",
      "Hugging Face",
    ],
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
      "Researching robust Markov decision processes with applications in reinforcement learning, focusing on uncertainty-aware decision-making, optimization under distributional shift, and policy robustness.",
    tags: [
      "Robust MDPs",
      "Reinforcement learning",
      "Optimization",
      "Policy robustness",
      "Theory",
    ],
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
      "Developed ML benchmarking pipelines for large-scale model evaluation, reproducible workflows, and systematic comparative analysis of learning methods across high-dimensional datasets.",
    tags: [
      "Model evaluation",
      "Benchmarking",
      "ML pipelines",
      "Reproducibility",
      "Analysis",
    ],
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
      "Offline reinforcement learning framework where an adversarial Evader agent learns text perturbations that fool a DistilBERT hate-speech classifier. The classifier is then adversarially retrained to improve robustness.",
    tags: [
      "REINFORCE",
      "DistilBERT",
      "NLP",
      "Adversarial training",
      "PyTorch",
      "RunAI",
    ],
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
      "B.Sc. thesis systematically evaluating filter, wrapper, and embedded feature selection methods, with analysis of classification performance, generalization, and model complexity.",
    tags: [
      "Machine learning",
      "Statistics",
      "Classification",
      "Dimensionality reduction",
      "Evaluation",
    ],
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
    title: "RL & optimization",
    items: [
      "Deep reinforcement learning",
      "Robust Markov decision processes",
      "Policy robustness",
      "Optimization under uncertainty",
      "Distribution shift",
      "Sequential decision-making",
    ],
  },
  {
    title: "LLMs & reasoning",
    items: [
      "Long-context reasoning",
      "Verifiable reward signals",
      "QA-based evaluation",
      "Multi-hop reasoning",
      "Hugging Face Transformers",
      "LLM training pipelines",
    ],
  },
  {
    title: "Experimentation",
    items: [
      "Model evaluation",
      "Benchmarking",
      "Reproducible workflows",
      "Comparative analysis",
      "Classification metrics",
      "Research documentation",
    ],
  },
  {
    title: "Engineering",
    items: [
      "Python",
      "C/C++",
      "PyTorch",
      "Git",
      "Linux",
      "SQL",
      "HPC clusters",
      "SLURM",
      "RunAI",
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
                className="text-sm font-medium text-slate-600 transition hover:text-indigo-700"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="/Marko_Stojanovic_CV.pdf"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800"
          >
            CV
          </a>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-20 md:grid-cols-[1.1fr_0.9fr] md:pb-28 md:pt-28">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-indigo-700">
            Reinforcement Learning · LLMs · Reasoning · Evaluation
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-slate-950 md:text-7xl">
            Marko Stojanović
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-700">
            EPFL M.Sc. student in Electrical Engineering on the AI & ML track,
            focused on reinforcement learning, large language models, robust
            decision-making, and scalable ML experimentation.
          </p>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            I am interested in research and engineering work that improves how
            language models reason, learn from structured feedback, and perform
            reliably on long-horizon tasks.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#profile"
              className="rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-indigo-800"
            >
              View profile
            </a>
            <a
              href="https://github.com/MarkoStc"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 transition hover:border-indigo-700 hover:text-indigo-700"
            >
              GitHub
            </a>
            <a
              href="mailto:marko.stojanovic@epfl.ch"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 transition hover:border-indigo-700 hover:text-indigo-700"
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
            <MiniStat label="Focus" value="RL · LLM reasoning · Evaluation" />
            <MiniStat label="Engineering" value="Python · PyTorch · C++ · Linux" />
          </div>
        </aside>
      </section>

      <Section
        id="profile"
        eyebrow="Profile"
        title="RL research, LLM reasoning, and practical implementation"
      >
        <p className="max-w-3xl text-lg leading-8 text-slate-700">
          My work connects reinforcement learning theory, LLM training
          pipelines, reproducible experimentation, and software engineering. I
          enjoy building systems that make models more capable, reliable, and
          easier to evaluate.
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
              <p className="text-sm font-medium text-indigo-700">{item.date}</p>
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
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                <div>
                  <h3 className="text-xl font-semibold text-slate-950">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-slate-500">{item.org}</p>
                </div>
                <p className="text-sm font-medium text-indigo-700">
                  {item.date}
                </p>
              </div>
              <p className="mt-4 max-w-3xl leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Capabilities" title="Research-oriented skills">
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
            <p className="text-sm font-medium text-indigo-700">2025 – Present</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-950">EPFL</h3>
            <p className="mt-3 text-slate-600">
              M.Sc. Electrical Engineering, AI & ML Track
            </p>
            <p className="mt-2 text-slate-500">GPA: 5.58 / 6</p>
          </Card>

          <Card>
            <p className="text-sm font-medium text-indigo-700">2021 – 2025</p>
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
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Let&apos;s connect.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-slate-300">
            I&apos;m interested in research and engineering opportunities around
            reinforcement learning, LLM reasoning, verifiable rewards, robust
            decision-making, and scalable ML systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="mailto:marko.stojanovic@epfl.ch"
              className="rounded-full bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-indigo-100"
            >
              Email me
            </a>
            <a
              href="/Marko_Stojanovic_CV.pdf"
              className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-indigo-300 hover:text-indigo-300"
            >
              Download CV
            </a>
            <a
              href="https://github.com/MarkoStc"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-indigo-300 hover:text-indigo-300"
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
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-indigo-700">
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
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md">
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
          className="text-sm font-semibold text-indigo-700 hover:text-indigo-900"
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