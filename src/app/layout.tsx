import "./globals.css";

import CssBaseline from "@mui/material/CssBaseline";
import Grid from "@mui/material/Grid";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { ThemeProvider } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";

import CopyButton from "~/components/CopyButton";
import Footer from "~/components/layout/Footer";
import Nav from "~/components/layout/Nav";
import SocialLinks from "~/components/SocialLinks";
import MotionProvider from "~/providers/MotionProvider";
import { roboto } from "~/style/font";
import theme from "~/style/theme";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "George Madeley | Senior Software Engineer",
    template: "%s | George Madeley",
  },
  icons: ["/favicon.ico"],
  authors: [
    {
      name: "George Madeley",
      url: "https://george-madeley-portfolio.co.uk/",
    },
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://george-madeley-portfolio.co.uk/",
    images: [
      {
        url: "/thumbnail.png",
        alt: "Portfolio of George Madeley",
      },
    ],
    siteName: "The Portfolio of George Madeley",
    title: "The Portfolio of George Madeley",
    description:
      "Senior Software Engineer | Full Stack Developer | Machine Learning Engineer | Game Developer. MEng Computer Systems Engineering graduate of the University of Bath.",
  },
  creator: "George Madeley",
  keywords: [
    "portfolio",
    "resume",
    "cv",
    "george",
    "madeley",
    "programming",
    "software",
    "development",
    "web",
    "design",
    "designer",
  ],
  manifest: "/manifest.json",
  description:
    "Senior Software Engineer | Full Stack Developer | Machine Learning Engineer | Game Developer. MEng Computer Systems Engineering graduate of the University of Bath.",
  metadataBase: new URL("https://george-madeley-portfolio.co.uk"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const contactInfo = [
    {
      text: "george.madeley@outlook.com",
      id: "email",
    },
  ];
  return (
    <html className={roboto.className} lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="class" defaultMode="dark" />
        <AppRouterCacheProvider>
          <ThemeProvider
            defaultMode="dark"
            disableTransitionOnChange
            theme={theme}
          >
            <CssBaseline />
            <MotionProvider>
              <Nav />
              <main>{children}</main>
              <Footer
                sections={[
                  {
                    title: "Jobs",
                    gridProps: { size: { xs: 12, sm: 6 } },
                    items: [
                      {
                        title: "Atlantic Technology Ltd",
                        link: "https://www.atlantictechnology.co.uk/",
                      },
                      {
                        title: "Biodevices Without Borders",
                        link: "https://bathbiodevices.com/",
                      },
                      {
                        title: "British Telecommunications",
                        link: "https://www.bt.com/",
                      },
                    ],
                  },
                  {
                    title: "Projects",
                    gridProps: { size: { xs: 12, sm: 6 } },
                    items: [
                      {
                        title: "Forest-UI",
                        link: "/projects/Forest-UI?owner=George-Madeley",
                      },
                      {
                        title: "grpc-web-server",
                        link: "/projects/grpc-web-server?owner=George-Madeley",
                      },
                      {
                        title: "EE40140-Magnetic-Induction-Tomography",
                        link: "/projects/EE40140-Magnetic-Induction-Tomography?owner=George-Madeley",
                      },
                    ],
                  },
                ]}
                socials={<SocialLinks />}
                title="George Madeley"
                usefulLinks={contactInfo.map((info) => (
                  <Grid alignItems="center" container gap={1} key={info.id}>
                    <Grid size="auto">
                      <CopyButton
                        color="inherit"
                        label={info.id}
                        size="small"
                        text={info.text}
                      />
                    </Grid>
                    <Grid size="grow">
                      <Typography
                        color="textSecondary"
                        noWrap
                        textOverflow="ellipsis"
                      >
                        {info.text}
                      </Typography>
                    </Grid>
                  </Grid>
                ))}
              />
            </MotionProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
