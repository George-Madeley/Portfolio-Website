"use client";
import { cyan, teal } from "@mui/material/colors";
import { ColorSystemOptions, createTheme, Theme } from "@mui/material/styles";
import Link from "next/link";

/**
 * Dark enough for white text on top, and for teal text on light backgrounds (at
 * least 4.5:1). For teal text on dark backgrounds, use `primary.light`.
 */
const primary = { main: "#008376", light: teal[300], contrastText: "#fff" };

/* ---------------------------------- dark ---------------------------------- */

const darkLevel0 = "#090909";
export const darkLevel1 = "#121212";
export const darkLevel2 = "#1a1a1a";
export const darkLevel3 = "#212121";
export const darkLevel4 = "#282828";

const darkColorScheme: ColorSystemOptions = {
  palette: {
    mode: "dark",
    primary,
    secondary: {
      main: cyan[700],
    },
    background: {
      default: darkLevel0,
      paper: "#040404",
    },
  },
};

/* ---------------------------------- light --------------------------------- */

const lightLevel0 = "#F3FFFF";
export const lightLevel1 = "#EDFFFE";
export const lightLevel2 = "#E1F2F1";
export const lightLevel3 = "#D5E6E5";
export const lightLevel4 = "#CAD9D8";

const lightColorScheme: ColorSystemOptions = {
  palette: {
    mode: "light",
    primary,
    secondary: {
      main: cyan[700],
    },
    background: {
      default: lightLevel0,
      paper: "#F7FFFF",
    },
  },
};

/** Teal text has to be lighter to stand out on a dark background */
const darkPrimaryText = {
  style: ({ theme }: { theme: Theme }) =>
    theme.applyStyles("dark", { color: theme.vars?.palette.primary.light }),
};

/* ---------------------------------- theme --------------------------------- */

const theme = createTheme({
  colorSchemes: { light: lightColorScheme, dark: darkColorScheme },
  cssVariables: {
    colorSchemeSelector: "class",
  },
  breakpoints: {
    values: {
      xs: 0,
      mobile: 350,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  shape: {
    borderRadius: 10,
  },
  palette: darkColorScheme.palette,
  components: {
    MuiLink: {
      defaultProps: {
        component: Link,
      },
      variants: [{ props: { color: "primary" }, ...darkPrimaryText }],
    },
    MuiButton: {
      defaultProps: {
        variant: "contained",
        LinkComponent: Link,
      },
      variants: [
        {
          props: { color: "primary", variant: "outlined" },
          ...darkPrimaryText,
        },
        { props: { color: "primary", variant: "text" }, ...darkPrimaryText },
      ],
    },
    MuiListItemButton: {
      defaultProps: {
        LinkComponent: Link,
      },
    },
  },
});

export default theme;
