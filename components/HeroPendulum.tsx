"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui";
import { site } from "@/content/site";

/* ---------------------------------------------------------------------------
 * HeroPendulum — kinetic pendulum split-reveal hero for ASCND.
 *
 * Two identical centered headline layers occupy the same stage and are
 * dynamically clipped on opposite sides of the swinging pendulum string:
 *   · left of the string  → ASCND's brand-gradient answer ("Ask ASCND.")
 *   · right of the string → rotating client questions (swapped at the right
 *                           peak while the right layer is clipped off-stage)
 * ------------------------------------------------------------------------- */

const CONFIG = {
  answer: "Ask\nASCND.",
  questions: [
    "Need a\nwebsite that\nworks\nharder?",
    "Ready to\nbuild your\nnext big\nidea?",
    "Need your\nworkflows\nto run\nsmarter?",
    "Ready to\nmake your\nbrand\nstand out?",
  ],
  period: 3.6, // seconds per full swing
  maxAngle: 44, // degrees from vertical
} as const;

const PIVOT_Y = -8;
const REDUCED_MOTION_SAMPLE = -0.5;

export default function HeroPendulum() {
  const heroRef = useRef<HTMLElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const qLayerRef = useRef<HTMLDivElement>(null);
  const aLayerRef = useRef<HTMLDivElement>(null);

  const [questionIndex, setQuestionIndex] = useState(0);

  useEffect(() => {
    const hero = heroRef.current;
    const swing = swingRef.current;
    const qLayer = qLayerRef.current;
    const aLayer = aLayerRef.current;
    if (!hero || !swing || !qLayer || !aLayer) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let length = 540;
    let maxRad = (CONFIG.maxAngle * Math.PI) / 180;

    let qi = 0;
    let lastDelta = 0;
    let prevSample = 0;
    let startTime = performance.now();
    let pausedAt: number | null = null;
    let rafId = 0;
    let onScreen = true;

    const measure = () => {
      width = hero.clientWidth;
      height = hero.clientHeight;
      if (!width || !height) return;

      // Keep the bob below the centered headline and clear of the bottom CTA bar,
      // and keep peak swing inside narrow viewports so the bob never clips.
      const factor = width < 640 ? 0.63 : 0.69;
      length = Math.min(height * factor, 640);
      const maxAngleRad = (CONFIG.maxAngle * Math.PI) / 180;
      const horizontalLimit = width < 640 ? width * 0.43 : width * 0.62;
      const xmax = Math.min(length * Math.sin(maxAngleRad), horizontalLimit);
      maxRad = Math.asin(Math.min(1, xmax / length));
      hero.style.setProperty("--pendulum-len", `${length}px`);
    };

    const draw = (sample: number) => {
      if (!width || !height) return;
      const theta = maxRad * sample;
      const tan = Math.tan(theta);

      // CSS rotate is clockwise-positive, so negate to align with the clip line.
      swing.style.transform = `rotate(${-theta}rad)`;

      const x0 = width / 2 + (0 - PIVOT_Y) * tan;
      const x1 = width / 2 + (height - PIVOT_Y) * tan;

      aLayer.style.clipPath = `polygon(0 0, ${x0}px 0, ${x1}px ${height}px, 0 ${height}px)`;
      qLayer.style.clipPath = `polygon(${x0}px 0, ${width}px 0, ${width}px ${height}px, ${x1}px ${height}px)`;
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const frame = (now: number) => {
      if (reduced || !onScreen || document.visibilityState !== "visible") {
        rafId = 0;
        return;
      }

      const elapsed = (now - startTime) / 1000;
      const sample = Math.sin((elapsed * 2 * Math.PI) / CONFIG.period);
      const delta = sample - prevSample;

      // At the right peak, the question layer is clipped clear of the text: swap cleanly.
      if (lastDelta > 0 && delta <= 0) {
        qi = (qi + 1) % CONFIG.questions.length;
        setQuestionIndex(qi);
      }

      lastDelta = delta;
      prevSample = sample;
      draw(sample);

      rafId = requestAnimationFrame(frame);
    };

    const syncPlayback = () => {
      if (reduced) {
        stopLoop();
        draw(REDUCED_MOTION_SAMPLE);
        return;
      }

      const active = onScreen && document.visibilityState === "visible";
      if (active) {
        if (pausedAt !== null) {
          startTime += performance.now() - pausedAt;
          pausedAt = null;
        }
        if (!rafId) {
          rafId = requestAnimationFrame(frame);
        }
      } else {
        if (pausedAt === null) pausedAt = performance.now();
        stopLoop();
      }
    };

    const onResize = () => {
      measure();
      if (reduced) draw(REDUCED_MOTION_SAMPLE);
      else draw(prevSample);
    };

    const onMotionChange = () => {
      reduced = motionQuery.matches;
      syncPlayback();
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(hero);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(hero);

    document.addEventListener("visibilitychange", syncPlayback);
    motionQuery.addEventListener("change", onMotionChange);
    window.addEventListener("resize", onResize);

    measure();
    draw(reduced ? REDUCED_MOTION_SAMPLE : 0);
    syncPlayback();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const currentQuestion = CONFIG.questions[questionIndex];

  return (
    <section
      ref={heroRef}
      className="pendulum-hero border-b border-(--color-line)"
      aria-labelledby="hero-heading"
    >
      {/* Subtle matte charcoal field & hairline framing matching the rest of ASCND */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_18%,#101117_0%,#08090b_45%,#050505_80%)]"
        aria-hidden="true"
      />
      <div className="frame-grid" aria-hidden="true" />

      {/* Accessible primary heading + polite question updates for assistive tech */}
      <h1 id="hero-heading" className="sr-only">
        {site.name} — {site.positioning}
      </h1>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {currentQuestion.replace(/\n/g, " ")} {CONFIG.answer.replace(/\n/g, " ")}
      </p>

      {/* Right of string: rotating ASCND client questions */}
      <div ref={qLayerRef} className="pendulum-layer pendulum-layer-q" aria-hidden="true">
        <p className="pendulum-text pendulum-q">{currentQuestion}</p>
      </div>

      {/* Left of string: ASCND brand-gradient answer */}
      <div ref={aLayerRef} className="pendulum-layer pendulum-layer-a" aria-hidden="true">
        <p className="pendulum-text pendulum-a">{CONFIG.answer}</p>
      </div>

      {/* Swinging pendulum string + bob with the ASCND mark */}
      <div ref={swingRef} className="pendulum-swing" aria-hidden="true">
        <div className="pendulum-string" />
        <div className="pendulum-bob">
          <Image
            src="/brand/ascnd-mark.png"
            alt=""
            width={588}
            height={523}
            priority
            sizes="36px"
            className="h-7 w-auto"
          />
        </div>
      </div>

      {/* Bottom brand metadata + hero actions */}
      <div className="pendulum-foot">
        <p className="pendulum-foot-disciplines">{site.disciplines.join(" · ")}</p>
        <p className="pendulum-foot-tagline">{site.tagline}</p>

        <div className="pendulum-foot-actions">
          <ButtonLink href="/contact" size="sm">
            Start a Project
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary" size="sm">
            Explore Services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
