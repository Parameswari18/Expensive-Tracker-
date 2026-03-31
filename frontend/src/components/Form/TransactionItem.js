import React from "react";
import styled from "styled-components";
import moment from "moment";
import { FaTrash } from "react-icons/fa";
import { useGlobalContext } from "../../context/globalContext";

const CATEGORY_EMOJI = {
  salary: "💼", freelancing: "💻", investments: "📈", stocks: "📊",
  mutual_funds: "🏦", rental: "🏠", business: "🏪", agriculture: "🌾",
  pension: "👴", gift: "🎁",
  housing: "🏠", food: "🍱", transport: "🚗", education: "📚",
  medical: "🏥", entertainment: "🎬", clothing: "👗", utilities: "⚡",
  emi: "💳", insurance: "🛡️", shopping: "🛒", travel: "✈️",
  other: "✨",
};

function TransactionItem({ item, onDelete, type }) {
  const { formatINR } = useGlobalContext();
  const { _id, title, amount, date, category, description } = item;

  return (
    <ItemStyled>
      <div className="left">
        <span className="emoji">{CATEGORY_EMOJI[category] || "✨"}</span>
        <div className="info">
          <p className="title">{title}</p>
          <p className="meta">
            <span className="category">{category?.replace("_", " ")}</span>
            <span className="dot">·</span>
            <span className="date">{moment(date).format("DD MMM YYYY")}</span>
          </p>
          {description && <p className="desc">{description}</p>}
        </div>
      </div>
      <div className="right">
        <span className={`amount ${type}`}>
          {type === "income" ? "+" : "-"}{formatINR(amount)}
        </span>
        <button className="delete-btn" onClick={() => onDelete(_id)} title="Delete">
          <FaTrash />
        </button>
      </div>
    </ItemStyled>
  );
}

const ItemStyled = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.2rem;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-light);
  transition: background 0.2s;

  &:hover { background: var(--bg-card-hover); }

  .left {
    display: flex;
    align-items: center;
    gap: 0.9rem;

    .emoji {
      font-size: 1.5rem;
      width: 40px;
      text-align: center;
    }

    .title {
      font-size: 0.95rem;
      font-weight: 500;
      color: var(--text-primary);
    }

    .meta {
      font-size: 0.75rem;
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 0.4rem;
      margin-top: 0.15rem;
      text-transform: capitalize;

      .dot { color: var(--text-muted); }
    }

    .desc {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-top: 0.1rem;
    }
  }

  .right {
    display: flex;
    align-items: center;
    gap: 1rem;

    .amount {
      font-weight: 700;
      font-size: 1rem;
      &.income { color: var(--accent-green); }
      &.expense { color: var(--accent-red); }
    }

    .delete-btn {
      background: rgba(231, 76, 60, 0.1);
      border: none;
      color: var(--accent-red);
      width: 32px;
      height: 32px;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      transition: background 0.2s;

      &:hover { background: rgba(231, 76, 60, 0.25); }
    }
  }
`;

export default TransactionItem;
