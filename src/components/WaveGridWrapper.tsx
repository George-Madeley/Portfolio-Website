"use client";

import { useColorScheme } from "@mui/material/styles";
import { useState } from "react";

import WaveGrid from "~/components/WaveGrid";
import { darkLevel1, darkLevel4 } from "~/style/theme";

interface WaveGridWrapperProps {
  /** Fixes the shape of the grid. Omit for a random shape on each mount. */
  seed?: number;
}

export default function WaveGridWrapper(props: WaveGridWrapperProps) {
  // Kept in state so resizing or switching theme doesn't change the shape
  // eslint-disable-next-line react/hook-use-state -- never changes
  const [randomSeed] = useState(() => Math.floor(Math.random() * 2 ** 32));
  const { colorScheme } = useColorScheme();

  // The scheme is undefined until the client resolves it. Rendering before then
  // would start the animation twice (once per resolved scheme).
  if (!colorScheme) return null;

  return (
    <WaveGrid
      endColor={colorScheme === "dark" ? "#fff" : darkLevel1}
      maxDistance={150}
      particleSize={8}
      seed={props.seed ?? randomSeed}
      startColor={colorScheme === "dark" ? "#ffffff75" : darkLevel4}
    />
  );
}
