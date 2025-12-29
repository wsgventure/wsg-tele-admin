"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/store/hooks";
import NAV_LINKS from "@/constants/navlinks";
import { useSessionMutation } from "@/lib/store/slices/apiSlice";
import { getAccessToken } from "@/util";

const withAuth = <P extends object>(
  WrappedComponent: React.ComponentType<P>
) => {
  const Wrapper: React.FC<P> = (props) => {
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const [render, setRender] = useState<boolean>(false);

    const [sessionApi, { reset }] = useSessionMutation();

    const handleClearAndRedirect = () => {
      window.localStorage.clear();
      router.push(NAV_LINKS.SIGNIN);
    };

    const handleSession = async () => {
      try {
        const response = await sessionApi(null).unwrap();
        // console.log("Session Response:", response);
        if (response.status === 401) {
          throw new Error();
        }
        setRender(true);
      } catch (error) {
        // console.log("Error in session mutation withauth:", error);
        handleClearAndRedirect();
      } finally {
        reset();
      }
    };

    const router = useRouter();

    useEffect(() => {
      if (isAuthenticated) {
        setRender(true);
        return;
      }

      const token = getAccessToken()

      if (!isAuthenticated && token) {
        // Fetching user session
        handleSession();
      }

      if (!isAuthenticated && !token) {
        handleClearAndRedirect();
        return;
      }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthenticated, router]);

    if (render) {
      return <WrappedComponent {...props} />;
    }
    return null;
  };

  return Wrapper;
};

export default withAuth;
