import React, { useContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useAuth } from "./authContext";

const BASE_URL = "http://localhost:5001/api/v1/";
const GlobalContext = React.createContext();

export const GlobalProvider = ({ children }) => {
  const { user, registerClearData } = useAuth();

  const [incomes,  setIncomes]  = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [error,    setError]    = useState(null);
  const [loading,  setLoading]  = useState(false);

  // Build auth header from the current user's token
  const authHeader = useCallback(() => {
    return user?.token ? { Authorization: `Bearer ${user.token}` } : {};
  }, [user]);

  // Register reset callback — called by authContext on logout
  // Wipes all in-memory state so no data leaks between users
  useEffect(() => {
    registerClearData(() => {
      setIncomes([]);
      setExpenses([]);
      setError(null);
    });
  }, [registerClearData]);

  // Auto-load data when a user logs in; clear when logged out
  useEffect(() => {
    if (user) {
      getIncomes();
      getExpenses();
    } else {
      setIncomes([]);
      setExpenses([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id]); // re-runs only when a different user logs in

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  /* ── Income ── */
  const addIncome = async (income) => {
    setLoading(true);
    try {
      await axios.post(
        `${BASE_URL}add-income`,
        { ...income, amount: parseFloat(income.amount) },
        { headers: authHeader() }
      );
      await getIncomes();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add income");
    } finally {
      setLoading(false);
    }
  };

  const getIncomes = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}get-incomes`, { headers: authHeader() });
      setIncomes(data);
    } catch (err) {
      setError("Failed to fetch incomes");
    }
  };

  const deleteIncome = async (id) => {
    try {
      await axios.delete(`${BASE_URL}delete-income/${id}`, { headers: authHeader() });
      await getIncomes();
    } catch (err) {
      setError("Failed to delete income");
    }
  };

  const totalIncome = () => incomes.reduce((sum, i) => sum + i.amount, 0);

  /* ── Expense ── */
  const addExpense = async (expense) => {
    setLoading(true);
    try {
      await axios.post(
        `${BASE_URL}add-expense`,
        { ...expense, amount: parseFloat(expense.amount) },
        { headers: authHeader() }
      );
      await getExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add expense");
    } finally {
      setLoading(false);
    }
  };

  const getExpenses = async () => {
    try {
      const { data } = await axios.get(`${BASE_URL}get-expenses`, { headers: authHeader() });
      setExpenses(data);
    } catch (err) {
      setError("Failed to fetch expenses");
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${BASE_URL}delete-expense/${id}`, { headers: authHeader() });
      await getExpenses();
    } catch (err) {
      setError("Failed to delete expense");
    }
  };

  const totalExpenses = () => expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalBalance  = () => totalIncome() - totalExpenses();

  const transactionHistory = () => {
    const history = [...incomes, ...expenses];
    history.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return history.slice(0, 5);
  };

  return (
    <GlobalContext.Provider
      value={{
        addIncome, getIncomes, incomes, deleteIncome, totalIncome,
        addExpense, getExpenses, expenses, deleteExpense, totalExpenses,
        totalBalance, transactionHistory, formatINR,
        error, setError, loading,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
