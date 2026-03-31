import React, { useEffect, useState } from "react";
import styled from "styled-components";
import moment from "moment";
import { useGlobalContext } from "../../context/globalContext";
import TransactionItem from "../Form/TransactionItem";

function History() {
  const { incomes, getIncomes, expenses, getExpenses, formatINR, totalIncome, totalExpenses, totalBalance } =
    useGlobalContext();
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    getIncomes();
    getExpenses();
  }, []);

  const allTransactions = [...incomes, ...expenses];

  const filtered = allTransactions.filter((t) => {
    if (filter === "income") return t.type === "income";
    if (filter === "expense") return t.type === "expense";
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
    if (sortBy === "highest") return b.amount - a.amount;
    if (sortBy === "lowest") return a.amount - b.amount;
    return 0;
  });

  // Group by month
  const grouped = sorted.reduce((acc, txn) => {
    const key = moment(txn.date).format("MMMM YYYY");
    if (!acc[key]) acc[key] = [];
    acc[key].push(txn);
    return acc;
  }, {});

  const balance = totalBalance();

  return (
    <HistoryStyled>
      <div className="page-header">
        <div>
          <h2>Transaction History</h2>
          <p>{allTransactions.length} total transactions</p>
        </div>
        <div className="summary-pills">
          <span className="pill green">Income: {formatINR(totalIncome())}</span>
          <span className="pill red">Spent: {formatINR(totalExpenses())}</span>
          <span className={`pill ${balance >= 0 ? "gold" : "red"}`}>
            Balance: {formatINR(balance)}
          </span>
        </div>
      </div>

      <div className="controls">
        <div className="filter-tabs">
          {["all", "income", "expense"].map((f) => (
            <button
              key={f}
              className={filter === f ? "active" : ""}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="highest">Highest Amount</option>
          <option value="lowest">Lowest Amount</option>
        </select>
      </div>

      {sorted.length === 0 ? (
        <div className="empty">No transactions found.</div>
      ) : (
        <div className="grouped-list">
          {Object.entries(grouped).map(([month, txns]) => {
            const monthTotal = txns.reduce(
              (sum, t) => sum + (t.type === "income" ? t.amount : -t.amount),
              0
            );
            return (
              <div className="month-group" key={month}>
                <div className="month-header">
                  <span className="month-label">{month}</span>
                  <span className={`month-total ${monthTotal >= 0 ? "green" : "red"}`}>
                    {monthTotal >= 0 ? "+" : ""}{formatINR(monthTotal)}
                  </span>
                </div>
                <ul>
                  {txns.map((txn) => (
                    <li key={txn._id}>
                      <TransactionItem
                        item={txn}
                        type={txn.type}
                        onDelete={() => {}}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </HistoryStyled>
  );
}

const HistoryStyled = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;

    h2 {
      font-family: var(--font-display);
      font-size: 1.8rem;
      color: var(--text-primary);
    }
    p { color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.2rem; }

    .summary-pills {
      display: flex;
      gap: 0.6rem;
      flex-wrap: wrap;

      .pill {
        padding: 0.4rem 0.9rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;

        &.green { background: rgba(46,204,113,0.12); color: var(--accent-green); border: 1px solid rgba(46,204,113,0.25); }
        &.red { background: rgba(231,76,60,0.12); color: var(--accent-red); border: 1px solid rgba(231,76,60,0.25); }
        &.gold { background: rgba(245,200,66,0.12); color: var(--accent-gold); border: 1px solid rgba(245,200,66,0.25); }
      }
    }
  }

  .controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    gap: 1rem;

    .filter-tabs {
      display: flex;
      gap: 0.4rem;
      background: var(--bg-card);
      padding: 0.3rem;
      border-radius: var(--radius-sm);

      button {
        padding: 0.4rem 1rem;
        border: none;
        border-radius: 8px;
        background: transparent;
        color: var(--text-secondary);
        cursor: pointer;
        font-size: 0.85rem;
        font-family: var(--font-body);
        transition: all 0.2s;

        &.active {
          background: var(--bg-secondary);
          color: var(--accent-gold);
          font-weight: 600;
        }
        &:hover:not(.active) { color: var(--text-primary); }
      }
    }

    select {
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      padding: 0.5rem 0.9rem;
      font-size: 0.85rem;
      font-family: var(--font-body);
      outline: none;
      cursor: pointer;

      option { background: var(--bg-card); color: var(--text-primary); }
    }
  }

  .empty {
    color: var(--text-muted);
    text-align: center;
    padding: 3rem;
    font-size: 0.95rem;
  }

  .grouped-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .month-group {
    .month-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.7rem;
      padding: 0 0.2rem;

      .month-label {
        font-size: 0.8rem;
        text-transform: uppercase;
        letter-spacing: 1.5px;
        color: var(--text-secondary);
        font-weight: 600;
      }

      .month-total {
        font-size: 0.9rem;
        font-weight: 700;
        &.green { color: var(--accent-green); }
        &.red { color: var(--accent-red); }
      }
    }

    ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
  }
`;

export default History;
