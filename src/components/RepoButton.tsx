"use client";

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import GitHubIcon from "@mui/icons-material/GitHub";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Link from "next/link";
import { useId, useState } from "react";

interface RepoButtonProps {
  /** Repositories owned by George. The button opens the first. */
  repos: { label: string; name: string }[];
}

const getHref = (name: string) =>
  `/projects/${name}?owner=George-Madeley` as const;

/** Links to a project's repository, with a menu when there are several */
export default function RepoButton({ repos }: RepoButtonProps) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const menuId = useId();
  const [first] = repos;

  if (repos.length === 1) {
    return (
      <Button href={getHref(first.name)} startIcon={<GitHubIcon />}>
        View repository
      </Button>
    );
  }

  return (
    <>
      <ButtonGroup variant="contained">
        <Button href={getHref(first.name)} startIcon={<GitHubIcon />}>
          {first.label}
        </Button>
        <Button
          aria-controls={anchor ? menuId : undefined}
          aria-expanded={anchor !== null}
          aria-haspopup="menu"
          aria-label="Choose another repository"
          onClick={(event) => setAnchor(event.currentTarget.parentElement)}
          sx={{ px: 0.5 }}
        >
          <ArrowDropDownIcon />
        </Button>
      </ButtonGroup>
      <Menu
        anchorEl={anchor}
        id={menuId}
        onClose={() => setAnchor(null)}
        open={anchor !== null}
      >
        {repos.map(({ label, name }) => (
          <MenuItem
            LinkComponent={Link}
            href={getHref(name)}
            key={name}
            onClick={() => setAnchor(null)}
          >
            {label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
