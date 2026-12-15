const CAPS = [
  {
    id: "cap-ai",
    title: "AI / ML / NLP",
    wide: true,
    badge: "Core",
    items: [
      "LLMs & Generative AI",
      "RAG & Agentic Workflows",
      "PyTorch",
      "Hugging Face / Transformers",
      "Whisper / Faster-Whisper",
      "NLLB Translation",
      "OCR / Document AI",
      "Ollama",
      "Faiss / ChromaDB",
    ],
  },
  {
    id: "cap-be",
    title: "Backend",
    badge: "Core",
    items: ["Django", "FastAPI", "Flask", "Celery", "RabbitMQ"],
  },
  {
    id: "cap-lang",
    title: "Languages",
    badge: "Core",
    items: ["Python", "JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    id: "cap-fe",
    title: "Frontend",
    badge: "Core",
    items: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap 5"],
  },
  {
    id: "cap-db",
    title: "Databases",
    badge: "Supporting",
    items: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
  },
  {
    id: "cap-ops",
    title: "DevOps & Tools",
    badge: "Supporting",
    items: ["Docker", "Kubernetes", "Nginx", "Git", "Postman"],
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="section" id="capabilities" aria-labelledby="cap-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="idx">04</span> Capabilities
          </p>
          <h2 id="cap-title">
            The stack behind <span className="serif">the systems.</span>
          </h2>
          <p>
            The AI, web and backend stack we use to build AI apps, web apps and
            websites — supporting infrastructure available on request.
          </p>
        </header>

        <div className="cap-grid reveal">
          {CAPS.map((c) => (
            <section
              key={c.id}
              className={`cap${c.wide ? " cap-wide" : ""}`}
              aria-labelledby={c.id}
            >
              <div className="cap-head">
                <h3 id={c.id}>{c.title}</h3>
                <span className={c.badge === "Core" ? "core" : undefined}>
                  {c.badge}
                </span>
              </div>
              <ul role="list">
                {c.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
