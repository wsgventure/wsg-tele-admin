"use client";

import { combineReducers } from "redux";
import appConfigReducer from "../slices/appConfigSlice";
import userReducer from "../slices/userSlice";
import authReducer from "../slices/authSlice";
import contentReducer from "../slices/contentSlice";
import drawerReducer from "../slices/drawerSlice";
import { apiSlice } from "../slices/apiSlice";

const rootReducer = combineReducers({
  config: appConfigReducer,
  user: userReducer,
  auth: authReducer,
  drawer: drawerReducer,
  content: contentReducer,
  [apiSlice.reducerPath]: apiSlice.reducer,
});

export default rootReducer;
