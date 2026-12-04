
import api from "../api/axiosConfig";

export const loginUser = async (loginData) => {
  const response = await api.post("/users/login", loginData);

  // Backend returns the JWT as a plain string
  const token = response.data;

  localStorage.setItem("token", token);

  return token;
};

export const registerUser = async (registerData) => {
  const response = await api.post("/users/register", registerData);

  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};
