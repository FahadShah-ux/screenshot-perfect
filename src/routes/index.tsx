import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { HoursEstimator } from "@/components/landing/hours-estimator";
import { ProductStory } from "@/components/landing/product-story";
import { WorkspaceWindow } from "@/components/landing/workspace-window";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Teacher Workspace — polished classroom resources from one request" },
      {
        name: "description",
        content:
          "For teachers: turn one plain-language request into a polished lesson plan, marks sheet, or slide deck, and make more room in your week.",
      },
      {
        property: "og:title",
        content: "Teacher Workspace — polished classroom resources from one request",
      },
      {
        property: "og:description",
        content:
          "Turn one plain-language request into a polished lesson plan, marks sheet, or slide deck.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [motionOn, setMotionOn] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) setMotionOn(false);
    const updatePreference = (event: MediaQueryListEvent) => setMotionOn(!event.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    let previousY = window.scrollY;
    const noticeScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - previousY) > 8) setHasScrolled(true);
      previousY = currentY;
    };
    window.addEventListener("scroll", noticeScroll, { passive: true });
    return () => window.removeEventListener("scroll", noticeScroll);
  }, []);

  return (
    <div
      className={`landing-page${motionOn ? "" : " motion-off"}${hasScrolled ? " has-scrolled" : ""}`}
      data-motion={motionOn ? "on" : "off"}
    >
      <header className="site-header">
        <nav className="site-nav page-width" aria-label="Main navigation">
          <a className="wordmark" href="#top" aria-label="Teacher Workspace home">
            <span className="wordmark-mark" aria-hidden="true">T</span>
            <span>Teacher Workspace</span>
          </a>
          <div className="nav-links">
            <a href="#how-it-works">How it works</a>
            <a href="#safe-edits">Safe edits</a>
            <a href="#faq">FAQ</a>
          </div>
          <Button asChild variant="cta" size="sm" className="nav-cta">
            <a href="#estimator">Try it free</a>
          </Button>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-grid" aria-hidden="true" />
          <svg className="hero-noise" viewBox="0 0 180 180" preserveAspectRatio="none" aria-hidden="true">
            <filter id="hero-grain">
              <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#hero-grain)" />
          </svg>
          <div className="hero-inner page-width">
            <p className="hero-word" aria-hidden="true">Teach.</p>
            <div className="hero-copy">
              <p className="eyebrow">A little more time for teaching</p>
              <h1 id="hero-heading">Teachers, get a polished lesson plan, sheet or deck from one request.</h1>
              <p className="hero-description">
                Give one plain-language request and get a finished, styled document, sheet or deck—so more hours of your week stay yours.
              </p>
              <Button asChild variant="cta" size="cta">
                <a href="#estimator">Try it free</a>
              </Button>
            </div>
            <div className="hero-window">
              <WorkspaceWindow view="hero" />
            </div>
          </div>
        </section>

        <CompatibilityStrip />
        <ProductStory motionOn={motionOn} hasScrolled={hasScrolled} />
        <HoursEstimator />
        <FaqSection />
        <FinalScene />
      </main>
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="wordmark footer-wordmark" href="#top">
            <span className="wordmark-mark" aria-hidden="true">T</span>
            <span>Teacher Workspace</span>
          </a>
          <p>Make room for the work that matters.</p>
          <div className="motion-control">
            <span id="motion-label">Motion: {motionOn ? "On" : "Off"}</span>
            <Switch
              checked={motionOn}
              onCheckedChange={setMotionOn}
              aria-labelledby="motion-label"
              aria-label={`Motion: ${motionOn ? "On" : "Off"}`}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}

function CompatibilityStrip() {
  return (
    <section className="compatibility-strip" aria-label="Works with familiar tools">
      <div className="page-width compatibility-inner">
        <p>Works with what you already use</p>
        <div className="compatibility-labels">
          <span>Google Drive</span>
          <span>Docs</span>
          <span>Sheets</span>
          <span>Slides</span>
        </div>
        <span className="free-label">Free to use</span>
      </div>
    </section>
  );
}

function FaqSection() {
  const questions = [
    {
      question: "Is Teacher Workspace free?",
      answer: "Yes. Teacher Workspace is free to use.",
    },
    {
      question: "Where are my files saved?",
      answer: "Your finished files are saved in your own Google Drive.",
    },
    {
      question: "Will it change my original file?",
      answer: "No. Changes are prepared in a duplicate for you to review. Your original stays untouched unless you approve the preview.",
    },
    {
      question: "Can it change just one part?",
      answer: "Yes. Ask for a change to one section and the rest of your work stays as it is.",
    },
  ];

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="page-width faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">Good to know</p>
          <h2 id="faq-heading">A few things teachers ask.</h2>
          <p>Your files, your decisions, and your time stay yours.</p>
          <p className="script-note">A calmer kind of prep.</p>
        </div>
        <div className="faq-list">
          {questions.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalScene() {
  return (
    <section className="final-scene" id="try-it-free" aria-labelledby="final-heading">
      <div className="final-inner page-width">
        <p className="final-word" aria-hidden="true">Teach.</p>
        <p className="eyebrow">Your next lesson can start here</p>
        <h2 id="final-heading">Keep your evenings for you.</h2>
        <Button asChild variant="cta" size="cta">
          <a href="#estimator">Try it free</a>
        </Button>
      </div>
    </section>
  );
}
