"use client";

import { useEffect } from "react";

function Pwa() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", async function () {
        await navigator.serviceWorker.register("/sw.js");
      });
    }
  }, []);

  return null;
}

export default Pwa;
