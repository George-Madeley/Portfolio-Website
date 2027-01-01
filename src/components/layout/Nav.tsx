"use client";

import CloseIcon from "@mui/icons-material/Close";
import DataObjectIcon from "@mui/icons-material/DataObject";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import PersonIcon from "@mui/icons-material/Person";
import AppBar from "@mui/material/AppBar";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import { usePathname } from "next/navigation";
import { useState } from "react";

import SocialLinks from "../SocialLinks";
import ThemeSwitcher from "../ThemeSwitcher";

const links = [
  { label: "Home", href: "/", icon: <HomeIcon /> },
  { label: "Projects", href: "/projects", icon: <DataObjectIcon /> },
  { label: "About Me", href: "/about", icon: <PersonIcon /> },
] as const;

const activeColor = {
  color: "primary.main",
  ".dark &": { color: "primary.light" },
};

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const handleClose = () => setOpen(false);

  const actions = (
    <>
      <SocialLinks />
      <ThemeSwitcher />
    </>
  );

  return (
    <AppBar
      color="transparent"
      component="nav"
      elevation={0}
      // Above the page, whose background extends behind the bar
      position="relative"
      sx={{ zIndex: "appBar" }}
    >
      <Container>
        <Toolbar disableGutters sx={{ gap: 2, py: { xs: 1, md: 2 } }}>
          <Stack alignItems="flex-start" flex={1}>
            <Button
              color="inherit"
              href="/"
              sx={{
                fontSize: "1.25rem",
                fontWeight: 700,
                textTransform: "none",
                whiteSpace: "nowrap",
              }}
              variant="text"
            >
              George Madeley
            </Button>
          </Stack>
          <Card sx={{ borderRadius: 10, display: { xs: "none", md: "block" } }}>
            {links.map(({ label, href, icon }) => (
              <Button
                aria-current={isActive(href) ? "page" : undefined}
                color="inherit"
                href={href}
                key={href}
                startIcon={icon}
                sx={{
                  ...(isActive(href) && activeColor),
                  borderRadius: 10,
                  fontWeight: isActive(href) ? 700 : 400,
                  px: 3,
                  py: 1.5,
                  textTransform: "none",
                }}
                variant="text"
              >
                {label}
              </Button>
            ))}
          </Card>
          <Stack
            alignItems="center"
            direction="row"
            flex={1}
            gap={1}
            justifyContent="flex-end"
          >
            <Stack
              direction="row"
              gap={1}
              sx={{ display: { xs: "none", sm: "flex" } }}
            >
              {actions}
            </Stack>
            <IconButton
              aria-expanded={open}
              aria-haspopup="dialog"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              sx={{ display: { xs: "inline-flex", md: "none" } }}
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>
      <Drawer
        anchor="right"
        onClose={handleClose}
        open={open}
        slotProps={{
          paper: {
            "aria-label": "Site menu",
            role: "dialog",
            sx: { p: 1, width: { xs: "100%", sm: 300 } },
          },
        }}
      >
        <IconButton
          aria-label="Close menu"
          onClick={handleClose}
          sx={{ alignSelf: "flex-end" }}
        >
          <CloseIcon />
        </IconButton>
        <List sx={{ flex: 1 }}>
          {links.map(({ label, href, icon }) => (
            <ListItem disablePadding key={href}>
              <ListItemButton
                aria-current={isActive(href) ? "page" : undefined}
                href={href}
                onClick={handleClose}
                selected={isActive(href)}
                sx={{ borderRadius: 1 }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{icon}</ListItemIcon>
                <ListItemText primary={label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Stack
          direction="row"
          gap={1}
          sx={{ display: { xs: "flex", sm: "none" } }}
        >
          {actions}
        </Stack>
      </Drawer>
    </AppBar>
  );
}
