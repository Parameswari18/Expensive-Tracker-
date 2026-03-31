import React, { useState } from "react";
import styled from "styled-components";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { FaPlus } from "react-icons/fa";

const INCOME_CATEGORIES = [
  { value: "salary", label: "💼 Salary" },
  { value: "freelancing", label: "💻 Freelancing" },
  { value: "investments", label: "📈 Investments" },
  { value: "stocks", label: "📊 Stocks" },
  { value: "mutual_funds", label: "🏦 Mutual Funds" },
  { value: "rental", label: "🏠 Rental Income" },
  { value: "business", label: "🏪 Business" },
  { value: "agriculture", label: "🌾 Agriculture" },
  { value: "pension", label: "👴 Pension" },
  { value: "gift", label: "🎁 Gift" },
  { value: "other", label: "✨ Other" },
];

const EXPENSE_CATEGORIES = [
  { value: "housing", label: "🏠 Housing / Rent" },
  { value: "food", label: "🍱 Food & Groceries" },
  { value: "transport", label: "🚗 Transport" },
  { value: "education", label: "📚 Education" },
  { value: "medical", label: "🏥 Medical" },
  { value: "entertainment", label: "🎬 Entertainment" },
  { value: "clothing", label: "👗 Clothing" },
  { value: "utilities", label: "⚡ Utilities" },
  { value: "emi", label: "🏦 EMI / Loan" },
  { value: "insurance", label: "🛡️ Insurance" },
  { value: "shopping", label: "🛒 Shopping" },
  { value: "travel", label: "✈️ Travel" },
  { value: "other", label: "✨ Other" },
];

const defaultState = { title: "", amount: "", date: "", category: "", description: "" };

function TransactionForm({ type, onSubmit, error, setError, loading }) {
  const [form, setForm] = useState(defaultState);
  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleChange = (name) => (e) => {
    setForm({ ...form, [name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(defaultState);
  };

  return (
    <FormStyled onSubmit={handleSubmit}>
      {error && <div className="error-msg">{error}</div>}

      <div className="field">
        <label>Title</label>
        <input
          type="text"
          placeholder={type === "income" ? "e.g. Monthly Salary" : "e.g. Grocery Shopping"}
          value={form.title}
          onChange={handleChange("title")}
          required
        />
      </div>

      <div className="row">
        <div className="field">
          <label>Amount (₹)</label>
          <div className="amount-input">
            <span className="rupee">₹</span>
            <input
              type="number"
              placeholder="0"
              value={form.amount}
              onChange={handleChange("amount")}
              min="1"
              required
            />
          </div>
        </div>
        <div className="field">
          <label>Date</label>
          <DatePicker
            placeholderText="Select date"
            selected={form.date}
            dateFormat="dd/MM/yyyy"
            onChange={(date) => setForm({ ...form, date })}
            maxDate={new Date()}
            required
          />
        </div>
      </div>

      <div className="field">
        <label>Category</label>
        <select value={form.category} onChange={handleChange("category")} required>
          <option value="" disabled>Select category</option>
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>{cat.label}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Description</label>
        <textarea
          placeholder="Add a note..."
          value={form.description}
          onChange={handleChange("description")}
          rows={3}
          required
        />
      </div>

      <button type="submit" className={`submit-btn ${type}`} disabled={loading}>
        <FaPlus />
        {loading ? "Adding..." : `Add ${type === "income" ? "Income" : "Expense"}`}
      </button>
    </FormStyled>
  );
}

const FormStyled = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .error-msg {
    background: rgba(231, 76, 60, 0.15);
    border: 1px solid rgba(231, 76, 60, 0.3);
    color: #e74c3c;
    padding: 0.75rem 1rem;
    border-radius: var(--radius-sm);
    font-size: 0.85rem;
  }

  .row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;

    label {
      font-size: 0.78rem;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.8px;
      font-weight: 500;
    }

    input, select, textarea {
      background: var(--bg-secondary);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-sm);
      padding: 0.7rem 0.9rem;
      color: var(--text-primary);
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s;
      width: 100%;

      &:focus {
        border-color: var(--accent-gold);
      }
      &::placeholder {
        color: var(--text-muted);
      }
    }

    select option {
      background: var(--bg-card);
      color: var(--text-primary);
    }

    textarea {
      resize: none;
    }

    .amount-input {
      position: relative;
      .rupee {
        position: absolute;
        left: 0.9rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--accent-gold);
        font-weight: 600;
        font-size: 1rem;
      }
      input {
        padding-left: 2rem;
      }
    }

    .react-datepicker-wrapper {
      width: 100%;
      input {
        width: 100%;
        cursor: pointer;
      }
    }
    .react-datepicker {
      background: var(--bg-card);
      border: 1px solid var(--border);
      font-family: var(--font-body);
      color: var(--text-primary);
    }
    .react-datepicker__header {
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border);
    }
    .react-datepicker__current-month,
    .react-datepicker__day-name,
    .react-datepicker__day {
      color: var(--text-primary);
    }
    .react-datepicker__day:hover {
      background: rgba(245,200,66,0.2);
    }
    .react-datepicker__day--selected {
      background: var(--accent-gold);
      color: #0f0f14;
    }
  }

  .submit-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.85rem;
    border-radius: var(--radius-sm);
    border: none;
    cursor: pointer;
    font-size: 0.95rem;
    font-weight: 600;
    font-family: var(--font-body);
    transition: opacity 0.2s, transform 0.1s;
    margin-top: 0.3rem;

    &:active { transform: scale(0.98); }
    &:disabled { opacity: 0.6; cursor: not-allowed; }

    &.income {
      background: var(--accent-green);
      color: #fff;
    }
    &.expense {
      background: var(--accent-red);
      color: #fff;
    }
  }
`;

export default TransactionForm;
