
import api from "../api/axiosConfig";

export const getDashboard = async (month) => {
  try {
    const response = await api.get("/dashboard", {
      params: { month },
    });

    return response.data;
  } catch (error) {
    console.error(
      "Dashboard API error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
