"use client";

import * as React from "react";
import * as MuiSnackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { resetSnackbar } from "@/lib/store/slices/appConfigSlice";
import { Slide, SlideProps } from "@mui/material";

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

export default function Snackbar() {
  const snackbar = useAppSelector((state) => state.config.snackbar);
  const dispatch = useAppDispatch();

  const handleClose = (
    event?: React.SyntheticEvent | Event,
    reason?: MuiSnackbar.SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    dispatch(resetSnackbar());
  };

  return (
    <MuiSnackbar.default
      open={snackbar.open}
      autoHideDuration={2000}
      onClose={handleClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      TransitionComponent={SlideTransition}
    >
      <Alert
        // onClose={handleClose}
        severity={snackbar.severity}
        variant="filled"
        sx={{ width: "100%" }}
      >
        {snackbar.message}
      </Alert>
    </MuiSnackbar.default>
  );
}
