// apiService.js
import axios from "axios";
import { store } from "../store/store";
import { setError } from "../store/reducer/errorSlice";
// const apiUrl = import.meta.env.VITE_API_URL;

// //console.log('#####################', apiUrl)

const apiUrl = "https://heyalpha-dev.alphadroid.dev/discovery/api/v1";

let apiClient = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json",
    "x-api-key": "xr@ng/2hpc@sk/2hpc",
  },
});

// Add a request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Do something before request is sent
    console.log("Request Interceptor:", config);
    return config;
  },
  (error) => {
    const errorMessage = error;

    // Dispatch the error to Redux
    store.dispatch(setError(errorMessage));

    console.error("Request Error Interceptor:", error);
    return Promise.reject(error);
  }
);

// Add a response interceptor
apiClient.interceptors.response.use(
  (response) => {
    // Do something with response data
    console.log("Response Interceptor:", response);
    return response;
  },
  (error) => {
    const errorMessage =
      error.response?.data?.message ||
      error.response?.data?.error ||
      "An unexpected error occurred";

    // Dispatch the error to Redux
    store.dispatch(setError(errorMessage));

    console.error("Request Error Interceptor:", error);
    console.error("Response Error Interceptor:", error);
    return Promise.reject(error);
  }
);

export const setAuthToken = (token) => {
  console.log("tokennnnnnnn", token);
  if (token) {
    apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common["Authorization"];
  }
};
export const setVerificationToken = (token) => {
  console.log("tokennnnnnnn", token);
  if (token) {
    apiClient.defaults.headers.common["verification-token"] = `${token}`;
  } else {
    delete apiClient.defaults.headers.common["Authorization"];
  }
};

export default apiClient;
