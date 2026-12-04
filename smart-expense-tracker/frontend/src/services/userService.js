import api from "../api/axiosConfig";

// Get logged-in user's profile
export const getUserProfile = async () => {
  const response = await api.get("/users/profile");
  return response.data;
};

// Update user profile
export const updateUserProfile = async (profileData) => {
  const response = await api.put("/users/profile", profileData);
  return response.data;
};

// Change password
export const changeUserPassword = async (passwordData) => {
  const response = await api.put(
    "/users/change-password",
    passwordData
  );
  return response.data;
};
