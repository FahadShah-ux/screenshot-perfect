import { useEffect, useState } from "react";
import { Check, FileText, MessageSquareText, Presentation, Sparkles, Table2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export type WorkspaceView = "hero" | "problem" | "outputs" | "steps" | "safe";

type WorkspaceWindowProps = {
  view: WorkspaceView;
  compact?: boolean;
  traveling?: boolean;
  motionEnabled?: boolean;
  hasScrolled?: boolean;
};

const viewTitles: Record<WorkspaceView, string> = {
  hero: "Grade 7 Science · Week 04",
  problem: "A week, ready to teach",
  outputs: "Three files · one request",
  steps: "Your review, your call",
  safe: "Preview · duplicate copy",
};

export function WorkspaceWindow({
  view,
  compact = false,
  traveling = false,
  motionEnabled = true,
  hasScrolled = false,
}: WorkspaceWindowProps) {
  const [reviewChoice, setReviewChoice] = useState<"approved" | "rejected" | null>(null);
  const [assemblyStep, setAssemblyStep] = useState(0);

  useEffect(() => {
    if (view !== "outputs" || !traveling) {
      setAssemblyStep(view === "outputs" ? 3 : 0);
      return;
    }
    if (!motionEnabled || !hasScrolled) {
      setAssemblyStep(3);
      return;
    }

    setAssemblyStep(0);
    const timers: number[] = [
      window.setTimeout(() => setAssemblyStep(1), 450),
      window.setTimeout(() => setAssemblyStep(2), 950),
      window.setTimeout(() => setAssemblyStep(3), 1450),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [hasScrolled, motionEnabled, traveling, view]);

  return (
    <div
      className={`workspace-window workspace-window--${view}${compact ? " workspace-window--compact" : ""}${traveling ? " workspace-window--traveling" : ""}`}
      data-view={view}
      role="region"
      aria-label="Teacher Workspace product preview"
    >
      <div className="workspace-titlebar">
        <div className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p><span className="titlebar-mark">T</span> Teacher Workspace</p>
        <span className="window-preview-tag">Preview</span>
      </div>
      <div className="workspace-content">
        <aside className="workspace-files" aria-label="Files">
          <div className="file-heading">
            <span>Files</span>
            <span aria-hidden="true">···</span>
          </div>
          <div className="file-group-label">MY DRIVE</div>
          <div className="file-folder"><span className="folder-glyph" /> Grade 7 Science</div>
          <div className={`file-item${view === "hero" || view === "problem" ? " is-selected" : ""}`}>
            <FileText aria-hidden="true" /> <span>Week 04 · Energy</span>
          </div>
          <div className={`file-item${view === "outputs" ? " is-selected" : ""}`}>
            <Table2 aria-hidden="true" /> <span>Class marks · T2</span>
          </div>
          <div className="file-item"><Presentation aria-hidden="true" /> <span>Energy in motion</span></div>
          <div className="file-folder secondary-folder"><span className="folder-glyph" /> Resources</div>
          <div className="file-item"><FileText aria-hidden="true" /> <span>Lab materials</span></div>
        </aside>

        <div className="workspace-editor" aria-label={viewTitles[view]}>
          <div className="editor-tabbar">
            <span className="active-editor-tab"><FileText aria-hidden="true" /> {viewTitles[view]}</span>
            <span className="editor-share-label">Saved to Drive</span>
          </div>
          <div className="editor-paper">
            {view === "outputs" ? <DeliverableBoard revealStep={traveling ? assemblyStep : 3} /> : null}
            {view === "steps" ? <WorkflowBoard /> : null}
            {view === "safe" ? <SafePreview reviewChoice={reviewChoice} onReviewChoice={setReviewChoice} /> : null}
            {view === "hero" || view === "problem" ? <LessonDocument /> : null}
          </div>
        </div>

        <aside className="workspace-assistant" aria-label="Workspace assistant">
          <div className="assistant-heading">
            <span className="assistant-symbol"><Sparkles aria-hidden="true" /></span>
            <span>Workspace assistant</span>
          </div>
          <p className="assistant-caption">A plain request, made useful.</p>
          <div className="chat-message chat-message--teacher">
            <MessageSquareText aria-hidden="true" />
            <p>Make a Grade 7 science lesson on energy that students can explore, measure and explain.</p>
          </div>
          <div className="chat-message chat-message--assistant">
            <span className="chat-check"><Check aria-hidden="true" /></span>
            <p>{view === "safe" ? "I changed only the learning check you selected." : "I’ve shaped the plan, marks sheet and slides around the same lesson."}</p>
          </div>
          <div className="assistant-input" aria-hidden="true">Ask for a change…</div>
          <p className="assistant-footnote">One section can change. The rest stays put.</p>
        </aside>
      </div>
    </div>
  );
}

function LessonDocument() {
  return (
    <article className="lesson-document">
      <p className="document-kicker">WEEKLY LESSON PLAN <span>·</span> GRADE 7</p>
      <h3>Energy in Motion</h3>
      <p className="document-subtitle">A week of observing, testing and explaining energy transfer.</p>
      <div className="document-rule" />
      <div className="document-meta">
        <span><b>SUBJECT</b> Science</span>
        <span><b>FOCUS</b> Energy</span>
        <span><b>WEEK</b> 04</span>
      </div>
      <section className="document-section">
        <h4>Driving question</h4>
        <p>How does energy move and change in the things we use every day?</p>
      </section>
      <div className="document-columns">
        <section className="document-section">
          <h4>Learning goals</h4>
          <ul>
            <li>Identify stored and moving energy.</li>
            <li>Record a change using observations.</li>
          </ul>
        </section>
        <section className="document-section">
          <h4>Explore</h4>
          <p>Test a simple ramp. Compare how a change in height affects movement.</p>
        </section>
      </div>
      <div className="document-callout">
        <span className="callout-rule" />
        <p>Check for understanding</p>
        <span>Ask learners to sketch where energy moves in their test.</span>
      </div>
    </article>
  );
}

function DeliverableBoard({ revealStep }: { revealStep: number }) {
  return (
    <div className="deliverable-board" data-step={revealStep} aria-label="Three coordinated classroom files">
      <article className="deliverable-card deliverable-card--doc" data-order="1">
        <div className="deliverable-topline"><FileText aria-hidden="true" /><span>DOC</span><span className="deliverable-check"><Check aria-hidden="true" /></span></div>
        <p className="deliverable-label">WEEKLY PLAN</p>
        <h3>Energy<br />in Motion</h3>
        <p className="deliverable-copy">A clear week of observing, testing and explaining.</p>
        <div className="doc-preview-lines"><i /><i /><i /><i /></div>
      </article>
      <article className="deliverable-card deliverable-card--sheet" data-order="2">
        <div className="deliverable-topline"><Table2 aria-hidden="true" /><span>SHEET</span><span className="deliverable-check"><Check aria-hidden="true" /></span></div>
        <p className="deliverable-label">CLASS MARKS · T2</p>
        <h3>Science<br />check-in</h3>
        <div className="mini-table" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="chart-preview" role="img" aria-label="Bar chart comparing class results across four science skills">
          <span className="chart-axis">CLASS SNAPSHOT</span>
          <div className="chart-bars"><i className="bar-one" /><i className="bar-two" /><i className="bar-three" /><i className="bar-four" /></div>
          <div className="chart-labels"><span>Observe</span><span>Explain</span><span>Model</span><span>Apply</span></div>
        </div>
      </article>
      <article className="deliverable-card deliverable-card--slides" data-order="3">
        <div className="deliverable-topline"><Presentation aria-hidden="true" /><span>SLIDES</span><span className="deliverable-check"><Check aria-hidden="true" /></span></div>
        <div className="slide-cover">
          <p>GRADE 7 · SCIENCE</p>
          <h3>Energy<br />is all around us.</h3>
          <span className="slide-orbit slide-orbit--one" />
          <span className="slide-orbit slide-orbit--two" />
        </div>
        <div className="slide-thumbnails"><i /><i /><i /></div>
        <p className="deliverable-copy">A visual introduction, ready to present.</p>
      </article>
    </div>
  );
}

function WorkflowBoard() {
  return (
    <div className="workflow-board">
      <p className="document-kicker">A SIMPLE REVIEW FLOW</p>
      <h3>Made together.<br />Finished by you.</h3>
      <div className="workflow-steps">
        <div><span>01</span><b>Ask</b><p>Say what your class needs.</p></div>
        <div><span>02</span><b>Preview</b><p>Review a styled draft first.</p></div>
        <div><span>03</span><b>Approve</b><p>Keep or change the result.</p></div>
      </div>
      <p className="workflow-note">Your original stays yours until you say yes.</p>
    </div>
  );
}

function SafePreview({
  reviewChoice,
  onReviewChoice,
}: {
  reviewChoice: "approved" | "rejected" | null;
  onReviewChoice: (choice: "approved" | "rejected") => void;
}) {
  return (
    <div className="safe-preview">
      <div className="safe-preview-heading">
        <div><p className="document-kicker">DUPLICATE PREVIEW</p><h3>Learning check</h3></div>
        <span className="original-badge">Original untouched</span>
      </div>
      <div className="safe-diff-row">
        <div><span>BEFORE</span><p>Students will identify common forms of energy.</p></div>
        <div><span>AFTER</span><p>Students will model how stored energy moves through a system.</p></div>
      </div>
      <div className="safe-rest"><Check aria-hidden="true" /><p><b>Everything else stays as it was.</b><br />Only the requested learning check changed in this preview.</p></div>
      <div className="safe-actions">
        <Button variant="outline" size="sm" onClick={() => onReviewChoice("rejected")}>Reject preview</Button>
        <Button variant="default" size="sm" onClick={() => onReviewChoice("approved")}>Approve preview</Button>
      </div>
      <p className="review-status" aria-live="polite">
        {reviewChoice === "approved" ? "Preview approved in this sample. Your file changes only after approval." : null}
        {reviewChoice === "rejected" ? "Preview rejected. Your original stays untouched." : null}
        {reviewChoice === null ? "Review the duplicate before deciding." : null}
      </p>
    </div>
  );
}