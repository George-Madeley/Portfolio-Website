import { z } from "zod";

export const archiveSchema = z.object({
  /** Also the name of its write-up, `src/markdown/archive/{slug}.mdx` */
  slug: z.string(),
  title: z.string(),
  year: z.string(),
  stage: z.enum(["school", "sixth-form", "university", "personal"]),
  /** Whether the project was made by a team rather than by George alone */
  team: z.boolean(),
  tags: z.array(z.string()),
  summary: z.string(),
  /** Name of an image in `src/images/archive`, such as `pc-case/rear` */
  cover: z.string(),
  /** Public repositories owned by George. The first is the main one. */
  repos: z.array(z.object({ label: z.string(), name: z.string() })),
});

export type ArchiveProject = z.infer<typeof archiveSchema>;
export type ArchiveStage = ArchiveProject["stage"];

export const stageLabels: Record<ArchiveStage, string> = {
  school: "School",
  "sixth-form": "Sixth form",
  university: "University",
  personal: "Personal",
};
