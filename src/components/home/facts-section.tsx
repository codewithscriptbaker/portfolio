export default function FactsSection() {
  return (
    <section className="facts" aria-label="CleanCraft in numbers">
      <div className="container">
        <dl>
          <div className="fact">
            <dt>AI products delivered</dt>
            <dd>3+</dd>
          </div>
          <div className="fact">
            <dt>Years shipping AI systems</dt>
            <dd>4+</dd>
          </div>
          <div className="fact">
            <dt>RAG retrieval accuracy</dt>
            <dd>95%+</dd>
          </div>
          <div className="fact">
            <dt>LLM metric gains</dt>
            <dd>25–40%</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
