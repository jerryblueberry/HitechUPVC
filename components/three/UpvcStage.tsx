"use client";

/**
 * Canvas + lighting rig shared by every 3D surface on the site.
 *
 * Lighting is a CC0 Poly Haven studio HDRI (public/hdri/) rather than a drei
 * `preset`, because presets fetch from a CDN at runtime.
 *
 * Rendering is on demand: a frame is drawn only when something invalidates
 * (see ./demand.ts), so a still model costs nothing. The canvas is created
 * just before it scrolls into view, shaders compile off the main thread where
 * supported, and the scene fades in once its first frame is ready.
 */

import "./patchClock";
import { ContactShadows, Environment, useEnvironment } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { useInvalidateOn } from "./demand";
import {
  holdEagerStage,
  releaseEagerStage,
  useEagerStageIdle,
  useHasApproached,
  useInViewport,
  usePageSettled,
  usePrefersReducedMotion,
  useWebGLSupported,
} from "./hooks";
import { prefetchHdri } from "./prefetchHdri";
import { hdriFor, probeDeviceTier, useDeviceTier } from "./quality";

export { HDRI_PATH, HDRI_PATH_SMALL } from "./quality";

// Shared HTTP prefetch + one drei decode of the same URL. warmHome may have
// already started the fetch; prefetchHdri coalesces so we never download twice.
if (typeof window !== "undefined") {
  const url = hdriFor(probeDeviceTier());
  void prefetchHdri(url);
  useEnvironment.preload({ files: url });
}

export interface UpvcStageProps {
  children: ReactNode;
  /** Rendered instead of the canvas when WebGL is missing, lost, or motion is reduced */
  fallback?: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  /** Floor height for the contact shadow, in metres */
  groundY?: number;
  contactShadow?: boolean;
  backdrop?: "transparent" | "studio";
  environmentIntensity?: number;
  /** Device-pixel-ratio ceiling; lower it for full-screen canvases */
  maxDpr?: number;
  /** Reduced motion still renders a static frame unless this is false */
  renderWhenReduced?: boolean;
  /** Skip the approach observer — use for above-the-fold hero canvases */
  eager?: boolean;
  /**
   * Mount as soon as the hero canvas has painted, without waiting for the
   * page-idle gate. For the section directly under the hero.
   */
  immediate?: boolean;
  antialias?: boolean;
  /** Fade-in once shaders compile (ms) */
  fadeMs?: number;
  /** Fires after compileAsync + first painted frame */
  onReady?: () => void;
  /** Fires if the GL context is lost and the canvas is about to remount */
  onSuspend?: () => void;
  /**
   * Keep the drawing buffer after present — required for offline frame
   * capture (`/dev/capture`). Never enable on production canvases.
   */
  preserveDrawingBuffer?: boolean;
}

/** Compiles every material before the first visible frame, then reports ready. */
function StageReady({ onReady }: { onReady: () => void }) {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    let cancelled = false;
    const done = () => {
      if (cancelled) return;
      // Two frames: first presents the compiled scene, second confirms the
      // buffer is on screen before the poster fades (avoids a blank flash
      // when frameloop had briefly been "never" during mount).
      invalidate();
      requestAnimationFrame(() => {
        if (cancelled) return;
        invalidate();
        requestAnimationFrame(() => {
          if (!cancelled) onReady();
        });
      });
    };
    gl.compileAsync(scene, camera).then(done, done);
    return () => {
      cancelled = true;
    };
  }, [gl, scene, camera, invalidate, onReady]);

  return null;
}

/** The canvas keeps its last frame while paused; redraw once it is back on screen. */
function WakeOnView({ inView }: { inView: boolean }) {
  useInvalidateOn([inView]);
  return null;
}

export function UpvcStage({
  children,
  fallback = null,
  className,
  cameraPosition = [0, 0, 3.2],
  fov = 32,
  groundY = -1.1,
  contactShadow = true,
  backdrop = "transparent",
  environmentIntensity = 1,
  maxDpr = 2,
  renderWhenReduced = true,
  eager = false,
  immediate = false,
  antialias = true,
  fadeMs = 500,
  onReady,
  onSuspend,
  preserveDrawingBuffer = false,
}: UpvcStageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const approached = useHasApproached(hostRef);
  const inView = useInViewport(hostRef);
  const webgl = useWebGLSupported();
  const reducedMotion = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [contextKey, setContextKey] = useState(0);
  const handleReady = useCallback(() => {
    setReady(true);
    onReady?.();
  }, [onReady]);
  // Other home canvases can steal the GPU. Remount once so the door sequence
  // is not left permanently blank behind a removed poster.
  useEffect(() => {
    if (!contextLost) return;
    onSuspend?.();
    const timer = window.setTimeout(() => {
      setReady(false);
      setContextLost(false);
      setContextKey((key) => key + 1);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [contextLost, onSuspend]);

  const settled = usePageSettled();
  const tier = useDeviceTier();
  const othersIdle = useEagerStageIdle();
  const holding = useRef(false);
  const useFallback =
    webgl === false || contextLost || (reducedMotion && !renderWhenReduced);
  // The hero paints as soon as it is asked. The door under it follows the
  // moment that first frame is done. Everything further down still waits
  // until the page has had a quiet moment, so it never competes with them.
  const shouldMount = eager
    ? true
    : approached && othersIdle && (immediate || settled);
  // `frameloop="never"` ignores invalidate(). Immediate canvases (scroll door)
  // stay on demand after first paint so a still-distant approach-mount does
  // not park the loop before the pin; CameraRig only wakes while on screen
  // and snaps to the current scroll step when the visitor returns.
  const loopActive = eager || immediate || inView || !ready;

  // Above-the-fold scenes hold the thread until their first frame, or 4.5s.
  useEffect(() => {
    if (!eager || useFallback) return;
    holding.current = true;
    holdEagerStage();
    const release = () => {
      if (!holding.current) return;
      holding.current = false;
      releaseEagerStage();
    };
    const timer = window.setTimeout(release, 4500);
    return () => {
      window.clearTimeout(timer);
      release();
    };
  }, [eager, useFallback]);

  // Hand over once the fade has landed, so the next canvas compiles behind a
  // finished frame rather than under the fade.
  useEffect(() => {
    if (!eager || !ready || !holding.current) return;
    const timer = window.setTimeout(() => {
      if (!holding.current) return;
      holding.current = false;
      releaseEagerStage();
    }, fadeMs);
    return () => window.clearTimeout(timer);
  }, [eager, ready, fadeMs]);

  // Stable identity, so a scene that raises its own pixel ratio at runtime
  // (see UpvcScrollScene) is not reset to the ceiling on the next render.
  const dprRange = useMemo<[number, number]>(() => [1, maxDpr], [maxDpr]);

  return (
    <div ref={hostRef} className={className}>
      {useFallback ? (
        fallback
      ) : webgl === null || !shouldMount ? null : (
        <div
          className="h-full w-full transition-opacity ease-out"
          style={{
            opacity: ready ? 1 : 0,
            transitionDuration: `${fadeMs}ms`,
          }}
        >
          <Canvas
            key={contextKey}
            dpr={dprRange}
            frameloop={loopActive ? "demand" : "never"}
            gl={{
              antialias,
              alpha: backdrop === "transparent",
              // "high-performance" wakes the discrete GPU on dual-GPU laptops,
              // which stalls the page and drains the battery for no visible gain.
              powerPreference: "default",
              stencil: false,
              preserveDrawingBuffer,
            }}
            camera={{ position: cameraPosition, fov, near: 0.05, far: 60 }}
            onCreated={({ gl }) => {
              // The check reads every shader log, which stalls until the GPU
              // finishes compiling and undoes the parallel compile.
              gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.05;
              gl.domElement.addEventListener(
                "webglcontextlost",
                (event) => {
                  event.preventDefault();
                  setContextLost(true);
                },
                { once: true }
              );
            }}
          >
            <WakeOnView inView={loopActive} />

            {/* HDRI does the heavy lifting; the key light just sharpens the
                chamfer highlights and drives the contact shadow. */}
            <directionalLight position={[2.6, 3.4, 2.8]} intensity={1.15} />
            <directionalLight position={[-3, 1.2, -2]} intensity={0.35} />

            <Suspense fallback={null}>
              <Environment
                files={hdriFor(tier)}
                environmentIntensity={environmentIntensity}
                background={backdrop === "studio"}
                backgroundBlurriness={0.85}
                backgroundIntensity={0.55}
              />
              {children}
              <StageReady onReady={handleReady} />
            </Suspense>

            {contactShadow && (
              <ContactShadows
                position={[0, groundY, 0]}
                opacity={0.42}
                scale={9}
                blur={2.4}
                far={2.4}
                // The blur hides the difference between 256 and 512.
                resolution={256}
                color="#2a241c"
              />
            )}
          </Canvas>
        </div>
      )}
    </div>
  );
}
