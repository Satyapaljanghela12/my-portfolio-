const stack = [
  ["Languages", "JavaScript", "TypeScript", "C", "C++", "SQL"],
  ["Frontend", "React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  ["Backend", "Node.js", "Express", "REST APIs", "WebSockets", "SSE"],
  ["Databases", "MongoDB", "MySQL", "Supabase"],
  ["Cloud & tools", "AWS", "Azure", "Docker", "Jenkins", "Git", "Linux", "CI/CD"],
];

export default function TechStack() {
  return (
    <section id="skills" className="tech">
      <h3>Tools I use</h3>
      <dl className="skills">
        {stack.map(([category, ...tools]) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd className="tags">{tools.map((tool) => <span key={tool}>{tool}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
