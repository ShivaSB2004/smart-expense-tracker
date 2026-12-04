
import api from "../api/axiosConfig";

// Get user preferences
export const getPreferences = async () => {
  const response = await api.get("/preferences");
  return response.data;
};

// Update user preferences
export const updatePreferences = async (preferenceData) => {
  const response = await api.put("/preferences", preferenceData);
  return response.data;
};
