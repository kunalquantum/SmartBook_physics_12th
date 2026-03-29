export function Sidebar({ chapters, selectedChapterId, onSelectChapter }) {
  return (
    <aside className="sidebar">
      <div className="brand-block">
        <p className="eyebrow">Maharashtra Board 2025-26</p>
        <h1>Physics Smartbook XII</h1>
        <p className="brand-copy">
          A simulator-first learning shell designed around concepts, not static pages.
        </p>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-label-row">
          <span className="sidebar-label">Chapters</span>
          <span className="sidebar-chip">{chapters.length}</span>
        </div>

        <nav className="chapter-list" aria-label="Physics chapters">
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              className={`chapter-button ${selectedChapterId === chapter.id ? "is-active" : ""}`}
              onClick={() => onSelectChapter(chapter.id)}
              style={{ "--chapter-accent": chapter.accent }}
            >
              <span className="chapter-unit">{chapter.unit}</span>
              <span className="chapter-meta">
                <span className="chapter-title">{chapter.title}</span>
                <span className="chapter-topics">{chapter.topics.length} topic clusters</span>
              </span>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
