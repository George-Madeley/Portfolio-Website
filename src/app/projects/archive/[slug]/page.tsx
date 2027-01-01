import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import RadialBackground from "~/components/layout/RadialBackground";
import RepoButton from "~/components/RepoButton";
import archiveContent from "~/contents/archive";
import { stageLabels } from "~/validations/archive";

export const dynamicParams = false;

export function generateStaticParams() {
  return archiveContent.map(({ slug }) => ({ slug }));
}

async function getProject(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return archiveContent.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(
  props: PageProps<"/projects/archive/[slug]">
): Promise<Metadata> {
  const project = await getProject(props.params);
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function Page(
  props: PageProps<"/projects/archive/[slug]">
) {
  const project = await getProject(props.params);
  const { default: Story } = await import(
    `~/markdown/archive/${project.slug}.mdx`
  );

  return (
    <RadialBackground color="var(--mui-palette-primary-main)">
      <Container sx={{ pb: 10, pt: { xs: 4, md: 8 } }}>
        <Stack gap={4}>
          <Stack alignItems="flex-start" gap={2}>
            <Button
              color="inherit"
              href="/projects/archive"
              startIcon={<ArrowBackIcon />}
              variant="text"
            >
              Archived projects
            </Button>
            <Typography
              color="textSecondary"
              fontSize={{ xs: "2.5rem", sm: "4rem", md: "6rem" }}
              fontWeight={700}
              sx={{ overflowWrap: "anywhere" }}
              variant="h1"
            >
              {project.title}
            </Typography>
            <Typography
              component="p"
              fontSize={{ sm: "1rem", md: "1.5rem" }}
              variant="subtitle1"
            >
              {project.summary}
            </Typography>
            <Typography>
              {project.year} · {stageLabels[project.stage]}
              {project.team && " · Team project"}
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {project.tags.map((tag) => (
                <Chip key={tag} label={tag} />
              ))}
            </Stack>
            {project.repos.length > 0 && <RepoButton repos={project.repos} />}
          </Stack>
          <Box
            component="article"
            sx={{
              "& > :is(p, ul, ol)": { fontSize: "1.125rem", lineHeight: 1.7 },
              "& > h2": {
                fontSize: { xs: "1.75rem", sm: "2.25rem" },
                fontWeight: 700,
                mb: 2,
                mt: 7,
              },
              "& > h3": { fontSize: "1.5rem", fontWeight: 700, mt: 5 },
              "& table": { display: "block", overflowX: "auto" },
              "& :is(th, td)": { pr: 3, py: 0.75, verticalAlign: "top" },
              "& th:not([style])": { textAlign: "left" },
            }}
          >
            <Story />
          </Box>
        </Stack>
      </Container>
    </RadialBackground>
  );
}
