const projects = [
  {
    bg: "#E6F1FB",
    icon: "⚡",
    title: "RailsAI — API Platform",
    desc: "A Ruby on Rails REST API with AI-powered content processing. Built for scale with background jobs and PostgreSQL.",
    tags: ["Ruby on Rails", "PostgreSQL", "REST API", "AI"],
  },
  {
    bg: "#EAF3DE",
    icon: "🤖",
    title: "NextInsight — Dashboard",
    desc: "AI-powered analytics dashboard built in Next.js. Integrates Claude API for natural language data queries.",
    tags: ["Next.js", "TypeScript", "AI API", "Tailwind CSS"],
  },
  {
    bg: "#FAEEDA",
    icon: "✨",
    title: "VueStar — Events App",
    desc: "A Vue.js event management application with real-time updates and a clean mobile-first UI.",
    tags: ["Vue.js", "JavaScript", "REST API"],
  },
  {
    bg: "#E1F5EE",
    icon: "🐍",
    title: "DataPulse — Pipeline",
    desc: "Python data ingestion pipeline with a RESTful API layer. Processes and surfaces metrics from multiple sources.",
    tags: ["Python", "PostgreSQL", "API Design"],
  },
  {
    bg: "#FAECE7",
    icon: "🚀",
    title: "TeamHub — Collab Tool",
    desc: "Full-stack team collaboration tool with real-time presence, task tracking, and GitHub integration.",
    tags: ["Full Stack", "Next.js", "Ruby on Rails"],
  },
];

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="bg-white border-t border-b border-gray-200 px-10 py-20"
    >
      <span className="block text-[0.75rem] uppercase tracking-[0.08em] text-gray-500 mb-2">
        Portfolio
      </span>
      <h2 className="font-serif text-[2.2rem] leading-[1.15] mb-12 text-gray-900">
        Selected work.
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => (
          <div
            key={p.title}
            className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden hover:border-gray-400 transition-colors cursor-pointer"
          >
            <div
              className="h-[140px] flex items-center justify-center text-[2.5rem]"
              style={{ backgroundColor: p.bg }}
            >
              {p.icon}
            </div>
            <div className="p-5">
              <h3 className="text-[0.95rem] font-medium mb-1.5 text-gray-900">
                {p.title}
              </h3>
              <p className="text-[0.82rem] text-gray-500 leading-[1.5] mb-3.5">
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.7rem] px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
