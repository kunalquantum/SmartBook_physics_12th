import { useState } from "react";
import { physics12Chapters } from "./data/physics12";
import { Sidebar } from "./components/layout/Sidebar";
import { TopBar } from "./components/layout/TopBar";
import { ChapterPage } from "./components/book/ChapterPage";

function App() {
  const [selectedChapterId, setSelectedChapterId] = useState(physics12Chapters[0].id);
  const [query, setQuery] = useState("");

  const selectedChapter =
    physics12Chapters.find((chapter) => chapter.id === selectedChapterId) ?? physics12Chapters[0];

  const filteredChapters = physics12Chapters.filter((chapter) => {
    const haystack = `${chapter.title} ${chapter.tone} ${chapter.topics
      .map((topic) => `${topic.title} ${topic.overview} ${topic.subtopics.join(" ")}`)
      .join(" ")}`.toLowerCase();

    return haystack.includes(query.toLowerCase());
  });

  return (
    <div className="app-shell">
      <div className="ambient-grid" />
      <div className="ambient-orbit ambient-orbit-a" />
      <div className="ambient-orbit ambient-orbit-b" />

      <Sidebar
        chapters={filteredChapters}
        selectedChapterId={selectedChapterId}
        onSelectChapter={setSelectedChapterId}
      />

      <main className="main-panel">
        <TopBar
          query={query}
          onQueryChange={setQuery}
          chapterCount={physics12Chapters.length}
          topicCount={physics12Chapters.reduce((count, chapter) => count + chapter.topics.length, 0)}
        />
        <ChapterPage chapter={selectedChapter} />
      </main>
    </div>
  );
}

export default App;
