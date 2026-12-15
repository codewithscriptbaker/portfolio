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
              We partner with teams that need AI and web products that actually
              ship — <em>not demos.</em>
            </p>
          </blockquote>
        </div>
        <div className="about-copy reveal">
          <p>
            CleanCraft is an AI and web development studio. We build AI apps,
            integrate LLMs and AI models into existing products, and develop
            custom web apps and websites with Next.js, React, Django and
            FastAPI.
          </p>
          <p>
            Our specialty is AI that works in production, including private,
            self-hosted and air-gapped deployments for teams whose data
            can&apos;t leave their network.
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
