
import api from "../api/axiosConfig";

// Get all budgets
export const getBudgets = async () => {
  const response = await api.get("/budgets");
  return response.data;
};

// Get budgets for a selected month
export const getBudgetsByMonth = async (month) => {
  const response = await api.get("/budgets/month", {
    params: { month },
  });
  return response.data;
};

// Get budget utilization for a selected month
export const getBudgetUtilization = async (month) => {
  const response = await api.get("/budgets/utilization", {
    params: { month },
  });
  return response.data;
};

// Create a new budget
export const addBudget = async (budgetData) => {
  const response = await api.post("/budgets", budgetData);
  return response.data;
};

// Update an existing budget
export const updateBudget = async (id, budgetData) => {
  const response = await api.put(`/budgets/${id}`, budgetData);
  return response.data;
};

// Delete an existing budget
export const deleteBudget = async (id) => {
  const response = await api.delete(`/budgets/${id}`);
  return response.data;
};
