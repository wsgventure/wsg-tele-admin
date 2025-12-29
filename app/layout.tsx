import * as React from "react";
import StoreProvider from "@/providers/storeprovider";
import Snackbar from "@/components/snackbar";
import Backdrop from "@/components/backdrop";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import { Metadata, Viewport } from "next";
import "../styles/globals.css";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Wealth SaGa Admin",
  description: "One stop edTech finance learning platform",
  creator: "Wealth SaGa Team",
  publisher: "Wealth SaGa Admin",
  manifest: "/manifest.json",
  applicationName: "Wealth SaGa Admin",
  authors: [
    {
      name: "WSG Ventures Pvt Ltd",
      url: "https://www.wealthsaga.org",
    },
  ],
  openGraph: {
    title: "Wealth SaGa Admin",
    description: "One stop edTech finance learning platform",
    type: "website",
    url: "https://example.com",
    siteName: "WealthSaGa",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL}/icons/apple-touch-icon.png`,
      },
    ],
  },
  twitter: {
    title: "Wealth SaGa Admin",
    description: "One stop edTech finance learning platform",
    card: "summary_large_image",
    site: "@site",
    creator: "@wealthsaga1",
    images: `${process.env.NEXT_PUBLIC_SITE_URL}/icons/android-chrome-192x192.png`,
  },
  referrer: "origin",
  appleWebApp: {
    capable: true,
    title: "Wealth SaGa Admin",
    statusBarStyle: "default",
  },

  icons: [
    {
      rel: "icon",
      type: "image/png",
      sizes: "32x32",
      href: "/icons/favicon-32x32.png",
      url: "/icons/favicon-32x32.png",
      fetchPriority: "high",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "16x16",
      href: "/icons/favicon-16x16.png",
      url: "/icons/favicon-16x16.png",
    },
    {
      rel: "shortcut icon",
      href: "/favicon.ico",
      url: "/favicon.ico",
    },

    // apple splash screen images
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
      href: "/images/iPhone_15_Pro_Max__iPhone_15_Plus__iPhone_14_Pro_Max_landscape.png",
      url: "/images/iPhone_15_Pro_Max__iPhone_15_Plus__iPhone_14_Pro_Max_landscape.png",
      sizes: "430x932",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
      href: "/images/iPhone_15_Pro__iPhone_15__iPhone_14_Pro_landscape.png",
      url: "/images/iPhone_15_Pro__iPhone_15__iPhone_14_Pro_landscape.png",
      sizes: "393x852",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
      href: "/images/iPhone_14_Plus__iPhone_13_Pro_Max__iPhone_12_Pro_Max_landscape.png",
      url: "/images/iPhone_14_Plus__iPhone_13_Pro_Max__iPhone_12_Pro_Max_landscape.png",
      sizes: "428x926",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
      href: "/images/iPhone_14__iPhone_13_Pro__iPhone_13__iPhone_12_Pro__iPhone_12_landscape.png",
      url: "/images/iPhone_14__iPhone_13_Pro__iPhone_13__iPhone_12_Pro__iPhone_12_landscape.png",
      sizes: "390x844",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
      href: "/images/iPhone_13_mini__iPhone_12_mini__iPhone_11_Pro__iPhone_XS__iPhone_X_landscape.png",
      url: "/images/iPhone_13_mini__iPhone_12_mini__iPhone_11_Pro__iPhone_XS__iPhone_X_landscape.png",
      sizes: "375x812",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
      href: "/images/iPhone_11_Pro_Max__iPhone_XS_Max_landscape.png",
      url: "/images/iPhone_11_Pro_Max__iPhone_XS_Max_landscape.png",
      sizes: "414x896",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/iPhone_11__iPhone_XR_landscape.png",
      url: "/images/iPhone_11__iPhone_XR_landscape.png",
      sizes: "414x896",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 414px) and (device-height: 736px) and (-webkit-device-pixel-ratio: 3) and (orientation: landscape)",
      href: "/images/iPhone_8_Plus__iPhone_7_Plus__iPhone_6s_Plus__iPhone_6_Plus_landscape.png",
      url: "/images/iPhone_8_Plus__iPhone_7_Plus__iPhone_6s_Plus__iPhone_6_Plus_landscape.png",
      sizes: "414x736",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/iPhone_8__iPhone_7__iPhone_6s__iPhone_6__4.7__iPhone_SE_landscape.png",
      url: "/images/iPhone_8__iPhone_7__iPhone_6s__iPhone_6__4.7__iPhone_SE_landscape.png",
      sizes: "375x667",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/4__iPhone_SE__iPod_touch_5th_generation_and_later_landscape.png",
      url: "/images/4__iPhone_SE__iPod_touch_5th_generation_and_later_landscape.png",
      sizes: "320x568",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 1032px) and (device-height: 1376px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/13__iPad_Pro_M4_landscape.png",
      url: "/images/13__iPad_Pro_M4_landscape.png",
      sizes: "1032x1376",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 1024px) and (device-height: 1366px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/12.9__iPad_Pro_landscape.png",
      url: "/images/12.9__iPad_Pro_landscape.png",
      sizes: "1024x1366",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 834px) and (device-height: 1210px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/11__iPad_Pro_M4_landscape.png",
      url: "/images/11__iPad_Pro_M4_landscape.png",
      sizes: "834x1210",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 834px) and (device-height: 1194px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/11__iPad_Pro__10.5__iPad_Pro_landscape.png",
      url: "/images/11__iPad_Pro__10.5__iPad_Pro_landscape.png",
      sizes: "834x1194",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 820px) and (device-height: 1180px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/10.9__iPad_Air_landscape.png",
      url: "/images/10.9__iPad_Air_landscape.png",
      sizes: "820x1180",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 834px) and (device-height: 1112px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/10.5__iPad_Air_landscape.png",
      url: "/images/10.5__iPad_Air_landscape.png",
      sizes: "834x1112",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 810px) and (device-height: 1080px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/10.2__iPad_landscape.png",
      url: "/images/10.2__iPad_landscape.png",
      sizes: "810x1080",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 768px) and (device-height: 1024px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/9.7__iPad_Pro__7.9__iPad_mini__9.7__iPad_Air__9.7__iPad_landscape.png",
      url: "/images/9.7__iPad_Pro__7.9__iPad_mini__9.7__iPad_Air__9.7__iPad_landscape.png",
      sizes: "768x1024",
    },
    {
      rel: "apple-touch-startup-image",
      media:
        "screen and (device-width: 744px) and (device-height: 1133px) and (-webkit-device-pixel-ratio: 2) and (orientation: landscape)",
      href: "/images/8.3__iPad_Mini_landscape.png",
      url: "/images/8.3__iPad_Mini_landscape.png",
      sizes: "744x1133",
    },
  ],
};

interface DemoProps {
  children: React.ReactNode;
}

export default function RootLayout(props: DemoProps) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <AppRouterCacheProvider>
            {props.children}
            <Backdrop />
            <Snackbar />
          </AppRouterCacheProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
