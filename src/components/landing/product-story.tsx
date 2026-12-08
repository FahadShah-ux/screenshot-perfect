import { useEffect, useRef, useState } from "react";
import { Check, Clock3, FileText, PencilLine, ShieldCheck } from "lucide-react";

import { WorkspaceWindow, type WorkspaceView } from "@/components/landing/workspace-window";

type StoryView = Extract<WorkspaceView, "problem" | "outputs" | "steps" | "safe">;

export function ProductStory({ motionOn, hasScrolled }: { motionOn: boolean; hasScrolled: boolean }) {
  const storyRef = useRef<HTMLElement | null>(null);
  const [activeView, setActiveView] = useState<StoryView>("problem");

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;
    const scenes = story.querySelectorAll<HTMLElement>("[data-story-view]");
    const observer = new IntersectionObserver(
      (entries) => {
        let nextView: StoryView | undefined;
        let greatestRatio = 0;
        entries.forEach((entry) => {
          const value = entry.target.getAttribute("data-story-view");
          if (
            entry.isIntersecting &&
            (value === "problem" || value === "outputs" || value === "steps" || value === "safe") &&
            entry.intersectionRatio >= greatestRatio
          ) {
            nextView = value;
            greatestRatio = entry.intersectionRatio;
          }
        });
        if (nextView) setActiveView(nextView);
      },
      { rootMargin: "-32% 0px -32% 0px", threshold: [0.12, 0.3, 0.55] },
    );

    scenes.forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`product-story${motionOn ? "" : " product-story--still"}`}
      ref={storyRef}
      aria-label="How Teacher Workspace fits into a teacher’s week"
    >
      <div className="story-grid page-width">
        <div className="story-scenes">
          <section className="story-scene story-scene--problem" data-story-view="problem">
            <div className="scene-copy">
              <p className="scene-index"><span>04</span> THE TIME IT TAKES</p>
              <h2>Evenings shouldn’t disappear into formatting.</h2>
              <p>Lesson plans, marks sheets and slides all ask for the same thing: time you could spend resting, or with your students.</p>
              <p className="script-note">Less prep after the bell.</p>
              <div className="scene-mobile-window"><WorkspaceWindow view="problem" compact /></div>
            </div>
          </section>

          <section className="story-scene story-scene--peak" data-story-view="outputs">
            <div className="scene-copy">
              <p className="scene-index"><span>05</span> ONE REQUEST, THREE FILES</p>
              <h2>One thought can become a whole lesson.</h2>
              <p>Ask for an energy lesson. A coordinated plan, class marks sheet and slide deck take shape around the same learning goal.</p>
              <div className="peak-prompt"><span className="peak-prompt-mark"><PencilLine aria-hidden="true" /></span><p>“Build a Grade 7 science lesson on energy students can explore, measure and explain.”</p></div>
              <div className="scene-mobile-window"><WorkspaceWindow view="outputs" compact /></div>
            </div>
          </section>

          <section className="story-scene story-scene--steps" data-story-view="steps" id="how-it-works">
            <div className="scene-copy">
              <p className="scene-index"><span>06</span> HOW IT WORKS</p>
              <h2>Ask. Preview. Approve.</h2>
              <p>Start with the classroom need. See the finished style before anything is kept. You decide what is ready.</p>
              <div className="step-list">
                <div><span>01</span><b>Ask</b><p>Write naturally. No template to learn.</p></div>
                <div><span>02</span><b>Preview</b><p>Read the finished work before it’s kept.</p></div>
                <div><span>03</span><b>Approve</b><p>Keep the result when it feels right.</p></div>
              </div>
              <div className="scene-mobile-window"><WorkspaceWindow view="steps" compact /></div>
            </div>
          </section>

          <section className="story-scene story-scene--safe" data-story-view="safe" id="safe-edits">
            <div className="scene-copy">
              <p className="scene-index"><span>07</span> SAFE EDITS</p>
              <h2>Your original stays yours.</h2>
              <p>Edits happen in a duplicate. Approve only when it looks right, or reject it and leave the original alone.</p>
              <div className="safe-points">
                <p><ShieldCheck aria-hidden="true" /><span>Review a separate copy first.</span></p>
                <p><PencilLine aria-hidden="true" /><span>Change only the section you name.</span></p>
                <p><Check aria-hidden="true" /><span>Everything else stays untouched.</span></p>
              </div>
              <div className="scene-mobile-window"><WorkspaceWindow view="safe" compact /></div>
            </div>
          </section>
        </div>

        <div className="story-stage" aria-label="Workspace preview that follows the story">
          <div className="stage-caption"><Clock3 aria-hidden="true" /><span>{activeView === "outputs" ? "ONE REQUEST · THREE FILES" : activeView === "safe" ? "YOUR FILE · YOUR DECISION" : activeView === "steps" ? "A SIMPLE REVIEW FLOW" : "A WEEK, READY TO TEACH"}</span></div>
          <WorkspaceWindow
            view={activeView}
            traveling
            motionEnabled={motionOn && hasScrolled}
            hasScrolled={hasScrolled}
          />
          <p className="stage-note"><FileText aria-hidden="true" /> Preview the finished work before you decide.</p>
        </div>
      </div>
    </section>
  );
}