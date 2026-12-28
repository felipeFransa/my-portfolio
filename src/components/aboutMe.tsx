const SKILL_GROUPS = [
  { area: 'Aplicativos', skills: 'Flutter, Dart' },
  { area: 'Inteligência artificial', skills: 'Agentes de IA, integração com Claude, GPT e Gemini' },
  { area: 'Web', skills: 'TypeScript, React, Next.js, Tailwind CSS, JavaScript, HTML' },
  { area: 'Backend', skills: 'Firebase, Node.js' },
  { area: 'Sistemas', skills: 'Linux, macOS, Windows' },
];

export const About = () => {
  return (
    <section id="skills" className="overflow-x-clip bg-surface py-[68px] lg:py-[112px]">
      <div className="container-page">
        <h2 className="display widen mb-10 text-[clamp(32px,4vw,48px)] lg:mb-14">Competências</h2>
      </div>
      <dl>
        {SKILL_GROUPS.map((group) => (
          <div key={group.area} className="skill-row">
            <div className="container-page row-in grid gap-1 py-6 lg:grid-cols-[260px_1fr] lg:items-baseline lg:gap-8 lg:py-7">
              <dt>{group.area}</dt>
              <dd className="text-[clamp(23px,2.7vw,38px)] font-bold leading-[1.15] tracking-[-0.02em]">
                {group.skills}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
};
