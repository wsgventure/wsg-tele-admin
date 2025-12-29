"use client";

import NAV_LINKS from "@/constants/navlinks";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  router.replace(NAV_LINKS.DASHBOARDHOME, { scroll: true });
  return null
}
