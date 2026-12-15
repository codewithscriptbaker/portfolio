export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="grid-12 container">
        <div className="hero-copy">
          <p className="availability">
            <span className="status-dot" aria-hidden="true" />
            <span>
              <strong>Accepting new projects</strong> · AI &amp; web development
              studio
            </span>
          </p>
          <h1 id="hero-title">
            AI apps and web apps, built for the{" "}
            <span className="serif">real world.</span>
          </h1>
          <p className="hero-lead">
            We build AI apps, integrate AI models into your product, and develop
            fast, modern web apps and websites, from MVP to production,
            including <strong>private and air-gapped deployments</strong>.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#contact">
              Start a project{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="btn" href="#work">
              View our work
            </a>
          </div>
          <p className="hero-meta" aria-label="Core stack">
            <span>LLMs</span>
            <span>RAG</span>
            <span>Python</span>
            <span>FastAPI / Django</span>
            <span>Next.js</span>
            <span>React</span>
          </p>
        </div>

        <figure className="hero-visual pipeline">
          <div className="pipeline-head" aria-hidden="true">
            <span>pipeline.offline</span>
            <span className="live">
              <span className="status-dot" />
              runs on-prem
            </span>
          </div>

          <div
            className="pl-canvas"
            tabIndex={0}
            role="group"
            aria-label="Pipeline diagram (scrollable)"
          >
            <svg
              viewBox="0 0 560 372"
              role="img"
              aria-labelledby="pl-title pl-desc"
            >
              <title id="pl-title">
                How a CleanCraft system processes data offline
              </title>
              <desc id="pl-desc">
                Audio, documents and spreadsheets enter an air-gapped perimeter.
                Whisper transcribes audio, OCR and NLLB read and translate
                documents, and a SQL engine queries spreadsheets. Hybrid
                retrieval and a local LLM produce briefings, cited answers, and
                SQL-backed answers.
              </desc>

              <text className="pl-col" x="12" y="28">
                <tspan className="n">01</tspan> INPUT
              </text>
              <text className="pl-col" x="156" y="28">
                <tspan className="n">02</tspan> PROCESS
              </text>
              <text className="pl-col" x="300" y="28">
                <tspan className="n">03</tspan> REASON
              </text>
              <text className="pl-col" x="444" y="28">
                <tspan className="n">04</tspan> DELIVER
              </text>

              <rect
                className="pl-perimeter"
                x="2"
                y="44"
                width="556"
                height="300"
                rx="8"
              />

              <path className="pl-wire" d="M352 144 V184" />
              <path className="pl-flow" d="M352 144 V184" />

              <g className="lane-a">
                <path
                  className="pl-wire"
                  d="M116 94 H156 M260 94 C280 94 280 202 300 202 M404 202 C424 202 424 94 444 94"
                />
                <path
                  className="pl-flow"
                  d="M116 94 H156 M260 94 C280 94 280 202 300 202 M404 202 C424 202 424 94 444 94"
                />
                <g className="pl-node">
                  <rect x="12" y="70" width="104" height="48" rx="6" />
                  <text className="t" x="24" y="90">
                    Audio
                  </text>
                  <text className="s" x="24" y="106">
                    WAV · MP4
                  </text>
                </g>
                <g className="pl-node">
                  <rect x="156" y="70" width="104" height="48" rx="6" />
                  <text className="t" x="168" y="90">
                    Whisper ASR
                  </text>
                  <text className="s" x="168" y="106">
                    faster-whisper
                  </text>
                </g>
                <g className="pl-node">
                  <rect x="444" y="70" width="104" height="48" rx="6" />
                  <text className="t" x="456" y="90">
                    Briefings
                  </text>
                  <text className="s" x="456" y="106">
                    summary · export
                  </text>
                </g>
              </g>

              <g className="lane-b">
                <path
                  className="pl-wire"
                  d="M116 174 H156 M260 174 C280 174 280 120 300 120 M404 120 C424 120 424 174 444 174"
                />
                <path
                  className="pl-flow"
                  d="M116 174 H156 M260 174 C280 174 280 120 300 120 M404 120 C424 120 424 174 444 174"
                />
                <g className="pl-node">
                  <rect x="12" y="150" width="104" height="48" rx="6" />
                  <text className="t" x="24" y="170">
                    Documents
                  </text>
                  <text className="s" x="24" y="186">
                    DOCX · PDF
                  </text>
                </g>
                <g className="pl-node">
                  <rect x="156" y="150" width="104" height="48" rx="6" />
                  <text className="t" x="168" y="170">
                    OCR + NLLB
                  </text>
                  <text className="s" x="168" y="186">
                    read · translate
                  </text>
                </g>
                <g className="pl-node">
                  <rect x="444" y="150" width="104" height="48" rx="6" />
                  <text className="t" x="456" y="170">
                    Cited answers
                  </text>
                  <text className="s" x="456" y="186">
                    source excerpts
                  </text>
                </g>
              </g>

              <g className="lane-c">
                <path
                  className="pl-wire"
                  d="M116 254 H156 M260 254 C280 254 280 214 300 214 M404 214 C424 214 424 254 444 254"
                />
                <path
                  className="pl-flow"
                  d="M116 254 H156 M260 254 C280 254 280 214 300 214 M404 214 C424 214 424 254 444 254"
                />
                <g className="pl-node">
                  <rect x="12" y="230" width="104" height="48" rx="6" />
                  <text className="t" x="24" y="250">
                    Spreadsheets
                  </text>
                  <text className="s" x="24" y="266">
                    CSV · XLSX
                  </text>
                </g>
                <g className="pl-node">
                  <rect x="156" y="230" width="104" height="48" rx="6" />
                  <text className="t" x="168" y="250">
                    SQL engine
                  </text>
                  <text className="s" x="168" y="266">
                    text → query
                  </text>
                </g>
                <g className="pl-node">
                  <rect x="444" y="230" width="104" height="48" rx="6" />
                  <text className="t" x="456" y="250">
                    Answers
                  </text>
                  <text className="s" x="456" y="266">
                    SQL as evidence
                  </text>
                </g>
              </g>

              <g className="pl-node core">
                <rect x="300" y="96" width="104" height="48" rx="6" />
                <text className="t" x="312" y="116">
                  Hybrid search
                </text>
                <text className="s" x="312" y="132">
                  vector + keyword
                </text>
              </g>
              <g className="pl-node core">
                <rect x="300" y="184" width="104" height="48" rx="6" />
                <text className="t" x="312" y="204">
                  Local LLM
                </text>
                <text className="s" x="312" y="220">
                  Ollama
                </text>
              </g>

              <g className="pl-bus">
                <rect x="12" y="298" width="536" height="30" rx="5" />
                <text x="24" y="317">
                  JOB QUEUE · CELERY / RABBITMQ — LIVE PROGRESS · CANCEL ·
                  HISTORY
                </text>
              </g>

              <text className="pl-col" x="12" y="366">
                — AIR-GAPPED PERIMETER · NO PUBLIC CLOUD API CALLS
              </text>
            </svg>
          </div>
          <figcaption>
            Hover a lane to trace it. A simplified view of the pipelines behind
            Transapp, Helix and SheetMind.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
