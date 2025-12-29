"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { membershipItem, UserState } from "./types";

interface Props {
  memberships: {
    data: membershipItem[];
  };
  users: {
    data: UserState[];
  };
}

const initialState: Props = {
  memberships: {
    data: [],
  },
  users: {
    data: [],
  },
};

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {
    resetContent: (state) => {
      Object.assign(state, initialState);
    },

    // memberships
    addMemberships: (state, action: PayloadAction<Array<membershipItem>>) => {
      state.memberships.data = action.payload;
    },

    // users
    addUsers: (state, action: PayloadAction<Array<UserState>>) => {
      state.users.data = action.payload;
    },
  },
});

export const { resetContent, addMemberships, addUsers } = contentSlice.actions;
export default contentSlice.reducer;
