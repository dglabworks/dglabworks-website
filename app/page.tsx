const binaryLines = [
  '01000100 01000111 01001100 01000001 01000010',
  '00110001 00101110 00110001 00101110 00110000',
  '01100101 01100100 01100111 01100101 00101111',
  '01110110 01101001 01110100 01100001 01101100',
];

const chartBars = [34, 42, 39, 58, 46, 67, 53, 72, 61, 49, 76, 68, 82, 64, 71, 55, 62, 48, 57, 44, 51, 37, 46, 32];

const features = [
  { id: '01', title: 'Live performance', copy: 'Overall and per-core CPU, memory, storage, network throughput, load averages, and uptime.' },
  { id: '02', title: 'Process analysis', copy: 'See which on-camera processes are consuming CPU and resident memory as conditions change.' },
  { id: '03', title: 'Seven-day history', copy: 'Filter, sort, and export persistent process samples without sending telemetry off the camera.' },
  { id: '04', title: 'Honest accelerators', copy: 'Reports available thermal and workload signals—and clearly identifies counters AXIS OS does not expose.' },
];

const principles = [
  ['ON-DEVICE', 'The software and its history stay on the camera. No cloud account. No telemetry collector.'],
  ['OPEN SOURCE', 'Readable C, a reproducible container build, MIT licensing, and public release history.'],
  ['OPERATOR-FIRST', 'Useful signals, clear limitations, and an interface designed for diagnosis rather than decoration.'],
];

function ProcessorVisual() {
  return (
    <div className="processor-stage" aria-label="Abstract edge processor visualization">
      <div className="binary-field" aria-hidden="true">{binaryLines.map((line) => <span key={line}>{line}</span>)}</div>
      <div className="trace trace-a" aria-hidden="true" /><div className="trace trace-b" aria-hidden="true" />
      <div className="chip-shell">
        <div className="chip-core"><span className="chip-kicker">EDGE NODE</span><strong>EV</strong><span className="chip-meta">AARCH64 // ACAP</span></div>
        <i className="pin p1" /><i className="pin p2" /><i className="pin p3" /><i className="pin p4" />
      </div>
      <div className="readout readout-top"><span>CPU</span><strong>31.8%</strong></div>
      <div className="readout readout-bottom"><span>THERMAL</span><strong>64.0°C</strong></div>
      <p className="stage-caption">LIVE DEVICE INTELLIGENCE / ON-CAMERA</p>
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="dashboard-window" aria-label="Edge Vitals dashboard preview">
      <div className="window-bar"><span className="window-mark">EV</span><b>EDGE VITALS</b><span className="online"><i /> CONNECTED</span></div>
      <div className="metric-strip">
        <div className="metric active"><span>CPU</span><strong>31.8%</strong><small>PROCESSOR</small></div>
        <div className="metric"><span>RAM</span><strong>35.6%</strong><small>MEMORY</small></div>
        <div className="metric"><span>NET</span><strong>2.9 MB/s</strong><small>NETWORK</small></div>
        <div className="metric"><span>°C</span><strong>64.0°</strong><small>THERMALS</small></div>
      </div>
      <div className="performance-panel">
        <div className="panel-heading"><div><small>LIVE PERFORMANCE</small><h3>CPU</h3></div><strong>31.8%</strong></div>
        <div className="chart-grid"><div className="bars">{chartBars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div></div>
        <div className="chart-footer"><span>60 SECONDS</span><span>6 LOGICAL PROCESSORS</span></div>
      </div>
      <div className="process-row"><span>TOP PROCESS</span><b>ipadexe</b><span>4.4% CPU</span><span>7.1 MiB</span></div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="DGLabWorks home"><span className="wordmark-mark">DG</span><span>DGLABWORKS</span></a>
        <nav aria-label="Primary navigation">
          <a href="#projects">Projects</a><a href="#principles">Principles</a>
          <a href="https://github.com/dglabworks" target="_blank" rel="noreferrer">GitHub</a>
          <a href="mailto:support@dglabworks.com">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> INDEPENDENT EDGE SOFTWARE LAB</p>
          <h1>Tools for cameras<br />that do <em>more.</em></h1>
          <p className="lede">Open-source ACAP software for understanding, extending, and experimenting with Axis network cameras—built close to the hardware.</p>
          <div className="hero-actions">
            <a className="button primary" href="#edge-vitals">Explore Edge Vitals <span>↘</span></a>
            <a className="button ghost" href="https://github.com/dglabworks/Edge-Vitals" target="_blank" rel="noreferrer">View source <span>↗</span></a>
          </div>
          <div className="signal-row" aria-label="Areas of focus"><span>01 / EDGE COMPUTE</span><span>02 / SYSTEM TELEMETRY</span><span>03 / OPEN SOURCE</span></div>
        </div>
        <ProcessorVisual />
      </section>

      <div className="system-ribbon" aria-label="DGLabWorks status">
        <span><i /> LAB STATUS <b>ACTIVE</b></span><span>PLATFORM <b>AXIS ACAP</b></span><span>RUNTIME <b>ON-CAMERA</b></span><span>PROJECTS <b>01 RELEASED</b></span>
      </div>

      <section className="product-section" id="projects">
        <div className="section-intro" id="edge-vitals">
          <p className="section-index">PROJECT / 001</p>
          <div>
            <p className="product-label"><span>EV</span> OPEN SOURCE · MIT</p>
            <h2>See what your camera<br />is doing <em>under load.</em></h2>
            <p>Edge Vitals brings Task Manager-style system visibility directly to an Axis camera: live metrics, process analysis, persistent history, and CSV export from one admin-only interface.</p>
            <div className="compatibility"><span>AARCH64</span><span>AXIS OS 12.11+</span><span>ACAP</span><span>v1.1.0 SOURCE</span></div>
            <div className="release-actions">
              <a className="button primary" href="https://github.com/dglabworks/Edge-Vitals" target="_blank" rel="noreferrer">Browse repository <span>↗</span></a>
              <span className="release-note"><i /> SIGNED BINARY COMING SOON</span>
            </div>
          </div>
        </div>
        <DashboardPreview />
        <div className="feature-grid">{features.map((feature) => <article key={feature.id}><span>{feature.id}</span><h3>{feature.title}</h3><p>{feature.copy}</p></article>)}</div>
      </section>

      <section className="principles-section" id="principles">
        <div className="section-title"><p>BUILD PHILOSOPHY</p><h2>Small software.<br /><em>Clear signals.</em></h2></div>
        <div className="principle-list">{principles.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
      </section>

      <section className="source-callout">
        <div className="source-code" aria-hidden="true"><span>git clone</span> https://github.com/dglabworks/Edge-Vitals.git<br /><span>license</span> MIT<br /><span>telemetry</span> local_only = true</div>
        <div><p className="eyebrow"><span /> BUILT IN THE OPEN</p><h2>Read it. Build it.<br />Make it better.</h2><p>Source, build instructions, security policy, and third-party notices are public. The camera stays yours—and so does its data.</p><a className="text-link" href="https://github.com/dglabworks/Edge-Vitals" target="_blank" rel="noreferrer">OPEN THE REPOSITORY <span>↗</span></a></div>
      </section>

      <footer>
        <div className="footer-brand"><span className="wordmark-mark">DG</span><div><strong>DGLABWORKS</strong><p>Independent edge software.</p></div></div>
        <div className="footer-links"><a href="https://github.com/dglabworks" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:support@dglabworks.com">support@dglabworks.com</a></div>
        <p className="disclaimer">Independent project. Not affiliated with, endorsed by, or supported by Axis Communications.</p>
        <p className="copyright">© 2026 DGLABWORKS <span>46.0°N / EDGE NODE ONLINE</span></p>
      </footer>
    </main>
  );
}
