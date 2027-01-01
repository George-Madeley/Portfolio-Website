"use client";

import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import { ArchiveStage, stageLabels } from "~/validations/archive";

import ArchiveCard, { ArchiveCardProject } from "./ArchiveCard";

interface ProjectArchiveProps {
  projects: ArchiveCardProject[];
}

const filters: { label: string; value: ArchiveStage | null }[] = [
  { label: "All", value: null },
  ...(Object.keys(stageLabels) as ArchiveStage[]).map((value) => ({
    label: stageLabels[value],
    value,
  })),
];

export default function ProjectArchive({ projects }: ProjectArchiveProps) {
  const [stage, setStage] = useState<ArchiveStage | null>(null);

  const visible = projects.filter(
    (project) => stage === null || project.stage === stage
  );

  return (
    <Stack gap={2}>
      <Stack
        aria-label="Filter projects"
        direction="row"
        flexWrap="wrap"
        gap={1}
        role="group"
      >
        {filters.map(({ label, value }) => (
          <Chip
            aria-pressed={stage === value}
            color={stage === value ? "primary" : "default"}
            key={label}
            label={label}
            onClick={() => setStage(value)}
          />
        ))}
      </Stack>
      <Typography color="textSecondary" role="status" variant="body2">
        {visible.length} {visible.length === 1 ? "project" : "projects"}
      </Typography>
      <Grid container spacing={2}>
        {visible.map((project) => (
          <Grid key={project.slug} size={{ xs: 12, sm: 6, md: 4 }}>
            <ArchiveCard headingComponent="h2" project={project} />
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}
