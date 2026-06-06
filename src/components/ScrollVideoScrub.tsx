"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ChefHat, CreditCard, PanelTop, Smartphone } from "lucide-react";

const walkthroughSteps = [
  {
    label: "Capture",
    title: "Every order enters one flow",
    description: "Kiosk, POS, QR, mobile, and delivery orders land in one operating view.",
    icon: CreditCard,
  },
  {
    label: "Route",
    title: "Kitchen work is prioritized live",
    description: "Prep stations see what matters next, with timing and bottlenecks surfaced early.",
    icon: ChefHat,
  },
  {
    label: "Optimize",
    title: "Operators see the whole floor",
    description: "Wait times, channel mix, ticket lift, and location health stay visible as demand changes.",
    icon: PanelTop,
  },
];

interface ScrollVideoScrubProps {
  videoSrc?: string;
}

export default function ScrollVideoScrub({
  videoSrc = "/videos/zergo-os-scroll-demo.mp4",
}: ScrollVideoScrubProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scrubProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.25,
  });

  const progressWidth = useTransform(scrubProgress, [0, 1], ["0%", "100%"]);
  const dashboardY = useTransform(scrubProgress, [0, 0.5, 1], [28, 0, -20]);
  const dashboardScale = useTransform(scrubProgress, [0, 0.45, 1], [0.94, 1, 1.035]);
  const phoneX = useTransform(scrubProgress, [0.05, 0.48, 1], [48, 0, -18]);
  const kitchenX = useTransform(scrubProgress, [0, 0.5, 1], [-42, 0, 28]);
  const captureOpacity = useTransform(scrubProgress, [0, 0.25, 0.38], [1, 1, 0]);
  const routeOpacity = useTransform(scrubProgress, [0.28, 0.46, 0.66], [0, 1, 0]);
  const optimizeOpacity = useTransform(scrubProgress, [0.58, 0.78, 1], [0, 1, 1]);
  const kioskScale = useTransform(scrubProgress, [0.08, 0.36], [0.2, 1]);
  const mobileScale = useTransform(scrubProgress, [0.16, 0.44], [0.2, 1]);
  const posScale = useTransform(scrubProgress, [0.24, 0.52], [0.2, 1]);
  const deliveryScale = useTransform(scrubProgress, [0.32, 0.6], [0.2, 1]);
  const channelScales = [kioskScale, mobileScale, posScale, deliveryScale];

  useMotionValueEvent(scrubProgress, "change", (latest) => {
    const video = videoRef.current;

    if (!video || !videoReady || prefersReducedMotion) {
      return;
    }

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      if (duration > 0) {
        video.currentTime = Math.min(duration - 0.05, Math.max(0, latest * duration));
      }
    });
  });

  useEffect(() => {
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const showVideo = videoReady && !videoFailed && !prefersReducedMotion;

  return (
    <section ref={containerRef} className="relative min-h-[260vh]">
      <div className="sticky top-16 flex min-h-[calc(100vh-4rem)] items-center py-10 sm:py-14">
        <div className="grid w-full gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              Scroll walkthrough
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-display font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Watch operations unfold as you scroll
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                A product story section built for video scrubbing: scroll position controls the playback frame, while the fallback mockup keeps the experience polished before the final video is added.
              </p>
            </div>

            <div className="space-y-3">
              {walkthroughSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.label}
                    className="rounded-lg border border-border bg-card/80 p-4 shadow-sm backdrop-blur"
                    style={{
                      opacity:
                        index === 0
                          ? captureOpacity
                          : index === 1
                            ? routeOpacity
                            : optimizeOpacity,
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-chart-2">{step.label}</p>
                        <h3 className="font-display text-lg font-semibold">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative min-h-[460px] overflow-hidden rounded-2xl border border-border bg-foreground p-3 shadow-2xl shadow-black/15 sm:min-h-[560px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(22,163,74,0.28),transparent_30%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0))]" />

            <video
              ref={videoRef}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                showVideo ? "opacity-100" : "opacity-0"
              }`}
              muted
              playsInline
              preload="metadata"
              poster="/favicon.png"
              onLoadedMetadata={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              aria-label="Scroll scrubbed Zergo OS product walkthrough"
            >
              <source src={videoSrc} type="video/mp4" />
            </video>

            <div className={`relative h-full min-h-[436px] ${showVideo ? "opacity-0" : "opacity-100"} transition-opacity duration-500 sm:min-h-[536px]`}>
              <motion.div
                className="absolute left-1/2 top-1/2 z-20 w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-white/15 bg-white text-foreground shadow-2xl"
                style={{ y: dashboardY, scale: dashboardScale }}
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">Live floor view</span>
                </div>
                <div className="grid gap-4 p-5 sm:grid-cols-[1fr_0.8fr]">
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-3">
                      {["1,284", "4.2m", "+18%"].map((value, index) => (
                        <div key={value} className="rounded-lg border border-border bg-muted/40 p-3">
                          <p className="text-[10px] uppercase text-muted-foreground">
                            {index === 0 ? "Orders" : index === 1 ? "Wait" : "Lift"}
                          </p>
                          <p className="mt-1 text-xl font-bold">{value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-3 rounded-lg border border-border p-4">
                      {["Kiosk", "Mobile", "POS", "Delivery"].map((label, index) => (
                        <div key={label} className="grid grid-cols-[68px_1fr] items-center gap-3">
                          <span className="text-xs text-muted-foreground">{label}</span>
                          <div className="h-2 overflow-hidden rounded-full bg-muted">
                            <motion.div
                              className="h-full rounded-full bg-chart-2"
                              style={{
                                scaleX: channelScales[index],
                                transformOrigin: "left",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4">
                    <p className="text-xs font-medium text-muted-foreground">Kitchen queue</p>
                    <div className="mt-4 space-y-3">
                      {["Grill", "Assembly", "Pickup"].map((station, index) => (
                        <div key={station} className="rounded-md bg-background p-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{station}</span>
                            <span className="text-xs text-chart-2">{index + 3} live</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-8 right-6 z-30 w-28 rounded-2xl border border-white/20 bg-white p-2 text-foreground shadow-2xl sm:right-10 sm:w-32"
                style={{ x: phoneX }}
              >
                <div className="rounded-xl bg-muted p-3">
                  <Smartphone className="mx-auto h-7 w-7 text-muted-foreground" />
                  <p className="mt-3 text-center text-[10px] font-semibold uppercase text-muted-foreground">
                    Mobile order
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="absolute left-6 top-8 z-10 rounded-xl border border-white/20 bg-white/95 p-4 text-foreground shadow-xl sm:left-10"
                style={{ x: kitchenX }}
              >
                <ChefHat className="h-6 w-6 text-chart-2" />
                <p className="mt-2 text-xs font-semibold">Kitchen synced</p>
              </motion.div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 z-40 h-1 bg-white/10">
              <motion.div className="h-full bg-chart-2" style={{ width: progressWidth }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
