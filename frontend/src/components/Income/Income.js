import React, { useEffect } from "react";
import styled from "styled-components";
import { useGlobalContext } from "../../context/globalContext";
import TransactionForm from "../Form/TransactionForm";
import TransactionItem from "../Form/TransactionItem";

function Income() {
  const { incomes, getIncomes, addIncome, deleteIncome, totalIncome, formatINR, error, setError, loading } =
    useGlobalContext();

  useEffect(() => {
    getIncomes();
  }, []);

  return (
    <PageStyled>
      <div className="page-header">
        <div>
          <h2>Income</h2>
          <p>Manage your income sources</p>
        </div>
        <div className="total-badge">
          <span>Total</span>
          <strong>{formatINR(totalIncome())}</strong>
        </div>
      </div>

      <div className="content">
        <div className="form-section">
          <h4>Add Income</h4>
          <TransactionForm
            type="income"
            onSubmit={addIncome}
            error={error}
            setError={setError}
            loading={loading}
          />
        </div>

        <div className="list-section">
          <h4>{incomes.length} Transaction{incomes.length !== 1 ? "s" : ""}</h4>
          {incomes.length === 0 ? (
            <div className="empty">No income records yet. Add your first income!</div>
          ) : (
            <ul>
              {incomes.map((income) => (
                <li key={income._id}>
                  <TransactionItem item={income} onDelete={deleteIncome} type="income" />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </PageStyled>
  );
}

const PageStyled = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1.8rem;

    h2 {
      font-family: var(--font-display);
      font-size: 1.8rem;
      color: var(--text-primary);
    }
    p { color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.2rem; }

    .total-badge {
      background: rgba(46, 204, 113, 0.12);
      border: 1px solid rgba(46, 204, 113, 0.25);
      border-radius: var(--radius-sm);
      padding: 0.6rem 1.2rem;
      text-align: right;

      span { display: block; font-size: 0.72rem; color: var(--accent-green); text-transform: uppercase; letter-spacing: 1px; }
      strong { font-size: 1.3rem; color: var(--accent-green); }
    }
  }

  .content {
    display: grid;
    grid-template-columns: 380px 1fr;
    gap: 1.5rem;
    align-items: start;
  }

  .form-section, .list-section {
    background: var(--bg-card);
    border: 1px solid var(--border-light);
    border-radius: var(--radius);
    padding: 1.5rem;

    h4 {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: var(--text-secondary);
      margin-bottom: 1.2rem;
    }
  }

  .list-section ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    max-height: 60vh;
    overflow-y: auto;
    padding-right: 0.3rem;
  }

  .empty {
    color: var(--text-muted);
    font-size: 0.9rem;
    text-align: center;
    padding: 2rem;
  }

  @media (max-width: 900px) {
    .content { grid-template-columns: 1fr; }
  }
`;

export default Income;
