import api from "../api/axiosConfig";

export const getIncomes = async () => {
  const response = await api.get("/incomes");
  return response.data;
};

export const addIncome = async (incomeData) => {
  const response = await api.post("/incomes", incomeData);
  return response.data;
};

export const updateIncome = async (id, incomeData) => {
  const response = await api.put(`/incomes/${id}`, incomeData);
  return response.data;
};

export const deleteIncome = async (id) => {
  const response = await api.delete(`/incomes/${id}`);
  return response.data;
};