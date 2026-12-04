import {
  getUserProfile,
  updateUserProfile,
  changeUserPassword,
} from "./services/userService";

import {
  getPreferences,
  updatePreferences,
} from "./services/preferenceService";

import { useEffect, useState } from "react";
import { getDashboard } from "./services/dashboardService";

import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from "./services/expenseService";

import Login from "./Login";
import Register from "./Register";
import { logoutUser } from "./services/authService";

import {
  getIncomes,
  addIncome,
  updateIncome,
  deleteIncome,
} from "./services/incomeService";

import {
  getBudgetsByMonth,
  getBudgetUtilization,
  addBudget,
  updateBudget,
  deleteBudget,
} from "./services/budgetService";

import {
  getSubscriptions,
  getActiveSubscriptions,
  getUpcomingRenewals,
  getSubscriptionSummary,
  addSubscription,
  updateSubscription,
  deleteSubscription,
} from "./services/subscriptionService";

import {
  LayoutDashboard,
  Wallet,
  Receipt,
  PiggyBank,
  CreditCard,
  Settings,
  Bell,
  Search,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Plus,
  Menu,
  CircleDollarSign,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./App.css";




const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

function Dashboard({ onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [expenses, setExpenses] = useState([]);
  const [expensesLoading, setExpensesLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState("2026-10");

const [transactionSearch, setTransactionSearch] = useState("");
const [transactionCategory, setTransactionCategory] = useState("All");

  const [showExpenseModal, setShowExpenseModal] = useState(false);

  const [editingExpenseId, setEditingExpenseId] = useState(null);
const [expenseForm, setExpenseForm] = useState({
  description: "",
  amount: "",
  category: "Food",
  expenseDate: new Date().toISOString().split("T")[0],
});

const [savingExpense, setSavingExpense] = useState(false);
const [expenseError, setExpenseError] = useState("");

const [incomes, setIncomes] = useState([]);
const [incomeLoading, setIncomeLoading] = useState(true);

const [showIncomeModal, setShowIncomeModal] = useState(false);
const [editingIncomeId, setEditingIncomeId] = useState(null);

const [incomeForm, setIncomeForm] = useState({
  source: "Salary",
  description: "",
  amount: "",
  incomeDate: new Date().toISOString().split("T")[0],
});

const [savingIncome, setSavingIncome] = useState(false);
const [incomeError, setIncomeError] = useState("");

// User Profile States
const [userProfile, setUserProfile] = useState({
  id: null,
  name: "",
  email: "",
});

const [profileLoading, setProfileLoading] = useState(true);
const [profileError, setProfileError] = useState("");
const [profileSuccess, setProfileSuccess] = useState("");
const [savingProfile, setSavingProfile] = useState(false);
// Change Password States
const [passwordForm, setPasswordForm] = useState({
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const [passwordError, setPasswordError] = useState("");
const [passwordSuccess, setPasswordSuccess] = useState("");
const [changingPassword, setChangingPassword] = useState(false);

// Password Visibility States
const [showCurrentPassword, setShowCurrentPassword] = useState(false);
const [showNewPassword, setShowNewPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);


// User Preferences
const [preferences, setPreferences] = useState({
  currency: "INR",
  theme: "LIGHT",
  subscriptionReminders: true,
  budgetAlerts: true,
  reminderDaysBefore: 3,
});

const [preferencesLoading, setPreferencesLoading] = useState(true);
const [preferencesSaving, setPreferencesSaving] = useState(false);
const [preferencesError, setPreferencesError] = useState("");
const [preferencesSuccess, setPreferencesSuccess] = useState("");

// Budget states
const [budgets, setBudgets] = useState([]);
const [budgetUtilization, setBudgetUtilization] = useState([]);
const [budgetLoading, setBudgetLoading] = useState(true);
const [budgetError, setBudgetError] = useState("");

const [showBudgetModal, setShowBudgetModal] = useState(false);
const [editingBudgetId, setEditingBudgetId] = useState(null);

const [budgetForm, setBudgetForm] = useState({
  category: "Food",
  amount: "",
  budgetMonth: selectedMonth,
});

const [savingBudget, setSavingBudget] = useState(false);


// Subscription states
const [subscriptions, setSubscriptions] = useState([]);
const [activeSubscriptions, setActiveSubscriptions] = useState([]);
const [upcomingRenewals, setUpcomingRenewals] = useState([]);

const [subscriptionSummary, setSubscriptionSummary] = useState({
  activeSubscriptions: 0,
  monthlySubscriptionCost: 0,
});

const [subscriptionLoading, setSubscriptionLoading] = useState(true);
const [subscriptionError, setSubscriptionError] = useState("");

const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
const [editingSubscriptionId, setEditingSubscriptionId] = useState(null);

const [subscriptionForm, setSubscriptionForm] = useState({
  name: "",
  provider: "",
  amount: "",
  billingCycle: "MONTHLY",
  startDate: "",
  nextRenewalDate: "",
  active: true,
});

const [savingSubscription, setSavingSubscription] = useState(false);


useEffect(() => {
  const fetchIncomes = async () => {
    try {
      setIncomeLoading(true);

      const data = await getIncomes();
      setIncomes(data);
      console.log("Income API response:", data);
    } catch (error) {
      console.error("Unable to fetch incomes:", error);
    } finally {
      setIncomeLoading(false);
    }
  };

  fetchIncomes();
}, []);

  // Fetch dashboard data from Spring Boot backend.
useEffect(() => {
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDashboard(selectedMonth);
      setDashboard(data);
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  fetchDashboard();
}, [selectedMonth]);
  useEffect(() => {
  const fetchExpenses = async () => {
    try {
      setExpensesLoading(true);

      const data = await getExpenses();

      setExpenses(data);
    } catch (err) {
      console.error("Unable to fetch expenses:", err);
    } finally {
      setExpensesLoading(false);
    }
  };

  fetchExpenses();
}, [selectedMonth]);

    // Fetch budgets and utilization for the selected month
useEffect(() => {
  const fetchBudgetData = async () => {
    try {
      setBudgetLoading(true);
      setBudgetError("");

      const [budgetData, utilizationData] = await Promise.all([
        getBudgetsByMonth(selectedMonth),
        getBudgetUtilization(selectedMonth),
      ]);

      setBudgets(budgetData);
      setBudgetUtilization(utilizationData);

      console.log("Budgets:", budgetData);
      console.log("Budget utilization:", utilizationData);
    } catch (error) {
      console.error("Unable to fetch budgets:", error);
      setBudgetError(
        error.response?.data?.message ||
        "Unable to load budget information."
      );
    } finally {
      setBudgetLoading(false);
    }
  };

  fetchBudgetData();
}, [selectedMonth]);


useEffect(() => {
  const fetchSubscriptionData = async () => {
    try {
      setSubscriptionLoading(true);
      setSubscriptionError("");

      const [
        allData,
        activeData,
        upcomingData,
        summaryData,
      ] = await Promise.all([
        getSubscriptions(),
        getActiveSubscriptions(),
        getUpcomingRenewals(7),
        getSubscriptionSummary(),
      ]);

      setSubscriptions(allData);
      setActiveSubscriptions(activeData);
      setUpcomingRenewals(upcomingData);
      setSubscriptionSummary(summaryData);

      console.log("Subscriptions:", allData);
      console.log("Active subscriptions:", activeData);
      console.log("Upcoming renewals:", upcomingData);
      console.log("Subscription summary:", summaryData);

    } catch (error) {
      console.error("Unable to fetch subscriptions:", error);

      setSubscriptionError(
        error.response?.data?.message ||
        "Unable to load subscription information."
      );
    } finally {
      setSubscriptionLoading(false);
    }
  };

  fetchSubscriptionData();
}, []);
    useEffect(() => {
  const fetchUserProfile = async () => {
    try {
      setProfileLoading(true);
      setProfileError("");

      const data = await getUserProfile();

      setUserProfile({
        id: data.id,
        name: data.name,
        email: data.email,
      });
    } catch (error) {
      console.error("Error fetching user profile:", error);

      setProfileError(
        error.response?.data?.message ||
        "Failed to load user profile"
      );
    } finally {
      setProfileLoading(false);
    }
  };

  fetchUserProfile();
}, []);

  // Load user preferences
useEffect(() => {
  const fetchPreferences = async () => {
    try {
      setPreferencesLoading(true);
      setPreferencesError("");

      const data = await getPreferences();

      setPreferences({
        currency: data.currency ?? "INR",
        theme: data.theme ?? "LIGHT",
        subscriptionReminders: data.subscriptionReminders ?? true,
        budgetAlerts: data.budgetAlerts ?? true,
        reminderDaysBefore: data.reminderDaysBefore ?? 3,
      });
    } catch (error) {
      console.error("Error fetching preferences:", error);
      setPreferencesError(
        error.response?.data?.message || "Failed to load preferences"
      );
    } finally {
      setPreferencesLoading(false);
    }
  };

  fetchPreferences();
}, []);

// Apply selected application theme
useEffect(() => {
  document.documentElement.setAttribute(
    "data-theme",
    preferences.theme.toLowerCase()
  );
}, [preferences.theme]);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Transactions", icon: Receipt },
    { name: "Budgets", icon: PiggyBank },
    { name: "Subscriptions", icon: CreditCard },
    { name: "Income", icon: Wallet },
    { name: "Settings", icon: Settings },
  ];

  // Loading state.
  if (loading) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>Loading SpendWise dashboard...</h2>
        <p>Please wait while we fetch your financial data.</p>
      </div>
    );
  }

  // API error state.
  if (error) {
    return (
      <div style={{ padding: "40px", color: "red" }}>
        <h2>Unable to load dashboard</h2>
        <p>{String(error)}</p>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  // Check whether dashboard data exists.
  if (!dashboard) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>No dashboard data available.</h2>
      </div>
    );
  }

  // Summary cards using actual backend data.
  const stats = [
    {
      title: "Total Income",
      value: dashboard.totalIncome,
      change: "Monthly earnings",
      icon: Wallet,
      color: "purple",
      trend: "up",
    },
    {
      title: "Total Expenses",
      value: dashboard.totalExpenses,
      change: "Monthly spending",
      icon: Receipt,
      color: "orange",
      trend: "down",
    },
    {
      title: "Total Savings",
      value: dashboard.savings,
      change: `${dashboard.savingsPercentage}% savings rate`,
      icon: PiggyBank,
      color: "green",
      trend: "up",
    },
    {
      title: "Remaining Budget",
      value: dashboard.remainingBudget,
      change: `Out of ${formatCurrency(dashboard.totalBudget)}`,
      icon: CircleDollarSign,
      color: "blue",
      trend: "up",
    },
  ];

  // Category chart using backend data.
  const categoryColors = [
    "#6366f1",
    "#06b6d4",
    "#f59e0b",
    "#10b981",
    "#ec4899",
    "#8b5cf6",
  ];

  const categoryData = Object.entries(
    dashboard.categoryBreakdown || {}
  ).map(([name, value], index) => ({
    name,
    value: Number(value),
    color: categoryColors[index % categoryColors.length],
  }));

  const monthlyData = [
  {
    month: dashboard.month,
    income: Number(dashboard.totalIncome || 0),
    expenses: Number(dashboard.totalExpenses || 0),
  },
];
  const recentTransactions = [...expenses]
  .filter((expense) =>
    expense.expenseDate?.startsWith(selectedMonth)
  )
  .sort(
    (a, b) =>
      new Date(b.expenseDate) - new Date(a.expenseDate)
  )
  .slice(0, 5);

    // Transactions page filtering
const filteredTransactions = expenses
  .filter((expense) =>
    expense.expenseDate?.startsWith(selectedMonth)
  )
  .filter((expense) =>
    (expense.description || "")
      .toLowerCase()
      .includes(transactionSearch.toLowerCase())
  )
  .filter((expense) =>
    transactionCategory === "All" ||
    expense.category === transactionCategory
  )
  .sort(
    (a, b) =>
      new Date(b.expenseDate) - new Date(a.expenseDate)
  );

const transactionTotal = filteredTransactions.reduce(
  (total, expense) => total + Number(expense.amount || 0),
  0
);

const transactionCategories = [
  ...new Set(expenses.map((expense) => expense.category).filter(Boolean)),
];
  // Dynamic budget calculations.
  const totalExpenses = Number(dashboard.totalExpenses) || 0;
  const totalBudget = Number(dashboard.totalBudget) || 0;

  const budgetPercentage =
    totalBudget > 0
      ? Math.min(100, (totalExpenses / totalBudget) * 100)
      : 0;

  // Subscription information from backend.
  const upcomingRenewal = dashboard.upcomingRenewals?.[0];

  // Alerts from backend.
  const alerts = dashboard.alerts || [];
  const handleAddExpense = async (e) => {
  e.preventDefault();

  try {
    setSavingExpense(true);
    setExpenseError("");

    const expenseData = {
      description: expenseForm.description,
      amount: Number(expenseForm.amount),
      category: expenseForm.category,
      expenseDate: expenseForm.expenseDate,
    };

    await addExpense(expenseData);

    setShowExpenseModal(false);

    setExpenseForm({
      description: "",
      amount: "",
      category: "Food",
      expenseDate: new Date().toISOString().split("T")[0],
    });

    const updatedExpenses = await getExpenses();
    setExpenses(updatedExpenses);

    const updatedDashboard = await getDashboard(selectedMonth);
    setDashboard(updatedDashboard);

  } catch (error) {
    console.error("Unable to add expense:", error);

    setExpenseError(
      error.response?.data?.message ||
      "Unable to save expense. Please try again."
    );
  } finally {
    setSavingExpense(false);
  }
};
    const handleEditExpense = async (e) => {
  e.preventDefault();

  try {
    setSavingExpense(true);
    setExpenseError("");

    const expenseData = {
      description: expenseForm.description,
      amount: Number(expenseForm.amount),
      category: expenseForm.category,
      expenseDate: expenseForm.expenseDate,
    };

    await updateExpense(editingExpenseId, expenseData);

    setShowExpenseModal(false);
    setEditingExpenseId(null);

    const updatedExpenses = await getExpenses();
    setExpenses(updatedExpenses);

    const updatedDashboard = await getDashboard(selectedMonth);
    setDashboard(updatedDashboard);

  } catch (error) {
    console.error("Unable to update expense:", error);

    setExpenseError(
      error.response?.data?.message ||
      "Unable to update expense."
    );
  } finally {
    setSavingExpense(false);
  }
};
    const handleDeleteExpense = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this expense?"
  );

  if (!confirmed) return;

  try {
    await deleteExpense(id);

    const updatedExpenses = await getExpenses();
    setExpenses(updatedExpenses);

    const updatedDashboard = await getDashboard(selectedMonth);
    setDashboard(updatedDashboard);

  } catch (error) {
    console.error("Unable to delete expense:", error);

    alert(
      error.response?.data?.message ||
      "Unable to delete expense. Please try again."
    );
  }
};
    const handleAddIncome = async (e) => {
  e.preventDefault();

  try {
    setSavingIncome(true);
    setIncomeError("");

    const incomeData = {
      source: incomeForm.source,
      description: incomeForm.description,
      amount: Number(incomeForm.amount),
      incomeDate: incomeForm.incomeDate,
    };

    await addIncome(incomeData);

    setShowIncomeModal(false);
    setEditingIncomeId(null);

    setIncomeForm({
      source: "Salary",
      description: "",
      amount: "",
      incomeDate: new Date().toISOString().split("T")[0],
    });

    const updatedIncomes = await getIncomes();
    setIncomes(updatedIncomes);

    const updatedDashboard = await getDashboard(selectedMonth);
    setDashboard(updatedDashboard);

  } catch (error) {
    console.error("Unable to add income:", error);

    setIncomeError(
      error.response?.data?.message ||
      "Unable to save income. Please try again."
    );
  } finally {
    setSavingIncome(false);
  }
};
    const handleEditIncome = async (e) => {
  e.preventDefault();

  try {
    setSavingIncome(true);
    setIncomeError("");

    const incomeData = {
      source: incomeForm.source,
      description: incomeForm.description,
      amount: Number(incomeForm.amount),
      incomeDate: incomeForm.incomeDate,
    };

    await updateIncome(editingIncomeId, incomeData);

    setShowIncomeModal(false);
    setEditingIncomeId(null);

    const updatedIncomes = await getIncomes();
    setIncomes(updatedIncomes);

    const updatedDashboard = await getDashboard(selectedMonth);
    setDashboard(updatedDashboard);

  } catch (error) {
    console.error("Unable to update income:", error);

    setIncomeError(
      error.response?.data?.message ||
      "Unable to update income."
    );
  } finally {
    setSavingIncome(false);
  }
};
    const handleDeleteIncome = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this income?"
  );

  if (!confirmed) return;

  try {
    await deleteIncome(id);

    const updatedIncomes = await getIncomes();
    setIncomes(updatedIncomes);

    const updatedDashboard = await getDashboard(selectedMonth);
    setDashboard(updatedDashboard);

  } catch (error) {
    console.error("Unable to delete income:", error);

    alert(
      error.response?.data?.message ||
      "Unable to delete income."
    );
  }
};

// Refresh budgets and utilization
const refreshBudgetData = async () => {
  const [budgetData, utilizationData] = await Promise.all([
    getBudgetsByMonth(selectedMonth),
    getBudgetUtilization(selectedMonth),
  ]);

  setBudgets(budgetData);
  setBudgetUtilization(utilizationData);
};

// Add or update budget
const handleSaveBudget = async (e) => {
  e.preventDefault();

  try {
    setSavingBudget(true);
    setBudgetError("");

    const budgetData = {
      category: budgetForm.category,
      amount: Number(budgetForm.amount),
      budgetMonth: budgetForm.budgetMonth,
    };

    if (editingBudgetId) {
      await updateBudget(editingBudgetId, budgetData);
    } else {
      await addBudget(budgetData);
    }

    setShowBudgetModal(false);
    setEditingBudgetId(null);

    setBudgetForm({
      category: "Food",
      amount: "",
      budgetMonth: selectedMonth,
    });

    await refreshBudgetData();

    const updatedDashboard = await getDashboard(selectedMonth);
    setDashboard(updatedDashboard);

  } catch (error) {
    console.error("Unable to save budget:", error);

    setBudgetError(
      error.response?.data?.message ||
      "Unable to save budget. Please try again."
    );
  } finally {
    setSavingBudget(false);
  }
};

// Delete budget
const handleDeleteBudget = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this budget?"
  );

  if (!confirmed) return;

  try {
    await deleteBudget(id);

    await refreshBudgetData();

    const updatedDashboard = await getDashboard(selectedMonth);
    setDashboard(updatedDashboard);

  } catch (error) {
    console.error("Unable to delete budget:", error);

    alert(
      error.response?.data?.message ||
      "Unable to delete budget."
    );
  }
};

// Refresh subscription data
const refreshSubscriptionData = async () => {
  const [
    allData,
    activeData,
    upcomingData,
    summaryData,
  ] = await Promise.all([
    getSubscriptions(),
    getActiveSubscriptions(),
    getUpcomingRenewals(7),
    getSubscriptionSummary(),
  ]);

  setSubscriptions(allData);
  setActiveSubscriptions(activeData);
  setUpcomingRenewals(upcomingData);
  setSubscriptionSummary(summaryData);
};

const handleUpdateProfile = async (e) => {
  e.preventDefault();

  try {
    setSavingProfile(true);
    setProfileError("");
    setProfileSuccess("");

    const updatedProfile = await updateUserProfile({
      name: userProfile.name,
    });

    setUserProfile({
      id: updatedProfile.id,
      name: updatedProfile.name,
      email: updatedProfile.email,
    });

    setProfileSuccess("Profile updated successfully!");
  } catch (error) {
    console.error("Profile update error:", error);

    setProfileError(
      error.response?.data?.message ||
      "Failed to update profile"
    );
  } finally {
    setSavingProfile(false);
  }
};

const handleChangePassword = async (e) => {
  e.preventDefault();

  setPasswordError("");
  setPasswordSuccess("");

  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    setPasswordError("New password and confirm password do not match.");
    return;
  }

  if (passwordForm.newPassword.length < 8) {
    setPasswordError("New password must contain at least 8 characters.");
    return;
  }

  try {
    setChangingPassword(true);

    await changeUserPassword({
      currentPassword: passwordForm.currentPassword,
      newPassword: passwordForm.newPassword,
    });

    setPasswordSuccess("Password changed successfully!");

    setPasswordForm({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

  } catch (error) {
    console.error("Password change error:", error);

    setPasswordError(
      error.response?.data?.message ||
      "Failed to change password."
    );
  } finally {
    setChangingPassword(false);
  }
};

  // Save user preferences
const handleUpdatePreferences = async (e) => {
  e.preventDefault();

  try {
    setPreferencesSaving(true);
    setPreferencesError("");
    setPreferencesSuccess("");

    const updated = await updatePreferences(preferences);

    setPreferences({
      currency: updated.currency,
      theme: updated.theme,
      subscriptionReminders: updated.subscriptionReminders,
      budgetAlerts: updated.budgetAlerts,
      reminderDaysBefore: updated.reminderDaysBefore,
    });

    setPreferencesSuccess("Preferences saved successfully!");
  } catch (error) {
    console.error("Error updating preferences:", error);
    setPreferencesError(
      error.response?.data?.message || "Failed to save preferences"
    );
  } finally {
    setPreferencesSaving(false);
  }
};

// Add or update subscription
const handleSaveSubscription = async (e) => {
  e.preventDefault();

  try {
    setSavingSubscription(true);
    setSubscriptionError("");

    const subscriptionData = {
      ...subscriptionForm,
      amount: Number(subscriptionForm.amount),
      active: Boolean(subscriptionForm.active),
    };

    if (editingSubscriptionId) {
      await updateSubscription(
        editingSubscriptionId,
        subscriptionData
      );
    } else {
      await addSubscription(subscriptionData);
    }

    setShowSubscriptionModal(false);
    setEditingSubscriptionId(null);

    setSubscriptionForm({
      name: "",
      provider: "",
      amount: "",
      billingCycle: "MONTHLY",
      startDate: "",
      nextRenewalDate: "",
      active: true,
    });

    await refreshSubscriptionData();

  } catch (error) {
    console.error("Unable to save subscription:", error);

    setSubscriptionError(
      error.response?.data?.message ||
      "Unable to save subscription. Please try again."
    );
  } finally {
    setSavingSubscription(false);
  }
};

// Delete subscription
const handleDeleteSubscription = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this subscription?"
  );

  if (!confirmed) return;

  try {
    await deleteSubscription(id);
    await refreshSubscriptionData();

  } catch (error) {
    console.error("Unable to delete subscription:", error);

    alert(
      error.response?.data?.message ||
      "Unable to delete subscription."
    );
  }
};


    const totalAllocatedBudget = budgets.reduce(
  (total, budget) => total + Number(budget.amount || 0),
  0
);

const totalBudgetSpent = budgetUtilization.reduce(
  (total, item) => total + Number(item.spentAmount || 0),
  0
);

const totalBudgetRemaining = totalAllocatedBudget - totalBudgetSpent;

// Calculate monthly subscription cost
const calculatedMonthlySubscriptionCost = subscriptions
  .filter((subscription) => subscription.active)
  .reduce((total, subscription) => {
    const amount = Number(subscription.amount || 0);

    switch (subscription.billingCycle) {
      case "MONTHLY":
        return total + amount;

      case "QUARTERLY":
        return total + amount / 3;

      case "YEARLY":
        return total + amount / 12;

      default:
        return total;
    }
  }, 0);

// Upcoming renewal count
const upcomingRenewalCount = upcomingRenewals.length;

// Inactive subscription count
const inactiveSubscriptionCount = subscriptions.filter(
  (subscription) => !subscription.active
).length;

    const recentIncomes = [...incomes]
  .filter((income) =>
    income.incomeDate?.startsWith(selectedMonth)
  )
  .sort(
    (a, b) =>
      new Date(b.incomeDate) - new Date(a.incomeDate)
  );
  return (
    <div className="app">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Wallet size={23} />
          </div>
          <span>SpendWise</span>
        </div>

        <p className="nav-label">MENU</p>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <h4>Smart insights</h4>
            <p>
              Understand your spending and make smarter financial decisions.
            </p>
          </div>

         
<div className="profile">
  <div className="avatar">S</div>
  <div>
    <strong>{userProfile.name || "Shiva"}</strong>
    <small>Personal account</small>
  </div>
</div>

<button
  type="button"
  className="logout-button"
  onClick={onLogout}
>
  Logout
</button>

        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={22} />
          </button>

          <div className="page-heading">
            <h1>{activePage}</h1>
            <p>Welcome back! Here's your financial overview.</p>
          </div>

          <div className="topbar-actions">
            <button className="icon-button">
              <Search size={19} />
            </button>

            <button className="icon-button notification">
              <Bell size={19} />
              <span />
            </button>

            <div className="top-avatar">S</div>
          </div>
        </header>

        <section className="content">

  
{/* DASHBOARD PAGE */}
{activePage === "Dashboard" && (
  <>
    {/* Overview Heading */}
    <div className="overview-heading">
      <div>
        <h2>Financial Overview</h2>
        <p>
          Track your money, monitor expenses and grow your savings.
        </p>
      </div>

      <div className="overview-actions">
        <select
          className="month-selector"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          <option value="2026-09">September 2026</option>
          <option value="2026-10">October 2026</option>
          <option value="2026-11">November 2026</option>
          <option value="2026-12">December 2026</option>
          <option value="2027-01">January 2027</option>
        </select>

        <button
          className="primary-button"
          onClick={() => {
            setEditingExpenseId(null);
            setExpenseForm({
              description: "",
              amount: "",
              category: "Food",
              expenseDate: new Date().toISOString().split("T")[0],
            });
            setExpenseError("");
            setShowExpenseModal(true);
          }}
        >
          <Plus size={18} />
          Add transaction
        </button>
      </div>
    </div>

    {/* Summary Cards */}
    <div className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="stat-card" key={stat.title}>
            <div className="stat-top">
              <span>{stat.title}</span>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={20} />
              </div>
            </div>

            <h2>{formatCurrency(stat.value)}</h2>

            <div className="stat-footer">
              {stat.trend === "up" ? (
                <TrendingUp size={15} />
              ) : (
                <TrendingDown size={15} />
              )}
              <span>{stat.change}</span>
            </div>
          </div>
        );
      })}
    </div>

    {/* Charts */}
    <div className="charts-grid">
      <section className="panel income-panel">
        <div className="panel-heading">
          <div>
            <h3>Income vs Expenses</h3>
            <p>Your monthly financial activity</p>
          </div>
          <span className="period-label">
            {dashboard.month?.split("-")[0]}
          </span>
        </div>

        <div className="chart-legend">
          <span><i className="legend-income" /> Income</span>
          <span><i className="legend-expense" /> Expenses</span>
        </div>

        <div className="area-chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>

                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${value / 1000}k`}
              />
              <Tooltip formatter={(value) => formatCurrency(value)} />

              <Area
                type="monotone"
                dataKey="income"
                stroke="#6366f1"
                fill="url(#incomeGradient)"
                strokeWidth={2.5}
              />

              <Area
                type="monotone"
                dataKey="expenses"
                stroke="#06b6d4"
                fill="url(#expenseGradient)"
                strokeWidth={2.5}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel category-panel">
        <div className="panel-heading">
          <div>
            <h3>Spending by Category</h3>
            <p>{selectedMonth} breakdown</p>
          </div>
        </div>

        <div className="pie-chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                nameKey="name"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
              >
                {categoryData.map((item) => (
                  <Cell key={item.name} fill={item.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
            </PieChart>
          </ResponsiveContainer>

          <div className="pie-center">
            <strong>{formatCurrency(dashboard.totalExpenses)}</strong>
            <span>Total spent</span>
          </div>
        </div>

        <div className="category-list">
          {categoryData.map((item) => (
            <div className="category-item" key={item.name}>
              <span>
                <i style={{ background: item.color }} />
                {item.name}
              </span>
              <strong>{formatCurrency(item.value)}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>

    {/* Bottom Section */}
    <div className="bottom-grid">
      <section className="panel transactions-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Transactions</h3>
            <p>Your latest recorded expenses</p>
          </div>

          <button
            className="text-button"
            onClick={() => setActivePage("Transactions")}
          >
            View all <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="transaction-list">
          {expensesLoading ? (
            <p>Loading transactions...</p>
          ) : recentTransactions.length === 0 ? (
            <p>No transactions found.</p>
          ) : (
            recentTransactions.map((transaction) => (
              <div className="transaction-item" key={transaction.id}>
                <div className="transaction-icon">
                  {transaction.category === "Food"
                    ? "🍽️"
                    : transaction.category === "Shopping"
                    ? "🛍️"
                    : "🎬"}
                </div>

                <div className="transaction-info">
                  <strong>
                    {transaction.description || transaction.category}
                  </strong>
                  <span>
                    {transaction.category} · {transaction.expenseDate}
                  </span>
                </div>

                <strong className="transaction-amount">
                  -{formatCurrency(transaction.amount)}
                </strong>

                <div className="transaction-actions">
                  <button
                    className="edit-button"
                    onClick={() => {
                      setEditingExpenseId(transaction.id);
                      setExpenseForm({
                        description: transaction.description || "",
                        amount: String(transaction.amount),
                        category: transaction.category,
                        expenseDate: transaction.expenseDate,
                      });
                      setExpenseError("");
                      setShowExpenseModal(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDeleteExpense(transaction.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="panel budget-panel">
        <div className="panel-heading">
          <div>
            <h3>Budget Overview</h3>
            <p>{selectedMonth}</p>
          </div>
          <PiggyBank size={21} color="#6366f1" />
        </div>

        <div className="budget-total">
          <div>
            <span>Remaining budget</span>
            <h2>{formatCurrency(dashboard.remainingBudget)}</h2>
          </div>

          <span className="budget-percent">
            {budgetPercentage.toFixed(1)}% used
          </span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${budgetPercentage}%` }}
          />
        </div>

        <div className="budget-details">
          <span>
            <i /> Spent <strong>{formatCurrency(totalExpenses)}</strong>
          </span>
          <span>
            Budget <strong>{formatCurrency(totalBudget)}</strong>
          </span>
        </div>

        {alerts.length > 0 && (
          <div className="smart-alert">
            <div className="alert-symbol">!</div>
            <div>
              <strong>{alerts[0]}</strong>
              <p>Check your budget and spending activity.</p>
            </div>
          </div>
        )}

        {upcomingRenewal && (
          <div className="subscription-alert">
            <CreditCard size={19} />
            <div>
              <strong>Upcoming subscription</strong>
              <p>
                {upcomingRenewal.name} ·{" "}
                {formatCurrency(upcomingRenewal.amount)} ·{" "}
                {upcomingRenewal.nextRenewalDate}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>

    <footer className="footer">
      SpendWise · Smart Expense & Subscription Tracker
    </footer>
  </>
)}


{/* TRANSACTIONS PAGE */}
{activePage === "Transactions" && (
  <div className="transactions-page">

    <div className="overview-heading">
      <div>
        <h2>Transaction Management</h2>
        <p>View, search, and manage all your expenses.</p>
      </div>

      <button
        className="primary-button"
        onClick={() => {
          setEditingExpenseId(null);
          setExpenseForm({
            description: "",
            amount: "",
            category: "Food",
            expenseDate: new Date().toISOString().split("T")[0],
          });
          setExpenseError("");
          setShowExpenseModal(true);
        }}
      >
        <Plus size={18} />
        Add Transaction
      </button>
    </div>

    {/* Transaction Summary */}
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-top">
          <span>Total Expenses</span>
          <div className="stat-icon orange">
            <Receipt size={20} />
          </div>
        </div>

        <h2>{formatCurrency(transactionTotal)}</h2>

        <div className="stat-footer">
          <span>Spending in selected month</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Total Transactions</span>
          <div className="stat-icon blue">
            <Wallet size={20} />
          </div>
        </div>

        <h2>{filteredTransactions.length}</h2>

        <div className="stat-footer">
          <span>Recorded expenses</span>
        </div>
      </div>
    </div>

    {/* Search and Filters */}
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>All Transactions</h3>
          <p>Search and filter your expenses.</p>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "24px",
        }}
      >
        <input
          type="text"
          placeholder="Search by description..."
          value={transactionSearch}
          onChange={(e) => setTransactionSearch(e.target.value)}
          style={{
            flex: "2",
            minWidth: "200px",
            padding: "12px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        />

        <select
          value={transactionCategory}
          onChange={(e) => setTransactionCategory(e.target.value)}
          style={{
            flex: "1",
            minWidth: "150px",
            padding: "12px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <option value="All">All Categories</option>

          {transactionCategories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          className="month-selector"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          <option value="2026-09">September 2026</option>
          <option value="2026-10">October 2026</option>
          <option value="2026-11">November 2026</option>
          <option value="2026-12">December 2026</option>
          <option value="2027-01">January 2027</option>
        </select>
      </div>

      {/* Transaction List */}
      <div className="transaction-list">

        {expensesLoading ? (
          <p>Loading transactions...</p>
        ) : filteredTransactions.length === 0 ? (
          <p>No transactions found for the selected filters.</p>
        ) : (
          filteredTransactions.map((transaction) => (
            <div
              className="transaction-item"
              key={transaction.id}
            >
              <div className="transaction-icon">
                {transaction.category === "Food"
                  ? "🍽️"
                  : transaction.category === "Shopping"
                  ? "🛍️"
                  : transaction.category === "Transport"
                  ? "🚗"
                  : transaction.category === "Healthcare"
                  ? "🏥"
                  : "💳"}
              </div>

              <div className="transaction-info">
                <strong>
                  {transaction.description || transaction.category}
                </strong>

                <span>
                  {transaction.category} · {transaction.expenseDate}
                </span>
              </div>

              <strong className="transaction-amount">
                -{formatCurrency(transaction.amount)}
              </strong>

              <div className="transaction-actions">
                <button
                  className="edit-button"
                  onClick={() => {
                    setEditingExpenseId(transaction.id);

                    setExpenseForm({
                      description: transaction.description || "",
                      amount: String(transaction.amount),
                      category: transaction.category,
                      expenseDate: transaction.expenseDate,
                    });

                    setExpenseError("");
                    setShowExpenseModal(true);
                  }}
                >
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => handleDeleteExpense(transaction.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}

      </div>
    </section>

    <footer className="footer">
      SpendWise · Transaction Management
    </footer>

  </div>
)}

{/* BUDGETS PAGE */}
{activePage === "Budgets" && (
  <div className="budgets-page">

    <div className="overview-heading">
      <div>
        <h2>Budget Management</h2>
        <p>Plan your spending and monitor your monthly limits.</p>
      </div>

      <button
        className="primary-button"
        onClick={() => {
          setEditingBudgetId(null);
          setBudgetForm({
            category: "Food",
            amount: "",
            budgetMonth: selectedMonth,
          });
          setBudgetError("");
          setShowBudgetModal(true);
        }}
      >
        <Plus size={18} />
        Add Budget
      </button>
    </div>

    {/* Month selector */}
    <div style={{ marginBottom: "24px" }}>
      <select
        className="month-selector"
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
      >
        <option value="2026-09">September 2026</option>
        <option value="2026-10">October 2026</option>
        <option value="2026-11">November 2026</option>
        <option value="2026-12">December 2026</option>
        <option value="2027-01">January 2027</option>
      </select>
    </div>

    {/* Budget summary */}
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-top">
          <span>Total Budget</span>
          <div className="stat-icon purple">
            <PiggyBank size={20} />
          </div>
        </div>
        <h2>{formatCurrency(totalAllocatedBudget)}</h2>
        <div className="stat-footer">
          <span>Amount allocated</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Total Spent</span>
          <div className="stat-icon orange">
            <TrendingDown size={20} />
          </div>
        </div>
        <h2>{formatCurrency(totalBudgetSpent)}</h2>
        <div className="stat-footer">
          <span>Amount used</span>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Remaining</span>
          <div className="stat-icon green">
            <Wallet size={20} />
          </div>
        </div>
        <h2>{formatCurrency(totalBudgetRemaining)}</h2>
        <div className="stat-footer">
          <span>Available budget</span>
        </div>
      </div>
    </div>

    {/* Category budgets */}
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Category Budgets</h3>
          <p>Your monthly category-wise spending limits.</p>
        </div>
      </div>

      {budgetLoading ? (
        <p>Loading budgets...</p>
      ) : budgetError ? (
        <p className="form-error">{budgetError}</p>
      ) : budgetUtilization.length === 0 ? (
        <p>No budgets found for {selectedMonth}. Add your first budget.</p>
      ) : (
        <div className="budget-category-list">
          {budgetUtilization.map((item) => {
            const percentage = Math.max(
              0,
              Number(item.usagePercentage || 0)
            );

            const statusColor =
              item.status?.toLowerCase().includes("exceed")
                ? "#ef4444"
                : percentage >= 80
                ? "#f59e0b"
                : "#10b981";

            const budget = budgets.find(
              (b) => b.id === item.budgetId
            );

            return (
              <div
                className="panel"
                key={item.budgetId}
                style={{ marginBottom: "16px" }}
              >
                <div className="panel-heading">
                  <div>
                    <h3>{item.category}</h3>
                    <p>
                      Spent: {formatCurrency(item.spentAmount)}
                      {" "} / Budget: {formatCurrency(item.budgetAmount)}
                    </p>
                  </div>

                  <strong style={{ color: statusColor }}>
                    {percentage.toFixed(1)}%
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${Math.min(percentage, 100)}%`,
                      background: statusColor,
                    }}
                  />
                </div>

                <div className="budget-details">
                  <span>
                    Remaining:{" "}
                    <strong>
                      {formatCurrency(item.remainingAmount)}
                    </strong>
                  </span>
                  <span>
                    Status: <strong>{item.status}</strong>
                  </span>
                </div>

                <div className="transaction-actions">
                  <button
                    className="edit-button"
                    disabled={!budget}
                    onClick={() => {
                      setEditingBudgetId(budget.id);
                      setBudgetForm({
                        category: budget.category,
                        amount: String(budget.amount),
                        budgetMonth: budget.budgetMonth,
                      });
                      setBudgetError("");
                      setShowBudgetModal(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDeleteBudget(item.budgetId)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>

    <footer className="footer">
      SpendWise · Budget Management
    </footer>
  </div>
)}


{/* SUBSCRIPTIONS PAGE */}
{activePage === "Subscriptions" && (
  <div className="subscriptions-page">

    <div className="overview-heading">
      <div>
        <h2>Subscription Management</h2>
        <p>Manage recurring payments and upcoming renewals.</p>
      </div>

      <button
        className="primary-button"
        onClick={() => {
          setEditingSubscriptionId(null);
          setSubscriptionForm({
            name: "",
            provider: "",
            amount: "",
            billingCycle: "MONTHLY",
            startDate: "",
            nextRenewalDate: "",
            active: true,
          });
          setSubscriptionError("");
          setShowSubscriptionModal(true);
        }}
      >
        <Plus size={18} />
        Add Subscription
      </button>
    </div>

    {subscriptionLoading ? (
      <p>Loading subscriptions...</p>
    ) : subscriptionError ? (
      <p className="form-error">{subscriptionError}</p>
    ) : (
      <>
        {/* Summary cards */}
        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-top">
              <span>Active Subscriptions</span>
              <div className="stat-icon purple">
                <CreditCard size={20} />
              </div>
            </div>
            <h2>{subscriptionSummary.activeSubscriptions}</h2>
            <div className="stat-footer">
              <span>Currently active</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Monthly Cost</span>
              <div className="stat-icon orange">
                <Wallet size={20} />
              </div>
            </div>
            <h2>
              {formatCurrency(calculatedMonthlySubscriptionCost)}
            </h2>
            <div className="stat-footer">
              <span>Estimated monthly expense</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Upcoming Renewals</span>
              <div className="stat-icon green">
                <Bell size={20} />
              </div>
            </div>
            <h2>{upcomingRenewalCount}</h2>
            <div className="stat-footer">
              <span>Within the next 7 days</span>
            </div>
          </div>

        </div>

        {/* All subscriptions */}
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>All Subscriptions</h3>
              <p>Your recurring payment services.</p>
            </div>
          </div>

          {subscriptions.length === 0 ? (
            <p>No subscriptions found. Add your first subscription.</p>
          ) : (
            <div className="transaction-list">
              {subscriptions.map((item) => (
                <div
                  className="transaction-item"
                  key={item.id}
                >
                  <div className="transaction-info">
                    <div className="transaction-icon">
                      <CreditCard size={20} />
                    </div>

                    <div>
                      <h4>{item.name}</h4>
                      <p>{item.provider || "No provider specified"}</p>
                      <p>
                        {item.billingCycle} · Next renewal:{" "}
                        {item.nextRenewalDate}
                      </p>
                    </div>
                  </div>

                  <div className="transaction-right">
                    <h4>{formatCurrency(item.amount)}</h4>

                    <span className={item.active ? "status-active" : "status-inactive"}>
                      {item.active ? "Active" : "Inactive"}
                    </span>

                    <div className="transaction-actions">
                      <button
                        className="edit-button"
                        onClick={() => {
                          setEditingSubscriptionId(item.id);
                          setSubscriptionForm({
                            name: item.name,
                            provider: item.provider || "",
                            amount: String(item.amount),
                            billingCycle: item.billingCycle,
                            startDate: item.startDate,
                            nextRenewalDate: item.nextRenewalDate,
                            active: item.active,
                          });
                          setSubscriptionError("");
                          setShowSubscriptionModal(true);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() =>
                          handleDeleteSubscription(item.id)
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Upcoming renewals */}
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Upcoming Renewals</h3>
              <p>Subscriptions renewing within the next 7 days.</p>
            </div>
            <Bell size={20} />
          </div>

          {upcomingRenewals.length === 0 ? (
            <p>No upcoming renewals in the next 7 days.</p>
          ) : (
            <div className="transaction-list">
              {upcomingRenewals.map((item) => (
                <div className="transaction-item" key={item.id}>
                  <div className="transaction-info">
                    <div className="transaction-icon">
                      <Bell size={20} />
                    </div>
                    <div>
                      <h4>{item.name}</h4>
                      <p>Renewal date: {item.nextRenewalDate}</p>
                    </div>
                  </div>

                  <div className="transaction-right">
                    <h4>{formatCurrency(item.amount)}</h4>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </>
    )}

    <footer className="footer">
      SpendWise · Subscription Management
    </footer>
  </div>
)}


  {/* INCOME PAGE */}
  {activePage === "Income" && (
    <div className="income-page">

      <div className="overview-heading">
        <div>
          <h2>Income Management</h2>
          <p>Track, manage and monitor all your income.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setEditingIncomeId(null);
            setIncomeForm({
              source: "Salary",
              description: "",
              amount: "",
              incomeDate: new Date().toISOString().split("T")[0],
            });
            setIncomeError("");
            setShowIncomeModal(true);
          }}
        >
          <Plus size={18} />
          Add Income
        </button>
      </div>

      {/* Income Summary */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-top">
            <span>Total Income</span>
            <div className="stat-icon green">
              <Wallet size={20} />
            </div>
          </div>

          <h2>
            {formatCurrency(
              recentIncomes.reduce(
                (total, income) => total + Number(income.amount || 0),
                0
              )
            )}
          </h2>

          <div className="stat-footer">
            <span>Income for selected month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>Income Records</span>
            <div className="stat-icon blue">
              <Receipt size={20} />
            </div>
          </div>

          <h2>{recentIncomes.length}</h2>

          <div className="stat-footer">
            <span>Total recorded entries</span>
          </div>
        </div>
      </div>

      {/* Income History */}
      <section className="panel income-history-panel">

        <div className="panel-heading">
          <div>
            <h3>Income History</h3>
            <p>Your recorded income transactions</p>
          </div>

          <select
            className="month-selector"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="2026-09">September 2026</option>
            <option value="2026-10">October 2026</option>
            <option value="2026-11">November 2026</option>
            <option value="2026-12">December 2026</option>
            <option value="2027-01">January 2027</option>
          </select>
        </div>

        <div className="income-list">

          {incomeLoading ? (
            <p>Loading income records...</p>
          ) : recentIncomes.length === 0 ? (
            <p>No income records found for this month.</p>
          ) : (
            recentIncomes.map((income) => (
              <div className="transaction-item" key={income.id}>

                <div className="transaction-icon">
                  💰
                </div>

                <div className="transaction-info">
                  <strong>{income.description || income.source}</strong>

                  <span>
                    {income.source} · {income.incomeDate}
                  </span>
                </div>

                <strong className="income-amount">
                  +{formatCurrency(income.amount)}
                </strong>

                <div className="transaction-actions">

                  <button
                    className="edit-button"
                    onClick={() => {
                      setEditingIncomeId(income.id);

                      setIncomeForm({
                        source: income.source || "Salary",
                        description: income.description || "",
                        amount: String(income.amount),
                        incomeDate: income.incomeDate,
                      });

                      setIncomeError("");
                      setShowIncomeModal(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => handleDeleteIncome(income.id)}
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))
          )}

        </div>
      </section>

      <footer className="footer">
        SpendWise · Income Management
      </footer>

    </div>
  )}


{/* SETTINGS PAGE */}
{activePage === "Settings" && (
  <div className="settings-page">

    <div className="overview-heading">
      <div>
        <h2>Account Settings</h2>
        <p>Manage your profile and account security.</p>
      </div>
    </div>

    {/* Profile Settings */}
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Personal Information</h3>
          <p>Update your account details.</p>
        </div>
      </div>

      {profileLoading ? (
        <p>Loading profile...</p>
      ) : (
        <form onSubmit={handleUpdateProfile}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={userProfile.name}
              onChange={(e) =>
                setUserProfile({
                  ...userProfile,
                  name: e.target.value,
                })
              }
              required
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={userProfile.email}
              disabled
            />
          </div>

          {profileError && (
            <p className="form-error">{profileError}</p>
          )}

          {profileSuccess && (
            <p className="form-success">{profileSuccess}</p>
          )}

          <button
            type="submit"
            className="primary-button"
            disabled={savingProfile}
          >
            {savingProfile ? "Saving..." : "Save Profile"}
          </button>

        </form>
      )}
    </section>

    {/* Password Settings */}
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Change Password</h3>
          <p>Keep your account secure with a strong password.</p>
        </div>
      </div>

      <form onSubmit={handleChangePassword}>

        <div className="form-group">
          <label>Current Password</label>
          <input
            type={showCurrentPassword ? "text" : "password"}
            value={passwordForm.currentPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                currentPassword: e.target.value,
              })
            }
            required
          />
          <button
  type="button"
  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
  className="password-toggle"
>
  {showCurrentPassword ? "Hide" : "Show"}
</button>
        </div>

        <div className="form-group">
          <label>New Password</label>
          <input
            type={showNewPassword ? "text" : "password"}
            value={passwordForm.newPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                newPassword: e.target.value,
              })
            }
            minLength={8}
            required
          />
          <button
  type="button"
  onClick={() => setShowNewPassword(!showNewPassword)}
  className="password-toggle"
>
  {showNewPassword ? "Hide" : "Show"}
</button>
        </div>

        <div className="form-group">
          <label>Confirm New Password</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={passwordForm.confirmPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                confirmPassword: e.target.value,
              })
            }
            minLength={8}
            required
          />
          <button
  type="button"
  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
  className="password-toggle"
>
  {showConfirmPassword ? "Hide" : "Show"}
</button>
        </div>

        {passwordError && (
          <p className="form-error">{passwordError}</p>
        )}

        {passwordSuccess && (
          <p className="form-success">{passwordSuccess}</p>
        )}

        <button
          type="submit"
          className="primary-button"
          disabled={changingPassword}
        >
          {changingPassword ? "Changing..." : "Update Password"}
        </button>

      </form>
    </section>

    {/* USER PREFERENCES */}
<section className="panel preferences-panel">
  <div className="panel-heading">
    <div>
      <h3>User Preferences</h3>
      <p>Customize your SpendWise experience</p>
    </div>
  </div>

  {preferencesLoading ? (
    <p>Loading preferences...</p>
  ) : (
    <form onSubmit={handleUpdatePreferences}>
      {preferencesError && (
        <p className="error-message">{preferencesError}</p>
      )}

      {preferencesSuccess && (
        <p className="success-message">{preferencesSuccess}</p>
      )}

      <div className="form-group">
        <label>Currency</label>
        <select
          value={preferences.currency}
          onChange={(e) =>
            setPreferences({ ...preferences, currency: e.target.value })
          }
        >
          <option value="INR">INR (₹) - Indian Rupee</option>
          <option value="USD">USD ($) - US Dollar</option>
          <option value="EUR">EUR (€) - Euro</option>
        </select>
      </div>

      <div className="form-group">
        <label>Application Theme</label>
        <select
          value={preferences.theme}
          onChange={(e) =>
            setPreferences({ ...preferences, theme: e.target.value })
          }
        >
          <option value="LIGHT">Light</option>
          <option value="DARK">Dark</option>
        </select>
      </div>

      <div className="form-group preference-toggle">
        <label>
          <input
            type="checkbox"
            checked={preferences.subscriptionReminders}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                subscriptionReminders: e.target.checked,
              })
            }
          />
          Enable subscription reminders
        </label>
      </div>

      <div className="form-group preference-toggle">
        <label>
          <input
            type="checkbox"
            checked={preferences.budgetAlerts}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                budgetAlerts: e.target.checked,
              })
            }
          />
          Enable budget alerts
        </label>
      </div>

      <div className="form-group">
        <label>Remind me before renewal (days)</label>
        <input
          type="number"
          min="1"
          max="30"
          value={preferences.reminderDaysBefore}
          onChange={(e) =>
            setPreferences({
              ...preferences,
              reminderDaysBefore: Number(e.target.value),
            })
          }
        />
      </div>

      <button type="submit" disabled={preferencesSaving}>
        {preferencesSaving ? "Saving..." : "Save Preferences"}
      </button>
    </form>
  )}
</section>

        {/* ACCOUNT INFORMATION */}
<section className="panel account-info-panel">
  <div className="panel-heading">
    <div>
      <h3>Account Information</h3>
      <p>Your registered account details.</p>
    </div>
  </div>

  <div className="account-info-item">
    <span>Account ID</span>
    <strong>{userProfile.id ?? "Loading..."}</strong>
  </div>

  <div className="account-info-item">
    <span>Full Name</span>
    <strong>{userProfile.name || "Not available"}</strong>
  </div>

  <div className="account-info-item">
    <span>Email Address</span>
    <strong>{userProfile.email || "Not available"}</strong>
  </div>

  <div className="account-info-item">
    <span>Account Status</span>
    <strong className="account-active">Active</strong>
  </div>
</section>

    <footer className="footer">
      SpendWise · Account Settings
    </footer>

  </div>
)}


</section>
        
      </main>
      {/* Add Expense Modal */}
{showExpenseModal && (
  <div className="modal-overlay">
    <div className="expense-modal">
      <div className="modal-header">
        <div>
          <h2>
  {editingExpenseId ? "Edit Expense" : "Add New Expense"}
</h2>
          <p>Enter your transaction details.</p>
        </div>

        <button
  type="button"
  className="modal-close"
  onClick={() => {
    setShowExpenseModal(false);
    setEditingExpenseId(null);
    setExpenseError("");
  }}
>
  ×
</button>
      </div>

      <form
  onSubmit={
    editingExpenseId
      ? handleEditExpense
      : handleAddExpense
  }
>
        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            placeholder="e.g. Grocery shopping"
            value={expenseForm.description}
            onChange={(e) =>
              setExpenseForm({
                ...expenseForm,
                description: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={expenseForm.amount}
            onChange={(e) =>
              setExpenseForm({
                ...expenseForm,
                amount: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={expenseForm.category}
            onChange={(e) =>
              setExpenseForm({
                ...expenseForm,
                category: e.target.value,
              })
            }
          >
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Transport">Transport</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Education">Education</option>
            <option value="Utilities">Utilities</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Expense Date</label>
          <input
            type="date"
            value={expenseForm.expenseDate}
            onChange={(e) =>
              setExpenseForm({
                ...expenseForm,
                expenseDate: e.target.value,
              })
            }
            required
          />
        </div>

        {expenseError && (
          <p className="form-error">{expenseError}</p>
        )}

        <div className="modal-actions">
          <button
  type="button"
  className="cancel-button"
  onClick={() => {
    setShowExpenseModal(false);
    setEditingExpenseId(null);
    setExpenseError("");
  }}
>
  Cancel
</button>

          <button
            type="submit"
            className="primary-button"
            disabled={savingExpense}
          >
            {savingExpense
  ? "Saving..."
  : editingExpenseId
  ? "Update Expense"
  : "Save Expense"}
          </button>
        </div>
      </form>
    </div>
  </div>
)}

{/* ADD / EDIT BUDGET MODAL */}
{showBudgetModal && (
  <div className="modal-overlay">
    <div className="expense-modal">

      <div className="modal-header">
        <div>
          <h2>
            {editingBudgetId ? "Edit Budget" : "Create Budget"}
          </h2>
          <p>Set your monthly spending limit.</p>
        </div>

        <button
          type="button"
          className="modal-close"
          onClick={() => {
            setShowBudgetModal(false);
            setEditingBudgetId(null);
            setBudgetError("");
          }}
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSaveBudget}>

        <div className="form-group">
          <label>Category</label>
          <select
            value={budgetForm.category}
            onChange={(e) =>
              setBudgetForm({
                ...budgetForm,
                category: e.target.value,
              })
            }
            required
          >
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Transport">Transport</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Education">Education</option>
            <option value="Utilities">Utilities</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Budget Amount (₹)</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Enter budget amount"
            value={budgetForm.amount}
            onChange={(e) =>
              setBudgetForm({
                ...budgetForm,
                amount: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Budget Month</label>
          <input
            type="month"
            value={budgetForm.budgetMonth}
            onChange={(e) =>
              setBudgetForm({
                ...budgetForm,
                budgetMonth: e.target.value,
              })
            }
            required
          />
        </div>

        {budgetError && (
          <p className="form-error">{budgetError}</p>
        )}

        <div className="modal-actions">
          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              setShowBudgetModal(false);
              setEditingBudgetId(null);
              setBudgetError("");
            }}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={savingBudget}
          >
            {savingBudget
              ? "Saving..."
              : editingBudgetId
              ? "Update Budget"
              : "Save Budget"}
          </button>
        </div>

      </form>
    </div>
  </div>
)}


{/* ADD / EDIT SUBSCRIPTION MODAL */}
{showSubscriptionModal && (
  <div className="modal-overlay">
    <div className="expense-modal">

      <div className="modal-header">
        <div>
          <h2>
            {editingSubscriptionId
              ? "Edit Subscription"
              : "Add Subscription"}
          </h2>
          <p>Manage your recurring payment details.</p>
        </div>

        <button
          type="button"
          className="modal-close"
          onClick={() => {
            setShowSubscriptionModal(false);
            setEditingSubscriptionId(null);
            setSubscriptionError("");
          }}
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSaveSubscription}>

        <div className="form-group">
          <label>Subscription Name</label>
          <input
            type="text"
            placeholder="Example: Netflix"
            value={subscriptionForm.name}
            onChange={(e) =>
              setSubscriptionForm({
                ...subscriptionForm,
                name: e.target.value,
              })
            }
            required
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label>Provider</label>
          <input
            type="text"
            placeholder="Example: Netflix India"
            value={subscriptionForm.provider}
            onChange={(e) =>
              setSubscriptionForm({
                ...subscriptionForm,
                provider: e.target.value,
              })
            }
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={subscriptionForm.amount}
            onChange={(e) =>
              setSubscriptionForm({
                ...subscriptionForm,
                amount: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Billing Cycle</label>
          <select
            value={subscriptionForm.billingCycle}
            onChange={(e) =>
              setSubscriptionForm({
                ...subscriptionForm,
                billingCycle: e.target.value,
              })
            }
            required
          >
            <option value="MONTHLY">Monthly</option>
            <option value="QUARTERLY">Quarterly</option>
            <option value="YEARLY">Yearly</option>
          </select>
        </div>

        <div className="form-group">
          <label>Start Date</label>
          <input
            type="date"
            value={subscriptionForm.startDate}
            onChange={(e) =>
              setSubscriptionForm({
                ...subscriptionForm,
                startDate: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Next Renewal Date</label>
          <input
            type="date"
            value={subscriptionForm.nextRenewalDate}
            onChange={(e) =>
              setSubscriptionForm({
                ...subscriptionForm,
                nextRenewalDate: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={subscriptionForm.active}
              onChange={(e) =>
                setSubscriptionForm({
                  ...subscriptionForm,
                  active: e.target.checked,
                })
              }
            />
            {" "}Active subscription
          </label>
        </div>

        {subscriptionError && (
          <p className="form-error">{subscriptionError}</p>
        )}

        <div className="modal-actions">

          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              setShowSubscriptionModal(false);
              setEditingSubscriptionId(null);
              setSubscriptionError("");
            }}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={savingSubscription}
          >
            {savingSubscription
              ? "Saving..."
              : editingSubscriptionId
              ? "Update Subscription"
              : "Save Subscription"}
          </button>

        </div>

      </form>
    </div>
  </div>
)}


    {/* ADD / EDIT INCOME MODAL */}
{showIncomeModal && (
  <div className="modal-overlay">

    <div className="expense-modal">

      <div className="modal-header">
        <div>
          <h2>
            {editingIncomeId ? "Edit Income" : "Add New Income"}
          </h2>

          <p>Enter your income details.</p>
        </div>

        <button
          type="button"
          className="modal-close"
          onClick={() => {
            setShowIncomeModal(false);
            setEditingIncomeId(null);
            setIncomeError("");
          }}
        >
          ×
        </button>
      </div>

      <form
        onSubmit={
          editingIncomeId
            ? handleEditIncome
            : handleAddIncome
        }
      >

        <div className="form-group">
          <label>Income Source</label>

          <select
            value={incomeForm.source}
            onChange={(e) =>
              setIncomeForm({
                ...incomeForm,
                source: e.target.value,
              })
            }
            required
          >
            <option value="Salary">Salary</option>
            <option value="Freelance">Freelance</option>
            <option value="Business">Business</option>
            <option value="Investment">Investment</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>

          <input
            type="text"
            placeholder="e.g. November salary"
            value={incomeForm.description}
            onChange={(e) =>
              setIncomeForm({
                ...incomeForm,
                description: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>

          <input
            type="number"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            value={incomeForm.amount}
            onChange={(e) =>
              setIncomeForm({
                ...incomeForm,
                amount: e.target.value,
              })
            }
            required
          />
        </div>

        <div className="form-group">
          <label>Income Date</label>

          <input
            type="date"
            value={incomeForm.incomeDate}
            onChange={(e) =>
              setIncomeForm({
                ...incomeForm,
                incomeDate: e.target.value,
              })
            }
            required
          />
        </div>

        {incomeError && (
          <p className="form-error">{incomeError}</p>
        )}

        <div className="modal-actions">

          <button
            type="button"
            className="cancel-button"
            onClick={() => {
              setShowIncomeModal(false);
              setEditingIncomeId(null);
              setIncomeError("");
            }}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="primary-button"
            disabled={savingIncome}
          >
            {savingIncome
              ? "Saving..."
              : editingIncomeId
              ? "Update Income"
              : "Save Income"}
          </button>

        </div>

      </form>

    </div>
  </div>
)}
    </div>
  );

}

// Main App - Authentication Controller

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(localStorage.getItem("token"))
  );

  const [isRegistering, setIsRegistering] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsRegistering(false);
  };

  const handleLogout = () => {
    logoutUser();
    setIsAuthenticated(false);
    setIsRegistering(false);
  };

  if (isAuthenticated) {
    return <Dashboard onLogout={handleLogout} />;
  }

  if (isRegistering) {
    return (
      <Register
        onGoToLogin={() => setIsRegistering(false)}
      />
    );
  }

  return (
    <Login
      onLoginSuccess={handleLoginSuccess}
      onGoToRegister={() => setIsRegistering(true)}
    />
  );
}

export default App;


