"use client";

import AddIcon from "@mui/icons-material/Add";
import CenterFocusStrongIcon from "@mui/icons-material/CenterFocusStrong";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import RemoveIcon from "@mui/icons-material/Remove";
import ThreeSixtyIcon from "@mui/icons-material/ThreeSixty";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import dynamic from "next/dynamic";
import Image, { StaticImageData } from "next/image";
import {
  Component,
  PropsWithChildren,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import type { ModelSceneControls } from "./ModelScene";

// Three.js is large and needs the browser, so it is only loaded with a model
const ModelScene = dynamic(() => import("./ModelScene"), { ssr: false });

interface ViewerModel {
  alt: string;
  /** Names the model when there are several to choose from */
  label: string;
  /** Shown while the model loads, and instead of it if it can't be drawn */
  poster: StaticImageData;
  src: string;
}

interface ModelViewerProps {
  caption: ReactNode;
  models: ViewerModel[];
}

/** Radians the model turns with each press of an arrow key */
const KEY_ROTATION = Math.PI / 12;
/** Milliseconds the play button takes to open or close the model */
const PLAY_DURATION = 3000;

class ErrorBoundary extends Component<
  PropsWithChildren<{ onError: () => void }>,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

interface StageProps {
  model: ViewerModel;
}

function Stage({ model }: StageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<ModelSceneControls>(null);
  const isMotionReduced = useMediaQuery("(prefers-reduced-motion: reduce)", {
    noSsr: true,
  });
  /** Set once the model first nears the screen, to start loading it */
  const [hasBeenSeen, setHasBeenSeen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  /** Changed to start again after a failure */
  const [attempt, setAttempt] = useState(0);
  const [hasExplodedView, setHasExplodedView] = useState(false);
  const [progress, setProgress] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  /** Null until the visitor chooses, when it follows their motion preference */
  const [rotation, setRotation] = useState<boolean | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [part, setPart] = useState<string | null>(null);

  const isRotating = rotation ?? !isMotionReduced;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) setHasBeenSeen(true);
      },
      { rootMargin: "200px" }
    );
    observer.observe(stage);
    const handleFullscreen = () =>
      setIsFullscreen(document.fullscreenElement === stage);
    document.addEventListener("fullscreenchange", handleFullscreen);
    return () => {
      observer.disconnect();
      document.removeEventListener("fullscreenchange", handleFullscreen);
    };
  }, []);

  const handleReady = useCallback(
    (isExplodable: boolean) => {
      setIsReady(true);
      setHasExplodedView(isExplodable);
      if (isExplodable && !isMotionReduced) setTarget(1);
    },
    [isMotionReduced]
  );

  const handleFailure = useCallback(() => {
    setHasFailed(true);
    setIsReady(false);
    // Otherwise a failed download is remembered, and would fail again
    import("./ModelScene")
      .then(({ clearModel }) => clearModel(model.src))
      .catch(() => undefined);
  }, [model.src]);

  const handleRetry = () => {
    setHasFailed(false);
    setAttempt((current) => current + 1);
  };

  const isPlaying = target !== null && progress !== target;

  useEffect(() => {
    if (!isPlaying) return;
    let previous = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const change = Math.max(0, now - previous) / PLAY_DURATION;
      previous = now;
      setProgress((current) =>
        target > current
          ? Math.min(target, current + change)
          : Math.max(target, current - change)
      );
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, target]);

  const handleFullscreenClick = () => {
    if (isFullscreen) document.exitFullscreen();
    else stageRef.current?.requestFullscreen();
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const controls = controlsRef.current;
    const actions: Record<string, (() => void) | undefined> = {
      ArrowLeft: () => controls?.rotate(-KEY_ROTATION, 0),
      ArrowRight: () => controls?.rotate(KEY_ROTATION, 0),
      ArrowUp: () => controls?.rotate(0, KEY_ROTATION),
      ArrowDown: () => controls?.rotate(0, -KEY_ROTATION),
      "+": () => controls?.zoom(0.8),
      "-": () => controls?.zoom(1.25),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    setRotation(false);
    action();
  };

  const isShowingModel = isReady && !hasFailed;
  const explodeLabel = isPlaying
    ? "Pause"
    : progress === 1
      ? "Put the model together"
      : "Take the model apart";

  return (
    <Box
      ref={stageRef}
      sx={(theme) => ({
        aspectRatio: { xs: "1 / 1", sm: "16 / 10" },
        background:
          "radial-gradient(circle at 50% 40%, #f6f8f8 0%, #cfd6d6 70%, #b9c2c2 100%)",
        maxHeight: "80vh",
        overflow: "hidden",
        position: "relative",
        width: "100%",
        "&:fullscreen": { aspectRatio: "auto", maxHeight: "none" },
        ...theme.applyStyles("dark", {
          background:
            "radial-gradient(circle at 50% 40%, #8b9595 0%, #4a5151 65%, #2c3131 100%)",
        }),
      })}
    >
      {!isShowingModel && (
        <Image
          alt={model.alt}
          fill
          placeholder="blur"
          sizes="(max-width: 1200px) 100vw, 1100px"
          src={model.poster}
          style={{ objectFit: "contain" }}
        />
      )}
      {hasBeenSeen && !hasFailed && (
        <Box
          aria-label={`${model.alt}. Use the arrow keys to turn it.`}
          aria-roledescription="3D model"
          onKeyDown={handleKeyDown}
          onPointerDown={() => {
            setIsInteractive(true);
            setRotation(false);
          }}
          onPointerLeave={() => setIsInteractive(false)}
          role="application"
          sx={{
            cursor: "grab",
            inset: 0,
            opacity: isReady ? 1 : 0,
            position: "absolute",
            transition: "opacity 400ms",
            "&:focus-visible": {
              outline: "3px solid var(--mui-palette-primary-main)",
              outlineOffset: -3,
            },
            "&:active": { cursor: "grabbing" },
            // OrbitControls would stop a vertical swipe scrolling the page
            "& canvas": { touchAction: "pan-y !important" },
          }}
          tabIndex={0}
        >
          <ErrorBoundary key={attempt} onError={handleFailure}>
            <ModelScene
              controlsRef={controlsRef}
              isInteractive={isInteractive}
              isRotating={isRotating}
              isVisible={isVisible}
              onContextLost={handleFailure}
              onPartChange={setPart}
              onReady={handleReady}
              progress={progress}
              src={model.src}
            />
          </ErrorBoundary>
        </Box>
      )}
      {hasBeenSeen && !isReady && !hasFailed && (
        <CircularProgress
          aria-label="Loading the 3D model"
          size={28}
          sx={{ bottom: 16, position: "absolute", right: 16 }}
        />
      )}
      {hasFailed && (
        <Stack
          alignItems="center"
          direction="row"
          flexWrap="wrap"
          gap={1}
          role="status"
          sx={{
            backgroundColor: "background.paper",
            borderRadius: 2,
            bottom: 12,
            left: 12,
            p: 1.5,
            position: "absolute",
            right: 12,
          }}
        >
          <Typography sx={{ flex: 1 }} variant="body2">
            Your browser could not show this model in 3D, so this is a picture
            of it. In Chrome, turn on &quot;Use graphics acceleration when
            available&quot; under Settings, System, then relaunch.
          </Typography>
          <Button onClick={handleRetry} size="small">
            Try again
          </Button>
        </Stack>
      )}
      {isShowingModel && (
        <>
          {part && (
            <Chip
              label={part}
              sx={{
                backgroundColor: "background.paper",
                left: 12,
                maxWidth: "calc(100% - 80px)",
                pointerEvents: "none",
                position: "absolute",
                top: 12,
              }}
            />
          )}
          <Stack
            sx={{
              backgroundColor: "background.paper",
              borderRadius: 5,
              position: "absolute",
              right: 12,
              top: 12,
            }}
          >
            {[
              {
                id: "turn",
                label: isRotating ? "Stop turning" : "Turn by itself",
                icon: (
                  <ThreeSixtyIcon color={isRotating ? "primary" : "inherit"} />
                ),
                onClick: () => setRotation(!isRotating),
              },
              {
                id: "zoom-in",
                label: "Zoom in",
                icon: <AddIcon />,
                onClick: () => controlsRef.current?.zoom(0.8),
              },
              {
                id: "zoom-out",
                label: "Zoom out",
                icon: <RemoveIcon />,
                onClick: () => controlsRef.current?.zoom(1.25),
              },
              {
                id: "reset",
                label: "Reset the view",
                icon: <CenterFocusStrongIcon />,
                onClick: () => controlsRef.current?.reset(),
              },
              // iPhones can only show videos in full screen
              document.fullscreenEnabled && {
                id: "fullscreen",
                label: isFullscreen ? "Leave full screen" : "Full screen",
                icon: isFullscreen ? (
                  <FullscreenExitIcon />
                ) : (
                  <FullscreenIcon />
                ),
                onClick: handleFullscreenClick,
              },
            ]
              .filter((button) => button !== false)
              .map(({ icon, id, label, onClick }) => (
                <Tooltip
                  key={id}
                  placement="left"
                  // Anything outside the stage is hidden in full screen
                  slotProps={{ popper: { disablePortal: true } }}
                  title={label}
                >
                  <IconButton aria-label={label} onClick={onClick} size="small">
                    {icon}
                  </IconButton>
                </Tooltip>
              ))}
          </Stack>
          {hasExplodedView && (
            <Stack
              alignItems="center"
              direction="row"
              gap={2}
              sx={{
                backgroundColor: "background.paper",
                borderRadius: 5,
                bottom: 12,
                left: 0,
                maxWidth: 480,
                mx: "auto",
                pl: 0.5,
                position: "absolute",
                pr: 3,
                right: 0,
                width: "calc(100% - 24px)",
              }}
            >
              <IconButton
                aria-label={explodeLabel}
                onClick={() =>
                  setTarget(isPlaying ? null : progress === 1 ? 0 : 1)
                }
              >
                {isPlaying ? <PauseIcon /> : <PlayArrowIcon />}
              </IconButton>
              <Slider
                aria-label="Exploded view"
                getAriaValueText={(value) =>
                  `${Math.round(value * 100)}% apart`
                }
                max={1}
                min={0}
                onChange={(_, value) => {
                  setTarget(null);
                  setProgress(value as number);
                }}
                size="small"
                step={0.01}
                value={progress}
              />
            </Stack>
          )}
        </>
      )}
    </Box>
  );
}

export default function ModelViewer({ caption, models }: ModelViewerProps) {
  const [selected, setSelected] = useState(0);
  const model = models[selected];

  return (
    <>
      {models.length > 1 && (
        <Stack
          aria-label="Choose a model"
          direction="row"
          flexWrap="wrap"
          gap={1}
          role="group"
          sx={{ p: 2 }}
        >
          {models.map(({ label, src }, index) => (
            <Chip
              aria-pressed={index === selected}
              color={index === selected ? "primary" : "default"}
              key={src}
              label={label}
              onClick={() => setSelected(index)}
            />
          ))}
        </Stack>
      )}
      <Stage key={model.src} model={model} />
      <Typography
        color="textSecondary"
        component="figcaption"
        sx={{ p: 2 }}
        variant="body2"
      >
        {caption} Drag or use the arrow keys to turn it, and point at a part to
        see its name.
      </Typography>
    </>
  );
}
