"use client";

import { useAppSelector } from "@/lib/store/hooks";
import { CircularProgress, Backdrop as MuiBackdrop } from "@mui/material";
import React from "react";

function Backdrop() {
  const open = useAppSelector((state) => state.config.backdrop);
  return (
    <MuiBackdrop
      sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
      open={open}
    >
      <CircularProgress color="inherit" />
    </MuiBackdrop>
  );
}

export default Backdrop;
