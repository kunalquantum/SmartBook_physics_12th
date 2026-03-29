export function TopBar({ query, onQueryChange, chapterCount, topicCount }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Interactive knowledge graph</p>
        <h2>Chapter {"->"} Topic {"->"} Subtopic {"->"} Simulator</h2>
      </div>

      <div className="topbar-tools">
        <label className="search-shell">
          <span className="search-label">Search concepts</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Try resonance, Gauss theorem, transistor..."
          />
        </label>

        <div className="stat-ribbon">
          <div>
            <span className="stat-value">{chapterCount}</span>
            <span className="stat-label">chapters</span>
          </div>
          <div>
            <span className="stat-value">{topicCount}</span>
            <span className="stat-label">topic groups</span>
          </div>
        </div>
      </div>
    </header>
  );
}
