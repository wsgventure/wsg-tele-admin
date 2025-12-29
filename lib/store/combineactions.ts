import { getRefreshToken } from "@/util";
import { AppDispatch } from ".";
import { resetConfig } from "./slices/appConfigSlice";
import { resetAuth } from "./slices/authSlice";
import { resetUser } from "./slices/userSlice";
import { resetContent } from "./slices/contentSlice";
import { resetDrawer } from "./slices/drawerSlice";
import API_ENDPOINTS from "@/constants/apiendpoints";

interface FetchOptions {
  url: string;
  method: string;
  headers: {
    Authorization: string;
  };
}

async function handleFetch(options: FetchOptions): Promise<Response> {
  const { url, method, headers } = options;

  const response = await fetch(url, {
    method,
    headers,
  });
  if (!response.ok) {
    throw new Error(`Network response was not ok: ${response.statusText}`);
  }

  return response;
}

export const logout = () => (dispatch: AppDispatch) => {
  const fetchOptions: FetchOptions = {
    url: `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}${API_ENDPOINTS.SIGNOUT}`,
    method: "POST",
    headers: {
      Authorization: `Bearer ${getRefreshToken()}`,
    },
  };
  handleFetch(fetchOptions);

  dispatch(resetAuth());
  dispatch(resetUser());
  dispatch(resetConfig());
  dispatch(resetDrawer());
  dispatch(resetContent());
};
