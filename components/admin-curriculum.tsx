"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Lesson = { id: string; module_id: string; position: number; title: string; learning_objectives: string[]; notes: string; video_asset_id: string | null; published_at: string | null };
type Module = { id: string; position: number; title: string; summary: string; start_week: number; end_week: number; published_at: string | null; lessons: Lesson[] };
type Programme = { title: string; description: string; duration_weeks: number };

export function AdminCurriculum() {
  const [programme, setProgramme] = useState<Programme | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  async function refresh() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/curriculum", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The curriculum could not be loaded.");
      setProgramme(payload.programme as Programme);
      setModules(payload.modules as Module[]);
      setMessage("");
    } catch (error) { setMessage(error instanceof Error ? error.message : "The curriculum could not be loaded."); }
    finally { setLoading(false); }
  }

  useEffect(() => { void refresh(); }, []);

  return <section className="admin-curriculum" aria-label="Manage course curriculum">
    <p className="tutor-admin-link"><Link href="/admin">← Back to admin dashboard</Link></p>
    {programme && <div className="admin-curriculum-overview"><span className="section-label">{programme.duration_weeks}-WEEK PROGRAMME</span><h2>{programme.title}</h2><p>{programme.description}</p><p>Edit the module summaries and lesson content below. Publish a module or lesson when it is ready to appear in the learner classroom.</p></div>}
    {message && <p className="module-one-save-state" role="status">{message}</p>}
    {loading ? <p>Loading programme modules…</p> : modules.length === 0 ? <div className="status-panel"><h2>Modules are not set up yet</h2><p>Apply the course structure migration in Supabase, then refresh this page.</p></div> : <div className="admin-curriculum-list">{modules.map((module) => <ModuleEditor key={module.id} module={module} onSaved={refresh} />)}</div>}
    {!loading && <button className="button button-quiet" type="button" onClick={() => void refresh()}>Refresh curriculum</button>}
  </section>;
}

function ModuleEditor({ module, onSaved }: { module: Module; onSaved: () => Promise<void> }) {
  const [title, setTitle] = useState(module.title);
  const [summary, setSummary] = useState(module.summary);
  const [startWeek, setStartWeek] = useState(module.start_week);
  const [endWeek, setEndWeek] = useState(module.end_week);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function send(body: Record<string, unknown>) {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/curriculum", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The change could not be saved.");
      setMessage("Saved.");
      await onSaved();
    } catch (error) { setMessage(error instanceof Error ? error.message : "The change could not be saved."); }
    finally { setBusy(false); }
  }

  return <article className="admin-curriculum-module">
    <div className="admin-curriculum-module-heading"><div><span className="section-label">MODULE {String(module.position).padStart(2, "0")}</span><h2>{module.title}</h2></div><span className={`admin-curriculum-status ${module.published_at ? "is-live" : ""}`}>{module.published_at ? "Published" : "Draft"}</span></div>
    <div className="admin-curriculum-module-form">
      <label>Module title<input value={title} maxLength={120} onChange={(event) => setTitle(event.target.value)} /></label>
      <label>Summary<textarea value={summary} maxLength={1200} rows={3} onChange={(event) => setSummary(event.target.value)} /></label>
      <label>Start week<input type="number" min="1" max="8" value={startWeek} onChange={(event) => setStartWeek(Number(event.target.value))} /></label>
      <label>End week<input type="number" min="1" max="8" value={endWeek} onChange={(event) => setEndWeek(Number(event.target.value))} /></label>
      <div className="admin-curriculum-module-actions"><button type="button" className="button button-gold" disabled={busy} onClick={() => void send({ action: "save_module", id: module.id, position: module.position, title, summary, startWeek, endWeek })}>{busy ? "Saving…" : "Save module"}</button><button type="button" className="button button-quiet" disabled={busy} onClick={() => void send({ action: "publish_module", id: module.id, publish: !module.published_at })}>{module.published_at ? "Unpublish module" : "Publish module"}</button></div>
    </div>
    {message && <p className="module-one-save-state" role="status">{message}</p>}
    <div className="admin-curriculum-lessons"><h3>Lessons <span>{module.lessons.length}</span></h3>
      {module.lessons.length === 0 ? <p>No lessons have been added to this module yet.</p> : module.lessons.map((lesson) => <LessonEditor key={lesson.id} lesson={lesson} onSaved={onSaved} />)}
      <LessonEditor moduleId={module.id} nextPosition={module.lessons.length + 1} onSaved={onSaved} />
    </div>
  </article>;
}

function LessonEditor({ lesson, moduleId, nextPosition, onSaved }: { lesson?: Lesson; moduleId?: string; nextPosition?: number; onSaved: () => Promise<void> }) {
  const [expanded, setExpanded] = useState(!lesson);
  const [title, setTitle] = useState(lesson?.title ?? "");
  const [objectives, setObjectives] = useState((lesson?.learning_objectives ?? []).join("\n"));
  const [notes, setNotes] = useState(lesson?.notes ?? "");
  const [videoUrl, setVideoUrl] = useState(lesson?.video_asset_id ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function upload() {
    if (!file) return;
    setBusy(true); setMessage("");
    try {
      const form = new FormData(); form.set("file", file);
      const response = await fetch("/api/admin/curriculum/upload", { method: "POST", body: form });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The file could not be uploaded.");
      setVideoUrl(payload.url as string); setMessage("Upload complete. Save the lesson to attach this file.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "The file could not be uploaded."); }
    finally { setBusy(false); }
  }

  async function save() {
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/curriculum", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "save_lesson", id: lesson?.id, moduleId: lesson?.module_id ?? moduleId, position: lesson?.position ?? nextPosition, title, objectives: objectives.split("\n"), notes, videoUrl }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "The lesson could not be saved.");
      setMessage("Lesson saved."); setExpanded(false); await onSaved();
    } catch (error) { setMessage(error instanceof Error ? error.message : "The lesson could not be saved."); }
    finally { setBusy(false); }
  }

  async function togglePublished() {
    if (!lesson) return;
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/admin/curriculum", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "publish_lesson", id: lesson.id, publish: !lesson.published_at }) });
      const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "The lesson status could not be changed.");
      await onSaved();
    } catch (error) { setMessage(error instanceof Error ? error.message : "The lesson status could not be changed."); }
    finally { setBusy(false); }
  }

  return <div className="admin-curriculum-lesson">
    {lesson && !expanded ? <div className="admin-curriculum-lesson-summary"><div><strong>{lesson.position}. {lesson.title}</strong><span>{lesson.published_at ? "Published" : "Draft"}{lesson.video_asset_id ? " · Media attached" : ""}</span></div><div className="admin-curriculum-module-actions"><button className="button button-quiet" type="button" onClick={() => setExpanded(true)}>Edit lesson</button><button className="button button-quiet" type="button" disabled={busy} onClick={() => void togglePublished()}>{lesson.published_at ? "Unpublish" : "Publish"}</button></div></div> : <>
      {!lesson && <h4>Add lesson {nextPosition}</h4>}
      <div className="admin-curriculum-lesson-form">
        <label>Lesson title<input value={title} maxLength={160} onChange={(event) => setTitle(event.target.value)} /></label>
        <label>Learning objectives, one per line<textarea value={objectives} rows={3} onChange={(event) => setObjectives(event.target.value)} /></label>
        <label>Lesson explanation and teaching notes<textarea value={notes} rows={7} maxLength={12000} onChange={(event) => setNotes(event.target.value)} /></label>
        <label>Video or resource link<input type="url" placeholder="https://…" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)} /></label>
        <label>Or upload a video or document<input type="file" accept="video/mp4,video/webm,video/quicktime,.pdf,.pptx,.docx" onChange={(event) => setFile(event.target.files?.[0] ?? null)} /></label>
        {file && <button type="button" className="button button-quiet" disabled={busy} onClick={() => void upload()}>{busy ? "Uploading…" : `Upload ${file.name}`}</button>}
        <div className="admin-curriculum-module-actions"><button type="button" className="button button-gold" disabled={busy || !title.trim()} onClick={() => void save()}>{busy ? "Saving…" : "Save lesson"}</button>{lesson && <button type="button" className="button button-quiet" onClick={() => setExpanded(false)}>Cancel</button>}</div>
      </div>
    </>}
    {message && <p className="module-one-save-state" role="status">{message}</p>}
  </div>;
}
