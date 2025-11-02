import "./projects.css";

export default function Projects() {
  const data = [
    { name: "MY JOURNEY", desc: "I am interested in the world of IT because I want to learn how to create a website for my personal business.", link: "#" },
    { name: "MY SKILLS", desc: "I have expertise in the world of writing and have published a work, I also have expertise in UI/UX design", link: "#" },
    { name: "MY HOBBI", desc: "My hobbies are drawing, writing, listening to music, and learning web design.", link: "#" },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="bubbles">
        <div></div><div></div><div></div><div></div><div></div>
      </div>

      <h2 className="projects-title">🌊 𝒜𝒷ℴ𝓊𝓉 𝓂ℯ 🐚</h2>
      <div className="projects-grid">
        {data.map((p, i) => (
          <div key={i} className="project-card">
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
