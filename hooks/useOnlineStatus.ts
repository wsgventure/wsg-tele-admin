"use client";

import { useAppDispatch } from "@/lib/store/hooks";
import { showWarningSnackbar } from "@/lib/store/slices/appConfigSlice";
import { useState, useEffect } from "react";

const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(true);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => {
      setIsOnline(false);
      dispatch(
        showWarningSnackbar("Lost internet! check your internet connection")
      );
    };

    setTimeout(() => {
      if (window.navigator.onLine) {
        handleOnline();
      } else {
        handleOffline();
      }
    }, 2000);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
};

export default useOnlineStatus;
