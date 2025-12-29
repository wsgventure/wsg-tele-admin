/* eslint-disable @next/next/no-async-client-component */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";

// import { getAccessToken } from "@/util";
import NAV_LINKS from "@/constants/navlinks";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    router.replace(NAV_LINKS.SIGNIN, { scroll: true });
  }, []);

  return null;
}
