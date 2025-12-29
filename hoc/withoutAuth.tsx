"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import NAV_LINKS from "@/constants/navlinks";
import { getAccessToken } from "@/util";

const withoutAuth = <P extends object>(
  WrappedComponent: React.ComponentType<P>
) => {
  const Wrapper: React.FC<P> = (props) => {
    const [render, setRender] = useState<boolean>(false);

    const router = useRouter();

    useEffect(() => {
      const isSessinoPresent = getAccessToken();
      if (!isSessinoPresent) {
        setRender(true);
        return;
      } else {
        router.replace(NAV_LINKS.DASHBOARDHOME)
      }
    }, [router]);

    if (render) {
      return <WrappedComponent {...props} />;
    }
    return null;
  };

  return Wrapper;
};

export default withoutAuth;
