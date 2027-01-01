import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";

import MeshBackground from "~/components/layout/MeshBackground";
import ProjectArchive from "~/components/ProjectArchive";
import archiveContent from "~/contents/archive";
import getArchiveImage from "~/utils/archiveImage";

export const metadata: Metadata = {
  title: "Archived Projects",
  description:
    "Projects George Madeley made at school, sixth form and university, and in their own time.",
};

export default async function Page() {
  const projects = await Promise.all(
    archiveContent.map(async (project) => ({
      ...project,
      cover: await getArchiveImage(project.cover),
    }))
  );

  return (
    <MeshBackground>
      <Container sx={{ pb: 10, pt: { xs: 4, md: 8 } }}>
        <Stack gap={4}>
          <Stack alignItems="flex-start" gap={2}>
            <Button
              color="inherit"
              href="/projects"
              startIcon={<ArrowBackIcon />}
              variant="text"
            >
              Projects
            </Button>
            <Typography
              color="textSecondary"
              fontSize={{ xs: "2.5rem", sm: "4rem", md: "6rem" }}
              fontWeight={700}
              variant="h1"
            >
              Archived Projects
            </Typography>
            <Typography sx={{ maxWidth: "70ch" }}>
              The things I made on the way to becoming a software engineer, from
              school workshops to my final year at university. Each one has its
              own story, with the drawings, photos, results and 3D models that
              survived.
            </Typography>
          </Stack>
          <ProjectArchive projects={projects} />
        </Stack>
      </Container>
    </MeshBackground>
  );
}
