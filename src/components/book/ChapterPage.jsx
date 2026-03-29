import { TopicSection } from "./TopicSection";

export function ChapterPage({ chapter }) {
  return (
    <section className="chapter-page">
      <div className="chapter-hero" style={{ "--chapter-accent": chapter.accent }}>
        <div className="chapter-hero-copy">
          <p className="eyebrow">Unit {chapter.unit}</p>
          <h3>{chapter.title}</h3>
          <p>{chapter.tone}</p>
        </div>

        <div className="hero-instrument">
          <div className="dial">
            <span className="dial-core" />
          </div>
          <div className="signal-bars">
            {chapter.topics.map((topic) => (
              <span
                key={topic.title}
                style={{ height: `${42 + topic.subtopics.length * 18}px`, background: chapter.accent }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="chapter-summary-grid">
        <article className="summary-card">
          <span className="summary-value">{chapter.topics.length}</span>
          <span className="summary-label">topic clusters</span>
        </article>
        <article className="summary-card">
          <span className="summary-value">
            {chapter.topics.reduce((count, topic) => count + topic.subtopics.length, 0)}
          </span>
          <span className="summary-label">subtopics mapped</span>
        </article>
        <article className="summary-card">
          <span className="summary-value">Live-ready</span>
          <span className="summary-label">simulator slots scaffolded</span>
        </article>
      </div>

      <div className="topic-stack">
        {chapter.topics.map((topic, index) => (
          <TopicSection
            key={topic.title}
            chapterAccent={chapter.accent}
            topic={topic}
            topicIndex={index}
          />
        ))}
      </div>
    </section>
  );
}
