const STEPS = [
  {
    no: "Discover",
    title: "Understand the goal and constraints",
    body: "Users, data, integrations, timeline, and where it must run — cloud, on-prem, or fully air-gapped.",
    out: "scope & architecture note",
  },
  {
    no: "Prototype",
    title: "Prove the idea early",
    body: "A clickable design or working slice, so features and AI model choices are validated before the full build.",
    out: "working prototype",
  },
  {
    no: "Build",
    title: "Ship the full product",
    body: "Frontend, APIs, AI features, authentication and testing, built in short milestones you can review.",
    out: "tested application",
  },
  {
    no: "Launch",
    title: "Deploy, monitor and support",
    body: "Deployment to your cloud or servers, monitoring, documentation, and ongoing support or handover.",
    out: "live system + docs",
  },
];

export default function ProcessSection() {
  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">
            <span className="idx">03</span> Process
          </p>
          <h2 id="process-title">
            From idea to <span className="serif">running product.</span>
          </h2>
          <p>
            Real products, not demos. Each stage ends with something you can
            inspect.
          </p>
        </header>

        <ol className="process-steps" role="list">
          {STEPS.map((s) => (
            <li className="step reveal" key={s.no}>
              <span className="step-no">{s.no}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <p className="out">
                Output: <b>{s.out}</b>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
