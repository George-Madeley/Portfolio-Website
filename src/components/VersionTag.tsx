import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import Chip, { ChipProps } from "@mui/material/Chip";

import gitHubFetch from "~/api/github";

interface VersionTagProps extends ChipProps {
  owner: string;
  repo: string;
}

export default async function VersionTag(props: VersionTagProps) {
  const { owner, repo, ...chipProps } = props;

  // The latest release excludes the prereleases that `develop` publishes, and
  // unlike the tags list it is not an arbitrary ordering. Revalidating hourly
  // stops the version freezing at whatever existed when the page was built.
  const release = await gitHubFetch(
    "GET /repos/{owner}/{repo}/releases/latest",
    {
      owner: owner,
      repo: repo,
      headers: {
        "X-GitHub-Api-Version": "2022-11-28",
      },
    },
    { revalidate: 3600 }
  );

  if (!release.success) {
    return (
      <Chip
        color="error"
        icon={<ErrorOutlineIcon color="error" />}
        label="Error"
        variant="outlined"
      />
    );
  }
  return <Chip {...chipProps} label={release.data.tag_name} />;
}
