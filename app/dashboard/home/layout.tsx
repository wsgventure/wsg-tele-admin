"use client";

import withAuth from "@/hoc/withAuth";

interface Props {
  children: React.ReactNode;
}

function DashboardHomeLayout({ children }: Readonly<Props>) {
  return <>{children}</>;
}

export default withAuth(DashboardHomeLayout);
