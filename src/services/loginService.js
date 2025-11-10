import apiClient from "./apiService";

export const login = async (email, password) => {
  let response;
  try {
    response = await apiClient.post("/auth/discovery-point/login", { email, password });
    return response?.data?.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export const initiateForgetPassword = async (email) => {
  try {
    const response = await apiClient.post("/api/v1/vendor/forgotpassword", {
      email,
    });
    return response?.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export const resetPassword = async (payload, params) => {
  try {
    const response = await apiClient.post(
      `/api/v1/vendor/resetpassword/${params.id}/${params.passcode}`,
      payload
    );
    return response?.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};
