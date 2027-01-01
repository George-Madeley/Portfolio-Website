import Link, { LinkProps } from "@mui/material/Link";
import type { MDXComponents } from "mdx/types";
import { defaultMdxComponents } from "mui-markdown";

import { Figure, Gallery, Model, Video } from "~/components/ArchiveMedia";

/** Underlined, in the colour of the text around it, so it reads in both modes */
function TextLink(props: LinkProps) {
  return <Link color="inherit" {...props} />;
}

export function useMDXComponents(): MDXComponents {
  return {
    ...defaultMdxComponents,
    a: TextLink,
    Figure,
    Gallery,
    Model,
    Video,
  };
}
