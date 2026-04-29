const skillGroups = [
  {
    label: "Frontend",
    skills: [
      { name: "Next.js / React", pct: 88 },
      { name: "Vue.js", pct: 82 },
      { name: "HTML / CSS", pct: 92 },
    ],
  },
  {
    label: "Backend & APIs",
    skills: [
      { name: "Ruby on Rails", pct: 85 },
      { name: "RESTful APIs", pct: 90 },
      { name: "Python", pct: 72 },
    ],
  },
  {
    label: "AI & Emerging",
    skills: [
      { name: "AI APIs / LLMs", pct: 78 },
      { name: "SQL / PostgreSQL", pct: 80 },
    ],
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="px-10 py-20">
      <span className="block text-[0.75rem] uppercase tracking-[0.08em] text-gray-500 mb-2">
        About me
      </span>
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 items-start">
        <div>
          <h2 className="font-serif text-[2.2rem] leading-[1.15] mb-12 text-gray-900">
            Building things people
            <br />
            actually use.
          </h2>
          <div className="text-base leading-[1.75] text-gray-500 space-y-4">
            <p>
              I&apos;m a software developer who loves clean, simple, and unique
              design. My journey into tech started through my work with
              enterprise clients like Google and Oculus, where I managed retail
              accounts and field operations across northern Illinois and
              Wisconsin.
            </p>
            <p>
              That exposure to the software world sparked a passion for
              programming. I went on to attend Actualize, one of Chicago&apos;s
              top coding bootcamps, where I sharpened my skills in full-stack
              development — from RESTful APIs and backend architecture to modern
              JavaScript frameworks.
            </p>
            <p>
              Today I build production-grade applications and am particularly
              excited about integrating AI capabilities into web products. I
              thrive in team environments, love collaborative problem solving,
              and am always looking for the next challenge.
            </p>
          </div>
        </div>

        <div>
          {skillGroups.map((group) => (
            <div key={group.label} className="mb-8">
              <div className="text-[0.78rem] uppercase tracking-[0.06em] text-gray-500 mb-3">
                {group.label}
              </div>
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-3 mb-2.5"
                >
                  <span className="text-[0.85rem] w-[110px] shrink-0 text-gray-900">
                    {skill.name}
                  </span>
                  <div className="flex-1 h-[3px] bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${skill.pct}%` }}
                    />
                  </div>
                  <span className="text-[0.75rem] w-8 text-right text-gray-500">
                    {skill.pct}%
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
