"use client";

import { createSlice } from "@reduxjs/toolkit";

interface Props {
  open: boolean;
}

const initialState: Props = {
  open: false,
};

const drawerSlice = createSlice({
  name: "drawer",
  initialState,
  reducers: {
    showDrawer: (state) => {
      state.open = true;
    },
    closeDrawer: (state) => {
      state.open = false;
    },
    resetDrawer: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const { resetDrawer, showDrawer, closeDrawer } = drawerSlice.actions;
export default drawerSlice.reducer;
