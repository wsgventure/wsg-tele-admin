"use client";

import API_ENDPOINTS from "@/constants/apiendpoints";
import { getAccessToken, getRefreshToken } from "@/util";
import axios, {
  AxiosInstance,
  // AxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios";

const token = getAccessToken();
const axiosInstance: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_BASE_URL,
  timeout: 10000,
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

// Function to get a new access token
const refreshToken = async (): Promise<string> => {
  try {
    const token = getRefreshToken();
    const response = await axios({
      url: `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}${API_ENDPOINTS.AUTHACCESSTOKEN}`,
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const newAccessToken = response.data.data.accessToken;
    return newAccessToken;
  } catch (error) {
    // Handle token refresh error (e.g., redirect to login)
    throw new Error("Token refresh failed");
  }
};

// Add request interceptor
// axiosInstance.interceptors.request.use(
//   (config: AxiosRequestConfig) => {
//     config.headers["Content-Type"] = "application/json";
//     return config;
//   },
//   (error: AxiosError) => {
//     return Promise.reject(error);
//   }
// );

// Add response interceptor
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (error.response?.status === 403 && originalRequest) {
      // originalRequest._retry = true;

      try {
        const newAccessToken = await refreshToken();
        localStorage.setItem("access_token", newAccessToken);
        axiosInstance.defaults.headers[
          "Authorization"
        ] = `Bearer ${newAccessToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // Handle refresh token error (e.g., redirect to login)
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
