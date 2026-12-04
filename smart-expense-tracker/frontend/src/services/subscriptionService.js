
import api from "../api/axiosConfig";

// Get all subscriptions
export const getSubscriptions = async () => {
  const response = await api.get("/subscriptions");
  return response.data;
};

// Get active subscriptions
export const getActiveSubscriptions = async () => {
  const response = await api.get("/subscriptions/active");
  return response.data;
};

// Get upcoming renewals
export const getUpcomingRenewals = async (days = 7) => {
  const response = await api.get("/subscriptions/upcoming", {
    params: { days },
  });
  return response.data;
};

// Get subscription summary
export const getSubscriptionSummary = async () => {
  const response = await api.get("/subscriptions/summary");
  return response.data;
};

// Create subscription
export const addSubscription = async (subscriptionData) => {
  const response = await api.post("/subscriptions", subscriptionData);
  return response.data;
};

// Update subscription
export const updateSubscription = async (id, subscriptionData) => {
  const response = await api.put(
    `/subscriptions/${id}`,
    subscriptionData
  );
  return response.data;
};

// Delete subscription
export const deleteSubscription = async (id) => {
  const response = await api.delete(`/subscriptions/${id}`);
  return response.data;
};
