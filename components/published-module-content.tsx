import type { PublishedModule } from "../lib/published-curriculum.server";

export function PublishedModuleContent({ module }: { module: PublishedModule | null }) {
  if (!module?.lessons.length) return null;
  return <section className="published-module-content" aria-label="Published course lessons">
    <span className="section-label">ADDITIONAL COURSE LESSONS</span>
    <h2>Lessons from your academy team</h2>
    <p>These lessons and resources are managed in the academy dashboard.</p>
    <div className="published-module-lessons">{module.lessons.map((lesson) => <article className="published-module-lesson" key={lesson.id}>
      <span className="module-week">LESSON {String(lesson.position).padStart(2, "0")}</span>
      <h3>{lesson.title}</h3>
      {lesson.learning_objectives.length > 0 && <><h4>By the end of this lesson, you can:</h4><ul>{lesson.learning_objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul></>}
      {lesson.notes.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={`${lesson.id}-${index}`}>{paragraph}</p>)}
      {lesson.video_asset_id && (lesson.video_asset_id.match(/\.(mp4|webm|mov)(\?|$)/i) ? <video className="published-module-video" controls preload="metadata" src={lesson.video_asset_id}>Your browser does not support video playback.</video> : <p><a className="underlined-link" href={lesson.video_asset_id} target="_blank" rel="noreferrer">Open lesson video or resource ↗</a></p>)}
    </article>)}</div>
  </section>;
}
