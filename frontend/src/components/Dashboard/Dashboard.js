import React, { useEffect } from "react";
import styled from "styled-components";
import { useGlobalContext } from "../../context/globalContext";
import { FaArrowUp, FaArrowDown, FaWallet, FaChartLine } from "react-icons/fa";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";
import moment from "moment";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

function Dashboard() {
  const {
    getIncomes, getExpenses, incomes, expenses,
    totalIncome, totalExpenses, totalBalance,
    transactionHistory, formatINR,
  } = useGlobalContext();

  useEffect(() => {
    getIncomes();
    getExpenses();
  }, []);

  const balance = totalBalance();
  const isPositive = balance >= 0;

  // Doughnut chart data
  const doughnutData = {
    labels: ["Income", "Expenses"],
    datasets: [{
      data: [totalIncome(), totalExpenses()],
      backgroundColor: ["rgba(46,204,113,0.8)", "rgba(231,76,60,0.8)"],
      borderColor: ["#2ecc71", "#e74c3c"],
      borderWidth: 2,
    }],
  };

  // Monthly bar chart
  const last6Months = Array.from({ length: 6 }, (_, i) =>
    moment().subtract(i, "months").format("MMM")
  ).reverse();

  const getMonthlyData = (items) =>
    last6Months.map((month) =>
      items
        .filter((i) => moment(i.date).format("MMM") === month)
        .reduce((sum, i) => sum + i.amount, 0)
    );

  const barData = {
    labels: last6Months,
    datasets: [
      {
        label: "Income (₹)",
        data: getMonthlyData(incomes),
        backgroundColor: "rgba(46,204,113,0.7)",
        borderRadius: 6,
      },
      {
        label: "Expenses (₹)",
        data: getMonthlyData(expenses),
        backgroundColor: "rgba(231,76,60,0.7)",
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: "#f0ece0", font: { family: "DM Sans" } },
      },
    },
    scales: {
      x: { ticks: { color: "#8e8b80" }, grid: { color: "rgba(255,255,255,0.05)" } },
      y: {
        ticks: {
          color: "#8e8b80",
          callback: (v) => `₹${(v / 1000).toFixed(0)}k`,
        },
        grid: { color: "rgba(255,255,255,0.05)" },
      },
    },
  };

  const history = transactionHistory();

  const getCategoryIcon = (type) => (type === "income" ? "↑" : "↓");

  return (
    <DashboardStyled>
      <div className="header">
        <h2>Financial Overview</h2>
        <span className="date">{moment().format("MMMM YYYY")}</span>
      </div>

      {/* Summary Cards */}
      <div className="cards">
        <div className="card balance">
          <div className="card-icon"><FaWallet /></div>
          <div className="card-info">
            <p>Net Balance</p>
            <h3 className={isPositive ? "positive" : "negative"}>{formatINR(balance)}</h3>
          </div>
        </div>
        <div className="card income">
          <div className="card-icon green"><FaArrowUp /></div>
          <div className="card-info">
            <p>Total Income</p>
            <h3>{formatINR(totalIncome())}</h3>
          </div>
        </div>
        <div className="card expense">
          <div className="card-icon red"><FaArrowDown /></div>
          <div className="card-info">
            <p>Total Expenses</p>
            <h3>{formatINR(totalExpenses())}</h3>
          </div>
        </div>
        <div className="card savings">
          <div className="card-icon blue"><FaChartLine /></div>
          <div className="card-info">
            <p>Savings Rate</p>
            <h3>
              {totalIncome() > 0
                ? `${Math.round((totalBalance() / totalIncome()) * 100)}%`
                : "0%"}
            </h3>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="charts">
        <div className="chart-card">
          <h4>Income vs Expenses</h4>
          {totalIncome() + totalExpenses() > 0 ? (
            <div className="doughnut-wrap">
              <Doughnut
                data={doughnutData}
                options={{ plugins: { legend: { labels: { color: "#f0ece0" } } } }}
              />
            </div>
          ) : (
            <div className="empty-chart">No data yet</div>
          )}
        </div>
        <div className="chart-card wide">
          <h4>Monthly Comparison</h4>
          <Bar data={barData} options={chartOptions} />
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="recent">
        <h4>Recent Transactions</h4>
        {history.length === 0 ? (
          <p className="empty">No transactions yet. Add income or expenses to get started.</p>
        ) : (
          <ul>
            {history.map((item) => (
              <li key={item._id} className={item.type}>
                <div className="txn-left">
                  <span className={`txn-icon ${item.type}`}>{getCategoryIcon(item.type)}</span>
                  <div>
                    <p className="txn-title">{item.title}</p>
                    <p className="txn-meta">{item.category} · {moment(item.date).format("DD MMM YYYY")}</p>
                  </div>
                </div>
                <span className={`txn-amount ${item.type}`}>
                  {item.type === "income" ? "+" : "-"}{formatINR(item.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </DashboardStyled>
  );
}

const DashboardStyled = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;

    h2 {
      font-family: var(--font-display);
      font-size: 1.8rem;
      color: var(--text-primary);
    }
    .date {
      color: var(--text-secondary);
      font-size: 0.9rem;
    }
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    margin-bottom: 1.5rem;

    .card {
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: var(--radius);
      padding: 1.2rem 1.4rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      transition: background 0.2s;

      &:hover { background: var(--bg-card-hover); }

      .card-icon {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        background: rgba(245,200,66,0.15);
        color: var(--accent-gold);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.1rem;
        flex-shrink: 0;

        &.green { background: rgba(46,204,113,0.15); color: var(--accent-green); }
        &.red { background: rgba(231,76,60,0.15); color: var(--accent-red); }
        &.blue { background: rgba(52,152,219,0.15); color: var(--accent-blue); }
      }

      .card-info p {
        font-size: 0.75rem;
        color: var(--text-secondary);
        margin-bottom: 0.2rem;
      }
      .card-info h3 {
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--text-primary);

        &.positive { color: var(--accent-green); }
        &.negative { color: var(--accent-red); }
      }
    }
  }

  .charts {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 1rem;
    margin-bottom: 1.5rem;

    .chart-card {
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: var(--radius);
      padding: 1.4rem;

      h4 {
        font-size: 0.9rem;
        color: var(--text-secondary);
        margin-bottom: 1rem;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .doughnut-wrap {
        max-width: 200px;
        margin: 0 auto;
      }

      .empty-chart {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 150px;
        color: var(--text-muted);
        font-size: 0.9rem;
      }
    }
  }

  .recent {
    background: var(--bg-card);
    border: 1px solid var(--border-light);
    border-radius: var(--radius);
    padding: 1.4rem;

    h4 {
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin-bottom: 1rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .empty {
      color: var(--text-muted);
      font-size: 0.9rem;
      text-align: center;
      padding: 1rem;
    }

    ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }

    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1rem;
      border-radius: var(--radius-sm);
      background: var(--bg-secondary);

      .txn-left {
        display: flex;
        align-items: center;
        gap: 0.8rem;
      }

      .txn-icon {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1rem;

        &.income { background: rgba(46,204,113,0.15); color: var(--accent-green); }
        &.expense { background: rgba(231,76,60,0.15); color: var(--accent-red); }
      }

      .txn-title { font-size: 0.9rem; font-weight: 500; }
      .txn-meta { font-size: 0.75rem; color: var(--text-muted); text-transform: capitalize; }

      .txn-amount {
        font-weight: 700;
        font-size: 0.95rem;
        &.income { color: var(--accent-green); }
        &.expense { color: var(--accent-red); }
      }
    }
  }

  @media (max-width: 1100px) {
    .cards { grid-template-columns: repeat(2, 1fr); }
    .charts { grid-template-columns: 1fr; }
  }
`;

export default Dashboard;
