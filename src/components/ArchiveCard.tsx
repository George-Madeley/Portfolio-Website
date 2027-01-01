"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import { ArchiveProject, stageLabels } from "~/validations/archive";

export interface ArchiveCardProject extends Omit<ArchiveProject, "cover"> {
  cover: StaticImageData;
}

interface ArchiveCardProps {
  headingComponent?: "h2" | "h3";
  project: ArchiveCardProject;
}

export default function ArchiveCard({
  headingComponent = "h3",
  project,
}: ArchiveCardProps) {
  return (
    <Card sx={{ height: "100%" }} variant="outlined">
      <CardActionArea
        LinkComponent={Link}
        href={`/projects/archive/${project.slug}`}
        sx={{
          alignItems: "stretch",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "flex-start",
        }}
      >
        <Box sx={{ aspectRatio: "16 / 9", position: "relative" }}>
          <Image
            alt=""
            fill
            placeholder="blur"
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px"
            src={project.cover}
            style={{ objectFit: "cover" }}
          />
        </Box>
        <CardContent>
          <Stack gap={1}>
            <Typography color="textSecondary" variant="body2">
              {project.year} · {stageLabels[project.stage]}
              {project.team && " · Team project"}
            </Typography>
            <Typography component={headingComponent} variant="h5">
              {project.title}
            </Typography>
            <Typography>{project.summary}</Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {project.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
