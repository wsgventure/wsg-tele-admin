"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AppConfig {
  backdrop: boolean;
  alert: {
    open: boolean;
    severity: "success" | "info" | "warning" | "error";
    title: string | null;
    message: string | null;
  };
  snackbar: {
    open: boolean;
    severity: "success" | "info" | "warning" | "error";
    message: string | null;
  };
  notifications: {
    email: boolean | null;
    push: boolean | null;
    permissionStatus: "default" | "denied" | "granted";
  };
  preferences: {
    theme: "light" | "dark" | null;
    language: string | null;
  };
}

const initialState: AppConfig = {
  backdrop: false,
  alert: {
    open: false,
    severity: "info",
    title: null,
    message: null,
  },
  snackbar: {
    open: false,
    severity: "info",
    message: null,
  },
  notifications: {
    email: null,
    push: null,
    permissionStatus: "default",
  },
  preferences: {
    language: null,
    theme: "light",
  },
};

const appConfigSlice = createSlice({
  name: "appconfig",
  initialState,
  reducers: {
    initializeAppConfig: (state, action: PayloadAction<AppConfig>) => {
      state = action.payload;
    },
    showBackdrop: (state) => {
      state.backdrop = true;
    },
    resetBackdrop: (state) => {
      state.backdrop = false;
    },

    setDefaultThemeMode: (state, action: PayloadAction<"dark" | "light">) => {
      state.preferences.theme = action.payload;
    },
    enableDarkMode: (state) => {
      state.preferences.theme = "dark";
    },
    toggleDarkMode: (state) => {
      state.preferences.theme =
        state.preferences.theme === "dark" ? "light" : "dark";
    },

    showSuccessSnackbar: (state, action: PayloadAction<string>) => {
      state.snackbar = {
        open: true,
        severity: "success",
        message: action.payload,
      };
    },
    showInfoSnackbar: (state, action: PayloadAction<string>) => {
      state.snackbar = {
        open: true,
        severity: "info",
        message: action.payload,
      };
    },
    showWarningSnackbar: (state, action: PayloadAction<string>) => {
      state.snackbar = {
        open: true,
        severity: "warning",
        message: action.payload,
      };
    },
    showErrorSnackbar: (state, action: PayloadAction<string>) => {
      state.snackbar = {
        open: true,
        severity: "error",
        message: action.payload,
      };
    },
    resetSnackbar: (state) => {
      state.snackbar = {
        ...initialState.snackbar,
        severity: state.snackbar.severity,
        message: state.snackbar.message,
      };
    },

    showSuccessAlert: (
      state,
      action: PayloadAction<{ title?: string; message: string }>
    ) => {
      state.alert = {
        open: true,
        severity: "error",
        title: action.payload.title || null,
        message: action.payload.message,
      };
    },

    showInfoAlert: (
      state,
      action: PayloadAction<{ title?: string; message: string }>
    ) => {
      state.alert = {
        open: true,
        severity: "info",
        title: action.payload.title || null,
        message: action.payload.message,
      };
    },

    resetAlert: (state) => {
      state.alert = {
        ...initialState.alert,
        severity: state.alert.severity,
        message: state.alert.message,
      };
    },

    resetConfig: () => {
      return initialState;
    },

    updateNotificationPermissionStatus: (
      state,
      action: PayloadAction<NotificationPermission>
    ) => {
      state.notifications = {
        ...state.notifications,
        permissionStatus: action.payload,
      };
    },
  },
});

export const {
  initializeAppConfig,
  resetBackdrop,
  showBackdrop,
  resetSnackbar,
  showErrorSnackbar,
  showInfoSnackbar,
  showSuccessSnackbar,
  showWarningSnackbar,
  toggleDarkMode,
  enableDarkMode,
  setDefaultThemeMode,
  resetAlert,
  showInfoAlert,
  showSuccessAlert,
  resetConfig,
  updateNotificationPermissionStatus
} = appConfigSlice.actions;
export default appConfigSlice.reducer;
