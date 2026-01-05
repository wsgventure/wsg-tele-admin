"use client";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserState } from "./types";

const initialState: UserState = {
  address: {
    addressLine1: null,
    addressLine2: null,
    city: null,
    country: null,
    postalCode: null,
    state: null,
  },
  id: null,
  avatarUrl: null,
  kycStatus: null,
  email: null,
  firstName: null,
  lastName: null,
  mobileNumber: null,
  isVerified: null,
  appSettings: {
    notifications: {
      email: null,
      push: null,
    },
    preferences: {
      language: null,
      theme: null,
    },
    receiveNewsletter: null,
  },
  birthdate: null,
  bio: null,
  role: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    initializeUser: (state, action: PayloadAction<UserState>) => {
      Object.assign(state, action.payload);
    },
    resetUser: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const { initializeUser, resetUser } = userSlice.actions;
export default userSlice.reducer;
