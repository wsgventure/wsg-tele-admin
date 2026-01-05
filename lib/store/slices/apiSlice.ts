"use client";

import { createApi, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { signin } from "./authSlice";
import { initializeUser } from "./userSlice";
import { showErrorSnackbar, showSuccessSnackbar } from "./appConfigSlice";
import API_ENDPOINTS from "@/constants/apiendpoints";
import { AxiosError, AxiosResponse } from "axios";
import axiosInstance from "@/lib/axios/instance";
import { addMemberships, addUsers } from "./contentSlice";

const axiosBaseQuery: BaseQueryFn<
  { url: string; method?: string; data?: any; params?: any; headers?: object },
  unknown,
  { status: number; message: string; data?: any }
> = async ({ url, method = "GET", data, params, headers = {} }) => {
  try {
    const result: AxiosResponse = await axiosInstance({
      url,
      method,
      data,
      params,
      headers,
    });
    return { data: result.data };
  } catch (error) {
    const axiosError = error as AxiosError;
    return {
      error: {
        status: axiosError.response?.status || 500,
        message: axiosError.message,
        data: axiosError.response?.data,
      },
    };
  }
};

// types.ts
export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

export interface User {
  id: string;
  name: string;
  isVerified: boolean;
}

export interface SessionResponse {
  tokens: Tokens;
  user: User;
}

export interface ErrorResponse {
  message: string;
}

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: axiosBaseQuery,
  endpoints: (builder) => ({
    signin: builder.mutation({
      query: (data) => ({
        url: API_ENDPOINTS.SIGNIN,
        method: "POST",
        data: data,
      }),
      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          const {
            data: { data },
          } = await queryFulfilled;

          localStorage.setItem("access_token", data.user.tokens.accessToken);
          localStorage.setItem("refresh_token", data.user.tokens.refreshToken);
          dispatch(signin(data.user.tokens));
          dispatch(initializeUser(data.user));
        } catch (response: any) {
          if (response.error.status === 500) {
            // server error
            dispatch(showErrorSnackbar(response.error.message));
            return;
          }
          dispatch(showErrorSnackbar(response.error.data.error));
        }
      },
    }),

    session: builder.mutation<any, any>({
      query: () => ({
        url: API_ENDPOINTS.SESSION,
        method: "POST",
      }),
      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          const {
            data: { data },
          } = await queryFulfilled;
          dispatch(signin(data.user.tokens));
          dispatch(initializeUser(data.user));
        } catch (response: any) {
          dispatch(showErrorSnackbar(response.error.data.error));
        }
      },
    }),

    listPayment: builder.query({
      query: () => ({
        url: API_ENDPOINTS.LISTPAYMENT,
      }),
    }),

    listSubscription: builder.query({
      query: () => ({
        url: API_ENDPOINTS.LISTSUBSCRIPTION,
      }),
    }),

    listDailyActiveSubscribers: builder.query({
      query: () => ({
        url: API_ENDPOINTS.LISTDAILYACTIVESUBSCRIBERS,
      }),
    }),

    users: builder.query({
      query: ({ page = 1, limit = 10 }) => ({
        url: `${API_ENDPOINTS.USERS}?page=${page}&limit=${limit}`,
      }),
      onQueryStarted: async (Key, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          if (data.success) {
            dispatch(addUsers(data.data));
          } else {
            throw new Error("Error fetching users data");
          }
        } catch (error: any) {
          dispatch(
            showErrorSnackbar(error.error?.data?.message || "Error Occurred")
          );
        }
      },
    }),

    userDetailsById: builder.query({
      query: ({ id }) => ({
        url: `${API_ENDPOINTS.USERDETAILSBYID.replace(":id", id)}`,
      }),
    }),

    memberships: builder.query({
      query: () => ({
        url: API_ENDPOINTS.MEMBERSHIPS,
      }),
      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;

          // account verification check
          if (data.success) {
            dispatch(addMemberships(data.data));
          }
        } catch (response: any) {
          dispatch(showErrorSnackbar(response.error.data.error));
        }
      },
    }),

    addMemberships: builder.mutation({
      query: (data) => ({
        url: API_ENDPOINTS.ADDMEMBERSHIPS,
        method: "POST",
        data: data,
      }),
      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          if (data.success) {
            dispatch(showSuccessSnackbar(data.message));
          } else {
            dispatch(showErrorSnackbar(data.message));
          }
        } catch (response: any) {
          dispatch(showErrorSnackbar(response.error.data.error));
        }
      },
    }),

    updateMembership: builder.mutation({
      query: ({ id, data }) => ({
        url: API_ENDPOINTS.UPDATEMEMBERSHIP(id),
        method: "PATCH",
        data: data,
      }),
      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          console.log("arg", arg);
          const { data } = await queryFulfilled;
          if (data.success) {
            dispatch(showSuccessSnackbar(data.message));
          } else {
            dispatch(showErrorSnackbar(data.message));
          }
        } catch (response: any) {
          dispatch(showErrorSnackbar(response.error.data.error));
        }
      },
    }),
  }),
});

export const {
  useSigninMutation,
  useSessionMutation,
  useMembershipsQuery,
  useAddMembershipsMutation,
  useUsersQuery,
  useUserDetailsByIdQuery,
  useListPaymentQuery,
  useListSubscriptionQuery,
  useUpdateMembershipMutation,
  useListDailyActiveSubscribersQuery,
} = apiSlice;
