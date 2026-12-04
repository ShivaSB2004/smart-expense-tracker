
import api from "../api/axiosConfig";

export const getExpenses = async () => {
  try {
    const response = await api.get("/expenses");

    console.log("Expenses API response:", response.data);

    return response.data;
  } catch (error) {
    console.error(
      "Expenses API error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

export const addExpense = async (expenseData) => {
  try {
    const response = await api.post("/expenses", expenseData);
    return response.data;
  } catch (error) {
    console.error(
      "Add expense error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const updateExpense = async (id, expenseData) => {
  const response = await api.put(`/expenses/${id}`, expenseData);
  return response.data;
};

export const deleteExpense = async (id) => {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
};
