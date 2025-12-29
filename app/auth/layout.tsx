"use client";

import withoutAuth from "@/hoc/withoutAuth";
import { AppProvider } from "@toolpad/core/AppProvider";
import { Avatar } from "@mui/material";
import { darkTheme, lightTheme } from "@/static/theme";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";

function AuthRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppProvider
      branding={{
        title: "Wealth Saga Admin",
        logo: <Avatar src="/logo.jpg" variant="circular" />,
      }}
      theme={{ light: lightTheme, dark: darkTheme }}
    >
      <DashboardLayout hideNavigation>{children}</DashboardLayout>
    </AppProvider>
  );
}

export default withoutAuth(AuthRootLayout);
