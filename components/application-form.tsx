"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../lib/supabase/client";

type ApplicationDetails = {
  fullName: string;
  country: string;
  educationSummary: string;
  englishBackground: string;
  motivation: string;
};

type ApplicationFormProps = {
  applicantId: string;
  programmeId: string;
  initialDetails: ApplicationDetails;
  alreadySubmitted?: boolean;
};

export function ApplicationForm({
  applicantId,
  programmeId,
  initialDetails,
  alreadySubmitted = false,
}: ApplicationFormProps) {
  const router = useRouter();
  const [details, setDetails] = useState(initialDetails);
  const [submitted, setSubmitted] = useState(alreadySubmitted);
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function update(field: keyof ApplicationDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    setErrorMessage("");
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const action = submitter?.value === "submit" ? "submit" : "save";
    setBusy(true);

    try {
      const supabase = createClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!user || user.id !== applicantId) {
        throw new Error("Your session expired. Please log in again to continue.");
      }

      const cleaned = {
        full_name: details.fullName.trim(),
        country: details.country.trim(),
        education_summary: details.educationSummary.trim(),
        english_background: details.englishBackground.trim(),
        motivation: details.motivation.trim(),
      };

      const { error: profileError } = await supabase.from("profiles").upsert({
        id: user.id,
        full_name: cleaned.full_name,
      });
      if (profileError) throw profileError;

      const { data: existingDraft, error: lookupError } = await supabase
        .from("applications")
        .select("id")
        .eq("applicant_id", user.id)
        .eq("programme_id", programmeId)
        .eq("status", "draft")
        .maybeSingle();
      if (lookupError) throw lookupError;

      const applicationValues = {
        country: cleaned.country,
        education_summary: cleaned.education_summary,
        english_background: cleaned.english_background,
        motivation: cleaned.motivation,
        applicant_id: user.id,
        programme_id: programmeId,
        updated_at: new Date().toISOString(),
      };

      let applicationId = existingDraft?.id;
      if (applicationId) {
        const { error } = await supabase
          .from("applications")
          .update(applicationValues)
          .eq("id", applicationId)
          .eq("status", "draft");
        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("applications")
          .insert(applicationValues)
          .select("id")
          .single();
        if (error) throw error;
        applicationId = data.id;
      }

      if (action === "submit") {
        const { error } = await supabase
          .from("applications")
          .update({ status: "submitted", submitted_at: new Date().toISOString() })
          .eq("id", applicationId)
          .eq("status", "draft");
        if (error) throw error;
        setSubmitted(true);
        setNotice("Your application details have been submitted. The current course preview is free and open to everyone.");
        router.refresh();
      } else {
        setNotice("Your application draft has been saved. You can return and finish it later.");
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "We couldn’t save your application. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (submitted) {
    return (
      <div className="status-panel application-confirmation" role="status">
        <span className="section-label">APPLICATION RECEIVED</span>
        <h2>Your details are submitted.</h2>
        <p>{notice || "Your application is on record. You can open the free course preview while the programme is being developed."}</p>
      </div>
    );
  }

  return (
    <form className="auth-form application-form" onSubmit={handleSubmit}>
      <label className="auth-field">
        <span>Full name</span>
        <input autoComplete="name" maxLength={120} onChange={(event) => update("fullName", event.target.value)} required value={details.fullName} />
      </label>
      <label className="auth-field">
        <span>Country of residence</span>
        <input autoComplete="country-name" maxLength={120} onChange={(event) => update("country", event.target.value)} required value={details.country} />
      </label>
      <label className="auth-field">
        <span>Education background</span>
        <span className="field-hint">Tell us about your education or training. Minimum 10 characters.</span>
        <textarea maxLength={3000} minLength={10} onChange={(event) => update("educationSummary", event.target.value)} required rows={4} value={details.educationSummary} />
      </label>
      <label className="auth-field">
        <span>English learning or teaching background</span>
        <span className="field-hint">If you are new to teaching, tell us about your English learning experience. Minimum 10 characters.</span>
        <textarea maxLength={3000} minLength={10} onChange={(event) => update("englishBackground", event.target.value)} required rows={4} value={details.englishBackground} />
      </label>
      <label className="auth-field">
        <span>Why do you want to train as an online English teacher?</span>
        <span className="field-hint">Minimum 20 characters.</span>
        <textarea maxLength={3000} minLength={20} onChange={(event) => update("motivation", event.target.value)} required rows={4} value={details.motivation} />
      </label>
      {errorMessage && <p className="auth-message auth-error" role="alert">{errorMessage}</p>}
      {notice && <p className="auth-message auth-success" role="status">{notice}</p>}
      <div className="application-submit-actions">
        <button className="button button-quiet" disabled={busy} name="action" type="submit" value="save">{busy ? "Please wait…" : "Save draft"}</button>
        <button className="button button-gold" disabled={busy} name="action" type="submit" value="submit">{busy ? "Please wait…" : "Submit application"}</button>
      </div>
    </form>
  );
}
