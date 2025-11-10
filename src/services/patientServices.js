import apiClient, { setVerificationToken } from "./apiService";

export const generateOtp = async (phone) => {
  try {
    const payload = {
      mobileNumber: phone,
    };
    const response = await apiClient.post(
      "/healthcare/api/patient/generate-otp",
      payload
    );
    return response?.data;
  } catch (error) {
    console.error("Error generating OTP:", error);
    throw error;
  }
};

export const verifyOtp = async (payload) => {
  try {
    const response = await apiClient.post("/healthcare/api/patient/verify-otp", payload);
    console.log("otp data",response?.data?.data?.verificationToken)
    // setVerificationToken(response?.data?.data?.verificationToken)
    return response?.data;
  } catch (error) {
    console.error("Error verifying OTP:", error);
    throw error;
  }
};

export const getPatientDetailsByPhone = async (phone) => {
  try {
    const payload = {
      mobileNumber: phone,
    };
    const response = await apiClient.post(
      "/healthcare/api/patient/details",
      payload
    );
    return response?.data;
  } catch (error) {
    console.error("Error fetching patient details:", error);
    throw error;
  }
};

export const patientLoginByFaceId = async (base64Image) => {
  try {
    const response = await apiClient.post(
      "/handler/facerecognition/recognize",
      {
        user_image: base64Image,
      }
    );
    return response?.data;
  } catch (error) {
    console.error("Error fetching patient details:", error);
    throw error;
  }
};

export const registerPatient = async (payload) => {
  try {
    const response = await apiClient.post(
      "/healthcare/api/patient/registration",
      payload
    );
    return response?.data;
  } catch (error) {
    console.error("Error while registering patient:", error);
    throw error;
  }
};
