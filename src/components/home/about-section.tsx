export default function AboutSection() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="grid-12 container">
        <div className="about-quote reveal">
          <p className="eyebrow">
            <span className="idx">05</span> About CleanCraft
          </p>
          <h2 id="about-title" className="visually-hidden">
            About CleanCraft
          </h2>
          <blockquote style={{ marginTop: "var(--sp-5)" }}>
            <p>
              We partner with teams that need secure, deployable AI —{" "}
              <em>not demos.</em>
            </p>
          </blockquote>
        </div>
        <div className="about-copy reveal">
          <p>
            CleanCraft is an AI engineering studio specializing in machine
            learning, NLP, and generative AI. We design and ship end-to-end
            pipelines with Django, FastAPI, Whisper, NLLB, and RAG for real
            production use.
          </p>
          <p>
            Our niche is air-gapped and self-hosted AI: translation,
            transcription, document intelligence, and structured reporting that
            run reliably without depending on public cloud APIs.
          </p>
        </div>
        <div className="langs reveal">
          <p className="eyebrow">Language workflows</p>
          <ul role="list">
            <li>English</li>
            <li>
              Urdu <span>اردو</span>
            </li>
            <li>
              Punjabi <span>پنجابی</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
