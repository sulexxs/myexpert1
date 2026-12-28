"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "../lib/supabase/client";
import { assignmentCatalog, type AssignmentKey } from "../lib/assignment-catalog";

type StoredFile = { path: string; name: string; contentType: string; size: number };
type Submission = {
  id: string; assignment_key: string; response_text: string; external_url: string | null;
  files: StoredFile[]; status: "submitted" | "reviewed" | "revision_requested"; score: number | null;
  tutor_feedback: string | null; submitted_at: string; reviewed_at: string | null;
};

function statusLabel(status: Submission["status"]) {
  return status === "reviewed" ? "Reviewed" : status === "revision_requested" ? "Revision requested" : "Awaiting tutor review";
}

export function AssignmentCentre({ previewMode = false }: { previewMode?: boolean }) {
  const [active, setActive] = useState<AssignmentKey>(assignmentCatalog[0].key);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [response, setResponse] = useState("");
  const [externalUrl, setExternalUrl] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(!previewMode);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState("");
  const assignment = useMemo(() => assignmentCatalog.find((item) => item.key === active)!, [active]);
  const history = submissions.filter((submission) => submission.assignment_key === active);

  useEffect(() => {
    if (previewMode) return;
    let alive = true;
    fetch("/api/assignments", { cache: "no-store" }).then(async (res) => {
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || "Could not load submissions.");
      if (alive) setSubmissions(Array.isArray(payload.submissions) ? payload.submissions : []);
    }).catch((error) => { if (alive) setLoadError(error instanceof Error ? error.message : "Assignment records are unavailable."); }).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [previewMode]);

  async function submitAssignment() {
    if (saving) return;
    setSaving(true); setMessage("");
    try {
      const uploaded: StoredFile[] = [];
      if (files.length > 5) throw new Error("Choose no more than five files for one submission.");
      const browserClient = files.length ? createClient() : null;
      for (const file of files) {
        if (file.size > 50_000_000) throw new Error(`${file.name} is larger than 50 MB. Use a secure HTTPS link instead.`);
        const prep = await fetch("/api/assignments/upload-url", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ assignmentKey: active, fileName: file.name, contentType: file.type, size: file.size }) });
        const prepared = await prep.json();
        if (!prep.ok) throw new Error(prepared.error || "Could not prepare the private upload.");
        const { error: uploadError } = await browserClient!.storage.from("student-submissions").uploadToSignedUrl(prepared.path, prepared.token, file, { contentType: file.type, upsert: false });
        if (uploadError) throw new Error(`Could not upload ${file.name}. ${uploadError.message}`);
        uploaded.push({ path: prepared.path, name: file.name, contentType: file.type, size: file.size });
      }
      const res = await fetch("/api/assignments", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ assignmentKey: active, responseText: response, externalUrl, files: uploaded }) });
      const payload = await res.json();
      if (!res.ok) throw new Error(payload.error || "The submission could not be saved.");
      setSubmissions((previous) => [{ ...payload.submission, response_text: response.trim(), external_url: externalUrl.trim() || null, files: uploaded, score: null, tutor_feedback: null, reviewed_at: null }, ...previous]);
      setResponse(""); setExternalUrl(""); setFiles([]); setMessage("Submission received. A tutor can review it and leave feedback here.");
      const input = document.getElementById("assignment-files") as HTMLInputElement | null;
      if (input) input.value = "";
    } catch (error) { setMessage(error instanceof Error ? error.message : "The submission could not be saved. Please try again."); }
    finally { setSaving(false); }
  }

  return <section className="assignment-centre" aria-label="Course assignments">
    <aside className="assignment-list"><span className="section-label">PRACTICAL WORK</span><h2>Assignment list</h2><p>Choose an assignment to see its instructions and submit evidence.</p><ol>{assignmentCatalog.map((item) => <li key={item.key}><button type="button" className={active === item.key ? "is-current" : ""} onClick={() => { setActive(item.key); setResponse(""); setExternalUrl(""); setFiles([]); setMessage(""); }}><span>MODULE {item.module}</span><strong>{item.title}</strong><small>{submissions.some((submission) => submission.assignment_key === item.key) ? "Submission on record" : "Not submitted yet"}</small></button></li>)}</ol></aside>
    <div className="assignment-detail"><div className="assignment-detail-top"><span className="feature-number">MODULE {assignment.module}</span><span>{assignment.kind}</span></div><h2>{assignment.title}</h2><p>{assignment.instructions}</p><h3>What to include</h3><ul className="assignment-deliverables">{assignment.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
      {previewMode && <div className="notice"><strong>Preview mode.</strong> You can read every assignment here. Sign in to upload files or save a submission.</div>}
      {!previewMode && <div className="assignment-submit"><h3>Submit your work</h3><p>Upload up to five files, add a secure HTTPS link, or write your response. Each uploaded file can be up to 50 MB. Larger videos can be submitted with an access-controlled link.</p><label className="assignment-field">Written response or reflection<textarea value={response} maxLength={12000} rows={5} onChange={(event) => setResponse(event.target.value)} placeholder="Describe your work, explain your decisions, or add a reflection…" /></label><label className="assignment-field">Secure HTTPS link <input type="url" value={externalUrl} onChange={(event) => setExternalUrl(event.target.value)} placeholder="https://…" /></label><label className="assignment-field">Upload files <input id="assignment-files" type="file" multiple accept=".pdf,.docx,.pptx,.jpg,.jpeg,.png,.mp4,.webm,.mov,.mp3,.m4a" onChange={(event) => setFiles(Array.from(event.target.files ?? []))} /><small>PDF, Word, PowerPoint, image, audio, or video. Max five files, 50 MB each.</small></label>{files.length > 0 && <ul className="assignment-file-list">{files.map((file) => <li key={`${file.name}-${file.lastModified}`}>{file.name} · {(file.size / 1_000_000).toFixed(1)} MB</li>)}</ul>}<p className="assignment-privacy-note">Your files are stored privately. Share external links only with the access setting needed for your tutor to open them. Never include passwords, OTPs, or bank login details.</p><p className="module-one-save-state" role="status">{loading ? "Loading your submission history…" : loadError || message || "You can submit more than once. Each attempt remains in your history."}</p><button className="button button-gold" type="button" disabled={saving || loading || (!response.trim() && !externalUrl.trim() && files.length === 0)} onClick={submitAssignment}>{saving ? "Uploading and submitting…" : "Submit assignment"}</button></div>}
      {!previewMode && <section className="assignment-history"><h3>Your submissions and tutor feedback</h3>{history.length === 0 ? <p>No submission yet. Your work and later feedback will appear here.</p> : history.map((item) => <article className="assignment-submission" key={item.id}><div className="assignment-submission-top"><strong>{statusLabel(item.status)}</strong><time dateTime={item.submitted_at}>{new Date(item.submitted_at).toLocaleString()}</time></div>{item.score !== null && <p className="assignment-score">{item.score}<span> / 100</span></p>}{item.response_text && <p className="assignment-submission-response">{item.response_text}</p>}{item.external_url && <p><a href={item.external_url} target="_blank" rel="noreferrer">Open submitted link ↗</a></p>}{item.files?.length > 0 && <ul className="assignment-file-list">{item.files.map((file) => <li key={file.path}><a href={`/api/assignments/file?submissionId=${encodeURIComponent(item.id)}&path=${encodeURIComponent(file.path)}`} target="_blank" rel="noreferrer">Open {file.name} ↗</a></li>)}</ul>}{item.tutor_feedback && <div className="assignment-feedback"><span className="section-label">TUTOR FEEDBACK</span><p>{item.tutor_feedback}</p>{item.reviewed_at && <small>Reviewed {new Date(item.reviewed_at).toLocaleDateString()}</small>}</div>}</article>)}</section>}
    </div>
  </section>;
}
