"use client";

import { useColorScheme } from "@mui/material/styles";

import WaveGrid from "~/components/WaveGrid";
import { darkLevel1, darkLevel4 } from "~/style/theme";

export default function GridWaveWrapper() {
  const { colorScheme } = useColorScheme();

  // The scheme is undefined until the client resolves it. Rendering before then
  // would start the animation twice (once per resolved scheme).
  if (!colorScheme) return null;

  return (
    <WaveGrid
      endColor={colorScheme === "dark" ? "#fff" : darkLevel1}
      maxDistance={150}
      particleSize={8}
      startColor={colorScheme === "dark" ? "#ffffff75" : darkLevel4}
    />
  );
}
