const simulatorModes = ["Concept Lens", "Interactive Graph", "Lab Scenario"];

export function SimulatorCard({ chapterAccent, title, index, topicTitle }) {
  const mode = simulatorModes[index % simulatorModes.length];
  const intensity = 30 + index * 12;

  return (
    <article className="sim-card" style={{ "--chapter-accent": chapterAccent }}>
      <div className="sim-card-head">
        <div>
          <p className="eyebrow">{mode}</p>
          <h5>{title}</h5>
        </div>
        <span className="sim-badge">Ready for build</span>
      </div>

      <div className="sim-visual" aria-hidden="true">
        <div className="sim-visual-core" />
        <div className="sim-wave sim-wave-a" style={{ "--wave-size": `${80 + intensity}px` }} />
        <div className="sim-wave sim-wave-b" style={{ "--wave-size": `${48 + intensity}px` }} />
        <div className="sim-gridlines" />
      </div>

      <p className="sim-copy">
        Designed as a high-motion learning module under <strong>{topicTitle}</strong> with room for
        controls, synchronized graphs, and explanatory overlays.
      </p>

      <button type="button" className="sim-action">
        Open simulator blueprint
      </button>
    </article>
  );
}
