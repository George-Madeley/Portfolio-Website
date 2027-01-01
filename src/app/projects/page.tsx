import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import { Suspense } from "react";

import ArchiveCard from "~/components/ArchiveCard";
import MeshBackground from "~/components/layout/MeshBackground";
// import CommitMap from "~/components/CommitMap";
import Projects from "~/components/Projects";
import archiveContent from "~/contents/archive";
import getArchiveImage from "~/utils/archiveImage";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software, electronics and engineering projects by George Madeley, with source code.",
};

/** Archived projects to show here. The rest are on `/projects/archive`. */
const featuredSlugs = [
  "f1-in-schools",
  "pc-case",
  "magnetic-induction-tomography",
];

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Page({ searchParams }: PageProps) {
  const awaitedSearchParams = await searchParams;

  const page = awaitedSearchParams.page ? Number(awaitedSearchParams.page) : 1;

  const featured = await Promise.all(
    archiveContent
      .filter(({ slug }) => featuredSlugs.includes(slug))
      .map(async (project) => ({
        ...project,
        cover: await getArchiveImage(project.cover),
      }))
  );

  return (
    <MeshBackground>
      <Container>
        <Grid
          alignItems="center"
          container
          justifyContent="center"
          sx={{ width: "100%", height: "70vh", p: { xs: 0, sm: 2, md: 4 } }}
        >
          <Grid>
            <Typography
              color="textSecondary"
              fontSize={{ xs: "20vw", md: "12rem", lg: "16rem" }}
              fontWeight={600}
              textAlign="center"
              variant="h1"
            >
              Projects
            </Typography>
          </Grid>
        </Grid>
        <Stack gap={3} sx={{ mb: 5 }}>
          <Card>
            <CardContent>
              <Stack gap={2}>
                <Typography>
                  Over the years, I have been involved in a number of projects,
                  both personal and professional. This page is a collection of
                  some of the more interesting ones.
                </Typography>
                <Typography>
                  Each project has a brief description, a link to the
                  project&apos;s website, and a link to the project&apos;s
                  source code (if available). If you have any questions about
                  any of these projects, please feel free to contact me.
                </Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Stack gap={2}>
                <Typography
                  fontSize={{ xs: "11vw", sm: "3.75rem" }}
                  fontWeight={700}
                  variant="h2"
                >
                  Archived Projects
                </Typography>
                <Typography>
                  Before I was a software engineer I was building racing cars,
                  computer cases, board games and neural networks. Archived
                  projects are finished work from school, sixth form, university
                  and my own time. I no longer develop them, but each one taught
                  me something, so each has a page that tells its story. Here
                  are three to start with.
                </Typography>
                <Grid container spacing={2}>
                  {featured.map((project) => (
                    <Grid key={project.slug} size={{ xs: 12, sm: 6, md: 4 }}>
                      <ArchiveCard project={project} />
                    </Grid>
                  ))}
                </Grid>
                <Button
                  endIcon={<ArrowForwardIcon />}
                  href="/projects/archive"
                  sx={{ alignSelf: "center" }}
                >
                  Show more
                </Button>
              </Stack>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Stack gap={2}>
                <Typography
                  fontSize={{ xs: "13vw", sm: "3.75rem" }}
                  fontWeight={700}
                  variant="h2"
                >
                  Repositories
                </Typography>
                <Suspense
                  fallback={
                    <Skeleton
                      height={"10rem"}
                      variant="rectangular"
                      width={"100%"}
                    />
                  }
                  key={page}
                >
                  <Projects page={page} />
                </Suspense>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </MeshBackground>
  );
}
