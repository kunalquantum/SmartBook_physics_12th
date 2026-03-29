import { SimulatorCard } from "../ui/SimulatorCard";

export function TopicSection({ topic, chapterAccent, topicIndex }) {
  return (
    <article className="topic-section" style={{ "--chapter-accent": chapterAccent }}>
      <div className="topic-heading">
        <div>
          <p className="eyebrow">Topic {String(topicIndex + 1).padStart(2, "0")}</p>
          <h4>{topic.title}</h4>
        </div>
        <p className="topic-overview">{topic.overview}</p>
      </div>

      <div className="simulator-grid">
        {topic.subtopics.map((subtopic, subtopicIndex) => (
          <SimulatorCard
            key={subtopic}
            chapterAccent={chapterAccent}
            title={subtopic}
            index={subtopicIndex}
            topicTitle={topic.title}
          />
        ))}
      </div>
    </article>
  );
}
