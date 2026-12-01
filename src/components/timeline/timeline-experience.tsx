"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createOpeningCinematic } from "@/animations/opening/cinematic";
import { createSceneController } from "@/animations/scenes/scene-controller";
import { createTimelineAnimation, type TimelineAnimationController } from "@/animations/timeline";
import { OpeningCinematic } from "@/components/opening/OpeningCinematic";
import {
  OPENING_SCROLL_DISTANCE_VH,
  openingSequence,
  TIMELINE_SCROLL_DISTANCE_VH,
} from "@/data/opening/opening-sequence";
import type { CompiledHistory } from "@/lib/content/compile";
import { JourneyEvents, NavigateToEvent } from "./journey-events";
import { StorytellingScene } from "./storytelling-scene";
import { TimelineNavigation } from "./timeline-navigation";
import type { OpeningSceneBinding } from "@/types/opening";
import type { SceneElementBinding } from "@/types/scene";

const requireFirstEvent = <T,>(events: readonly T[]): T => {
  const firstEvent = events[0];

  if (!firstEvent) {
    throw new Error("The timeline prototype requires at least one historical event.");
  }

  return firstEvent;
};

export function TimelineExperience({ model }: { readonly model: CompiledHistory }) {
  const {
    events: historicalEvents,
    points: timelinePoints,
    navigation: timelineNavigation,
    scenes: sceneDefinitions,
  } = model;
  const totalScrollDistance =
    OPENING_SCROLL_DISTANCE_VH +
    Math.max(
      TIMELINE_SCROLL_DISTANCE_VH,
      sceneDefinitions.reduce((sum, scene) => sum + scene.duration, 0) * 180,
    );
  const openingHandoffProgress = OPENING_SCROLL_DISTANCE_VH / totalScrollDistance;
  const initialTimelineEvent = requireFirstEvent(historicalEvents);
  const rootRef = useRef<HTMLElement>(null);
  const historicalLayerRef = useRef<HTMLDivElement>(null);
  const openingRootRef = useRef<HTMLElement>(null);
  const openingAtmosphereRef = useRef<HTMLDivElement>(null);
  const openingCueRef = useRef<HTMLDivElement>(null);
  const openingProgressRef = useRef<HTMLSpanElement>(null);
  const openingSceneRefs = useRef<HTMLElement[]>([]);
  const openingVisualRefs = useRef<HTMLDivElement[]>([]);
  const storyDateRef = useRef<HTMLSpanElement>(null);
  const navigationProgressRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<HTMLElement[]>([]);
  const sceneLayerRefs = useRef<Array<Map<string, HTMLDivElement>>>([]);
  const animationControllerRef = useRef<TimelineAnimationController | null>(null);
  const [resumeId, setResumeId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const historicalLayer = historicalLayerRef.current;
    const openingRoot = openingRootRef.current;
    const openingAtmosphere = openingAtmosphereRef.current;
    const openingCue = openingCueRef.current;
    const openingProgress = openingProgressRef.current;
    const storyDate = storyDateRef.current;
    const navigationProgress = navigationProgressRef.current;

    if (
      !root ||
      !historicalLayer ||
      !openingRoot ||
      !openingAtmosphere ||
      !openingCue ||
      !openingProgress ||
      !storyDate ||
      !navigationProgress
    )
      return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const openingBindings: OpeningSceneBinding[] = openingSequence.map((_, index) => {
      const sceneRoot = openingSceneRefs.current[index];
      if (!sceneRoot) throw new Error(`Missing DOM binding for opening scene ${index}.`);

      return {
        root: sceneRoot,
        visual: openingVisualRefs.current[index],
      };
    });
    const openingController = createOpeningCinematic({
      root: openingRoot,
      atmosphere: openingAtmosphere,
      cue: openingCue,
      progress: openingProgress,
      definitions: openingSequence,
      bindings: openingBindings,
      reducedMotion,
    });

    const sceneBindings: SceneElementBinding[] = sceneDefinitions.map((_, index) => {
      const sceneRoot = sceneRefs.current[index];

      if (!sceneRoot) throw new Error(`Missing DOM binding for scene ${index}.`);
      const layers = sceneLayerRefs.current[index] ?? new Map<string, HTMLDivElement>();
      sceneLayerRefs.current[index] = layers;

      return {
        root: sceneRoot,
        layers,
      };
    });
    const sceneController = createSceneController({
      definitions: sceneDefinitions,
      bindings: sceneBindings,
      reducedMotion,
    });

    const resumeFrame = requestAnimationFrame(() => {
      try {
        setResumeId(localStorage.getItem("history-last-event"));
      } catch {
        /* Storage is optional. */
      }
    });
    const controller = createTimelineAnimation({
      root,
      dateReadouts: [storyDate],
      progress: navigationProgress,
      points: timelinePoints,
      sceneController,
      onEventChange: (index) => {
        setActiveIndex(index);
        setResumeId(timelinePoints[index]!.id);
        try {
          localStorage.setItem("history-last-event", timelinePoints[index]!.id);
        } catch {
          /* Private browsing. */
        }
      },
      opening: {
        controller: openingController,
        root: openingRoot,
        timelineLayer: historicalLayer,
        handoffProgress: openingHandoffProgress,
      },
    });

    animationControllerRef.current = controller;
    const visitLinkedEvent = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#event=")) return;
      const id = hash.slice(7);
      const index = timelinePoints.findIndex((point) => point.id === id);
      if (index >= 0) controller.scrollToIndex(index);
    };
    const linkedFrame = window.requestAnimationFrame(visitLinkedEvent);
    window.addEventListener("hashchange", visitLinkedEvent);

    return () => {
      window.cancelAnimationFrame(linkedFrame);
      window.cancelAnimationFrame(resumeFrame);
      window.removeEventListener("hashchange", visitLinkedEvent);
      controller.destroy();
      sceneController.destroy();
      openingController.destroy();
      animationControllerRef.current = null;
    };
  }, [timelinePoints, sceneDefinitions, openingHandoffProgress]);

  const navigateToEvent = useCallback((index: number) => {
    animationControllerRef.current?.scrollToIndex(index);
  }, []);

  const activeEvent = historicalEvents[activeIndex] ?? initialTimelineEvent;

  const resumeIndex = historicalEvents.findIndex((event) => event.id === resumeId);
  return (
    <NavigateToEvent.Provider value={navigateToEvent}>
      <JourneyEvents.Provider value={historicalEvents}>
        <main>
          <a
            href="/read#prehistory-reader"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:p-4 focus:text-black"
          >
            Skip animation and read the evidence
          </a>
          <section
            ref={rootRef}
            className="relative"
            style={{ height: `${totalScrollDistance}vh` }}
            aria-label="Journey through time"
          >
            <div
              className="sticky top-0 h-dvh overflow-hidden bg-[var(--event-background)] text-[var(--event-foreground)]"
              style={
                {
                  "--event-background": activeEvent.palette.background,
                  "--event-foreground": activeEvent.palette.foreground,
                  "--event-muted": activeEvent.palette.muted,
                  "--event-accent": activeEvent.palette.accent,
                } as React.CSSProperties
              }
            >
              <div
                ref={historicalLayerRef}
                className="historical-experience-layer"
                style={{ opacity: 0, visibility: "hidden" }}
                aria-hidden="true"
              >
                <StorytellingScene
                  events={historicalEvents}
                  definitions={sceneDefinitions}
                  activeIndex={activeIndex}
                  initialDateLabel={timelinePoints[0]!.dateLabel}
                  dateRef={storyDateRef}
                  registerScene={(element, index) => {
                    if (element) sceneRefs.current[index] = element;
                  }}
                  registerLayer={(element, sceneIndex, layerId) => {
                    const layers =
                      sceneLayerRefs.current[sceneIndex] ?? new Map<string, HTMLDivElement>();
                    sceneLayerRefs.current[sceneIndex] = layers;
                    if (element) layers.set(layerId, element);
                    else layers.delete(layerId);
                  }}
                />

                <TimelineNavigation
                  activeEvent={activeEvent}
                  navigation={timelineNavigation}
                  events={historicalEvents}
                  progressRef={navigationProgressRef}
                  onNavigate={navigateToEvent}
                />
              </div>

              <OpeningCinematic
                resumeTitle={historicalEvents[resumeIndex]?.title}
                onResume={() => navigateToEvent(resumeIndex)}
                onStart={() => navigateToEvent(0)}
                rootRef={openingRootRef}
                atmosphereRef={openingAtmosphereRef}
                cueRef={openingCueRef}
                progressRef={openingProgressRef}
                registerScene={(element, index) => {
                  if (element) openingSceneRefs.current[index] = element;
                }}
                registerVisual={(element, index) => {
                  if (element) openingVisualRefs.current[index] = element;
                }}
              />
            </div>
          </section>

          <section
            id="journey-ending"
            aria-label="India through 2025"
            tabIndex={-1}
            className="flex min-h-[55vh] items-center justify-center bg-[#f2ecdf] px-6 py-24 text-[#20251f]"
          >
            <div className="max-w-xl text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8f3e28] uppercase">
                Sourced reading
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                India through 2025
              </h2>
              <p className="mt-5 leading-7">
                Explore the records, photographs and sources behind each chapter.
              </p>
              <a
                className="ending-event"
                href={"/read#read-" + historicalEvents[historicalEvents.length - 1]!.id}
              >
                Read the final event
              </a>
              <a
                className="mt-6 inline-block rounded-full border border-[#20251f]/30 px-5 py-3 underline"
                href="/read#chapter-index"
              >
                Browse all eight chapters →
              </a>
            </div>
          </section>
        </main>
      </JourneyEvents.Provider>
    </NavigateToEvent.Provider>
  );
}
