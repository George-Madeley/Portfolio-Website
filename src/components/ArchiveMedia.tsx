import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { PropsWithChildren } from "react";

import getArchiveImage from "~/utils/archiveImage";

import ModelViewer from "./ModelViewer";

/*
 * The components that write-ups in `src/markdown/archive` can use without
 * importing them. They are registered in `mdx-components.tsx`.
 */

const mediaClass = "archive-media";

function Caption({ children }: PropsWithChildren) {
  return (
    <Typography
      color="textSecondary"
      component="figcaption"
      sx={{ p: 2 }}
      variant="body2"
    >
      {children}
    </Typography>
  );
}

interface FigureProps {
  /** Describes the picture to people who can't see it, if the caption doesn't */
  alt?: string;
  caption: string;
  /** Name of an image in `src/images/archive`, such as `pc-case/rear` */
  src: string;
  /** Widest the picture is shown, in pixels. For small or tall pictures. */
  width?: number;
}

export async function Figure({ alt, caption, src, width }: FigureProps) {
  const image = await getArchiveImage(src);

  return (
    <Card component="figure" sx={{ maxWidth: width, mx: "auto", my: 4 }}>
      <Box
        aria-label={`Open full size: ${alt ?? caption}`}
        className={mediaClass}
        component="a"
        href={image.src}
        rel="noreferrer"
        sx={{
          backgroundColor: "common.white",
          display: "block",
          lineHeight: 0,
          outlineOffset: -3,
        }}
        target="_blank"
      >
        <Image
          alt={alt ?? ""}
          placeholder="blur"
          sizes={`(max-width: ${width ?? 1100}px) 100vw, ${width ?? 1100}px`}
          src={image}
          style={{ height: "auto", width: "100%" }}
        />
      </Box>
      <Caption>{caption}</Caption>
    </Card>
  );
}

interface GalleryProps {
  /** Figures in each row, on screens wide enough */
  columns?: 2 | 3;
}

/** Shows several figures side by side, in frames of the same shape */
export function Gallery({
  children,
  columns = 2,
}: PropsWithChildren<GalleryProps>) {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          md: `repeat(${columns}, 1fr)`,
        },
        my: 4,
        "& > figure": { m: 0 },
        [`& .${mediaClass}`]: { aspectRatio: "4 / 3" },
        [`& .${mediaClass} > *`]: {
          height: "100% !important",
          objectFit: "contain",
        },
      }}
    >
      {children}
    </Box>
  );
}

interface VideoProps {
  caption: string;
  /** Name of a video in `public/archive`. Its poster is the image of the same name. */
  src: string;
}

export async function Video({ caption, src }: VideoProps) {
  const poster = await getArchiveImage(src);

  return (
    <Card component="figure" sx={{ mx: 0, my: 4 }}>
      <Box
        className={mediaClass}
        sx={{ backgroundColor: "common.black", lineHeight: 0 }}
      >
        <video
          aria-label={caption}
          controls
          height={poster.height}
          loop
          muted
          playsInline
          poster={poster.src}
          preload="none"
          src={`/archive/${src}.mp4`}
          style={{ height: "auto", width: "100%" }}
          width={poster.width}
        />
      </Box>
      <Caption>{caption}</Caption>
    </Card>
  );
}

interface ModelProps {
  caption: string;
  /**
   * Models in `public/archive`. The poster of each is the image of the same
   * name. With more than one, visitors choose between them by label.
   */
  models: { alt: string; label: string; src: string }[];
}

export async function Model({ caption, models }: ModelProps) {
  const viewerModels = await Promise.all(
    models.map(async ({ src, ...model }) => ({
      ...model,
      poster: await getArchiveImage(src),
      src: `/archive/${src}.glb`,
    }))
  );

  return (
    <Card component="figure" sx={{ mx: 0, my: 4 }}>
      <ModelViewer caption={caption} models={viewerModels} />
    </Card>
  );
}
