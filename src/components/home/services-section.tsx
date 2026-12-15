const SERVICES = [
  {
    no: "01",
    title: "Offline & air-gapped AI",
    body: "Self-hosted translation, transcription, and intelligence pipelines that run without public cloud APIs.",
    deliver: [
      "Air-gapped deployments",
      "Local model serving",
      "Secure media processing",
    ],
  },
  {
    no: "02",
    title: "Document intelligence & RAG",
    body: "Private RAG systems with hybrid retrieval, OCR ingestion, citations, and auditable answers.",
    deliver: [
      "Cited document Q&A",
      "OCR + hybrid search",
      "Self-hosted LLM stacks",
    ],
  },
  {
    no: "03",
    title: "Speech & multilingual NLP",
    body: "Production speech-to-text, translation, and structured reporting across English, Urdu, and more.",
    deliver: [
      "Whisper / NLLB pipelines",
      "Speaker-aware analysis",
      "Briefing & export workflows",
    ],
  },
  {
    no: "04",
    title: "Custom ML product engineering",
    body: "End-to-end AI products — from model fine-tuning to FastAPI/Django backends and Next.js interfaces.",
    deliver: [
      "LLM fine-tuning",
      "Scalable Python APIs",
      "Production monitoring",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="idx">01</span> Services
          </p>
          <h2 id="services-title">
            What we design, build and <span className="serif">ship.</span>
          </h2>
          <p>
            For teams that need reliable AI in production — and often, AI that
            never leaves their network.
          </p>
        </header>

        <ol className="services-list" role="list">
          {SERVICES.map((s) => (
            <li className="service reveal" key={s.no}>
              <span className="service-no">{s.no}</span>
              <div className="service-title">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
              <div className="service-deliver">
                <h4>Typical deliverables</h4>
                <ul role="list">
                  {s.deliver.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
