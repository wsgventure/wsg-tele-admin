"use client";

import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setDefaultThemeMode } from "@/lib/store/slices/appConfigSlice";
import { useEffect } from "react";

/**
 * @returns theme ("dark" | "light")
 */
function useUserTheme() {
  const dispatch = useAppDispatch();
  const appDefaultMode = "light";
  let userSystemDefaultMode: "dark" | "light" = appDefaultMode;
  let userSelectiveTheme = useAppSelector(
    (state) => state.config.preferences.theme
  );
  let themePreference =
    userSelectiveTheme === null ? userSystemDefaultMode : userSelectiveTheme;

  useEffect(() => {
    if (typeof window !== "undefined") {
      userSystemDefaultMode = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      userSelectiveTheme === null &&
        dispatch(setDefaultThemeMode(userSystemDefaultMode));
    }
  }, []);
  return themePreference;
}

export default useUserTheme;
