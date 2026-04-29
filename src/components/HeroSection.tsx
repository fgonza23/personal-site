const tags = [
  { label: "Next.js", active: true },
  { label: "Ruby on Rails", active: true },
  { label: "Vue.js", active: true },
  { label: "AI APIs", active: true },
  { label: "Python", active: false },
  { label: "PostgreSQL", active: false },
  { label: "REST APIs", active: false },
];

const stats = [
  { num: "5+", lbl: "Years experience" },
  { num: "10+", lbl: "Projects shipped" },
  { num: "2", lbl: "Enterprise clients" },
  { num: "∞", lbl: "Countries visited" },
];

export default function HeroSection() {
  return (
    <section
      id="header"
      className="bg-white border-b border-gray-200 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[480px] px-10 py-20"
    >
      <div>
        <h1 className="font-serif text-[3.4rem] leading-[1.1] tracking-tight mb-6 text-gray-900">
          Developer,
          <br />
          <em className="italic text-accent">designer</em> &amp;
          <br />
          traveler.
        </h1>
        <p className="text-base leading-[1.7] text-gray-500 max-w-[440px] mb-8">
          Full-stack software developer based in Chicago building modern web
          applications with clean architecture, RESTful APIs, and AI
          integrations.
        </p>
        <div className="flex gap-4 flex-wrap">
          <a
            href="#portfolio"
            className="inline-block px-6 py-[0.7rem] rounded-full bg-accent text-white text-[0.9rem] font-medium no-underline hover:opacity-90 transition-opacity"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-block px-6 py-[0.7rem] rounded-full bg-transparent text-gray-900 border border-gray-400 text-[0.9rem] font-medium no-underline hover:border-gray-600 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-accent-pale flex items-center justify-center font-serif text-xl text-accent shrink-0">
            FG
          </div>
          <div>
            <h3 className="text-base font-medium text-gray-900">
              Francisco Gonzalez
            </h3>
            <p className="text-[0.82rem] text-gray-500">
              Full-Stack Developer · Chicago, IL
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag.label}
              className={`text-[0.75rem] px-3 py-1 rounded-full border ${
                tag.active
                  ? "bg-accent-pale text-accent border-accent-ring"
                  : "bg-white text-gray-500 border-gray-300"
              }`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {stats.map((s) => (
            <div
              key={s.lbl}
              className="bg-white border border-gray-200 rounded-lg px-4 py-[0.85rem]"
            >
              <div className="text-[1.4rem] font-medium text-accent">
                {s.num}
              </div>
              <div className="text-[0.75rem] text-gray-500 mt-0.5">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
