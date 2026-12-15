const STEPS = [
  {
    no: "Scope",
    title: "Map the data and the environment",
    body: "Languages, document types, volumes, and where the system must run — cloud, on-prem, or fully air-gapped.",
    out: "architecture note",
  },
  {
    no: "Prototype",
    title: "Prove it on representative data",
    body: "A working slice so retrieval quality and model choices are measured before the full build.",
    out: "evaluated prototype",
  },
  {
    no: "Build",
    title: "Ship the product around the model",
    body: "Python APIs, job queues with live progress and cancel, and an interface operators can actually use.",
    out: "tested application",
  },
  {
    no: "Deploy",
    title: "Run it where your data lives",
    body: "Containerised deployment with local model serving, documentation, and handover to your team.",
    out: "running system + docs",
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
            From constraint to <span className="serif">running system.</span>
          </h2>
          <p>
            Deployable AI, not demos. Each stage ends with something you can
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
