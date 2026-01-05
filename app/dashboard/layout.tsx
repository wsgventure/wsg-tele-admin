/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { Avatar } from "@mui/material";
import withAuth from "@/hoc/withAuth";
import useOnlineStatus from "@/hooks/useOnlineStatus";
import ErrorBoundary from "@/components/ErrorBoundary";
import React, { useEffect } from "react";
import { AppProvider, NavigateOptions } from "@toolpad/core/AppProvider";
import { darkTheme, lightTheme } from "@/static/theme";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";
import { NAVIGATION } from "@/static/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { resetAuth } from "@/lib/store/slices/authSlice";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { PageContainer } from "@toolpad/core/PageContainer";
import {
  useListDailyActiveSubscribersQuery,
  useMembershipsQuery,
  useUsersQuery,
} from "@/lib/store/slices/apiSlice";

interface Props {
  children: React.ReactNode;
}

function DashboardRootLayout({ children }: Readonly<Props>) {
  // One time initial fetches
  useOnlineStatus();
  // useUsersQuery({ page: 1, limit: 10000 });
  // useMembershipsQuery(null);
  useListDailyActiveSubscribersQuery(null);

  const user = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleNavigate = (url: any, options?: NavigateOptions) => {
    router.push(url, { scroll: true });
  };

  return (
    <AppProvider
      theme={{ light: lightTheme, dark: darkTheme }}
      navigation={NAVIGATION}
      router={{
        navigate: handleNavigate,
        pathname: pathname,
        searchParams: searchParams,
      }}
      session={{
        user: {
          id: null,
          name: `${user.firstName} ${user.lastName}`,
          email: user.email,
          image: user.avatarUrl,
        },
      }}
      authentication={{
        signIn: () => null,
        signOut() {
          dispatch(resetAuth());
        },
      }}
      branding={{
        title: "Wealth SaGa",
        logo: <Avatar src="/logo.jpg" variant="circular" />,
      }}
    >
      <DashboardLayout>
        <PageContainer title={""} breadcrumbs={[]}>
          <ErrorBoundary>{children}</ErrorBoundary>
        </PageContainer>
      </DashboardLayout>
    </AppProvider>
  );
}

export default withAuth(DashboardRootLayout);
