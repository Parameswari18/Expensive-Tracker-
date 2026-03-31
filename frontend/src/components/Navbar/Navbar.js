import React, { useState } from "react";
import styled from "styled-components";
import {
  FaRupeeSign, FaChartPie, FaArrowUp,
  FaArrowDown, FaHistory, FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/authContext";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: <FaChartPie /> },
  { id: "income",    label: "Income",    icon: <FaArrowUp /> },
  { id: "expense",   label: "Expenses",  icon: <FaArrowDown /> },
  { id: "history",   label: "History",   icon: <FaHistory /> },
];

function Navbar({ active, setActive }) {
  const { user, logout, logoutLoading } = useAuth();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleLogoutConfirm = async () => {
    setShowConfirm(false);
    await logout(); // deletes DB data + clears state → PrivateRoute redirects to /login
  };

  return (
    <>
      <NavStyled>
        <div className="brand">
          <span className="rupee-icon"><FaRupeeSign /></span>
          <div className="brand-text">
            <h1>Paisa</h1>
            <p>Tracker</p>
          </div>
        </div>

        <ul className="nav-links">
          {navItems.map((item) => (
            <li
              key={item.id}
              className={active === item.id ? "active" : ""}
              onClick={() => setActive(item.id)}
            >
              <span className="icon">{item.icon}</span>
              <span className="label">{item.label}</span>
              {active === item.id && <span className="indicator" />}
            </li>
          ))}
        </ul>

        <div className="nav-footer">
          {user && (
            <div className="user-info">
              <p className="user-name">{user.name}</p>
              <p className="user-email">{user.email}</p>
            </div>
          )}
          {/* Opens confirmation modal instead of logging out immediately */}
          <button className="logout-btn" onClick={() => setShowConfirm(true)} disabled={logoutLoading}>
            <FaSignOutAlt /> {logoutLoading ? 'Deleting data...' : 'Logout'}
          </button>
          <p className="currency-note">₹ amounts in Indian Rupees</p>
        </div>
      </NavStyled>

      {/* ── Confirmation Modal ── */}
      {showConfirm && (
        <ModalOverlay>
          <ModalBox>
            <div className="modal-icon warning">
              <FaSignOutAlt />
            </div>
            <h3>Delete Data & Logout?</h3>
            <p>
              <strong>Warning:</strong> Logging out will permanently delete all
              your expenses and income records. This action cannot be undone.
            </p>
            <p className="sub-note">Are you sure you want to continue?</p>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
              <button className="btn-confirm" onClick={handleLogoutConfirm}>
                Yes, Delete & Logout
              </button>
            </div>
          </ModalBox>
        </ModalOverlay>
      )}
    </>
  );
}

/* ── Navbar styles ── */
const NavStyled = styled.nav`
  width: 240px;
  min-height: 100vh;
  background: var(--bg-secondary);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 2rem 1.2rem;
  position: sticky;
  top: 0;

  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 2.5rem;
    padding: 0 0.5rem;

    .rupee-icon {
      width: 44px;
      height: 44px;
      background: var(--accent-gold);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #0f0f14;
      font-size: 1.2rem;
      font-weight: 700;
      flex-shrink: 0;
    }

    .brand-text h1 {
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--accent-gold);
      line-height: 1;
    }
    .brand-text p {
      font-size: 0.7rem;
      color: var(--text-secondary);
      letter-spacing: 2px;
      text-transform: uppercase;
    }
  }

  .nav-links {
    list-style: none;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;

    li {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.85rem 1rem;
      border-radius: var(--radius-sm);
      cursor: pointer;
      color: var(--text-secondary);
      transition: all 0.2s ease;
      position: relative;

      .icon  { font-size: 1rem; width: 20px; text-align: center; }
      .label { font-size: 0.9rem; font-weight: 500; }

      .indicator {
        position: absolute;
        right: 0;
        width: 3px;
        height: 60%;
        background: var(--accent-gold);
        border-radius: 2px 0 0 2px;
      }

      &:hover  { background: var(--bg-card); color: var(--text-primary); }
      &.active { background: rgba(245,200,66,0.1); color: var(--accent-gold); font-weight: 600; }
    }
  }

  .nav-footer {
    padding: 1rem 0.5rem 0;
    border-top: 1px solid var(--border-light);

    .user-info {
      margin-bottom: 0.75rem;
      .user-name  { font-size: 0.85rem; font-weight: 600; color: var(--text-primary); }
      .user-email {
        font-size: 0.72rem; color: var(--text-muted);
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
    }

    .logout-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.6rem 0.8rem;
      background: rgba(255, 80, 80, 0.1);
      color: #ff5050;
      border: none;
      border-radius: var(--radius-sm);
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      margin-bottom: 0.75rem;
      transition: background 0.2s, transform 0.15s;

      &:hover {
        background: rgba(255, 80, 80, 0.22);
        transform: translateX(2px);
      }
    }

    .currency-note { font-size: 0.72rem; color: var(--text-muted); }
  }
`;

/* ── Modal styles ── */
const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
`;

const ModalBox = styled.div`
  background: #fff;
  border-radius: 16px;
  padding: 2rem 2rem 1.75rem;
  width: 320px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  animation: slideUp 0.25s ease;

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .modal-icon {
    width: 52px;
    height: 52px;
    background: rgba(255, 80, 80, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    color: #ff5050;
    font-size: 1.3rem;
  }

  h3 {
    font-size: 1.2rem;
    font-weight: 700;
    color: #1a1a2e;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 0.85rem;
    color: #6b7280;
    line-height: 1.5;
    margin-bottom: 0.6rem;

    strong { color: #dc2626; }
  }

  .sub-note {
    font-size: 0.82rem;
    color: #9ca3af;
    margin-bottom: 1.5rem;
  }

  .modal-actions {
    display: flex;
    gap: 0.75rem;

    button {
      flex: 1;
      padding: 0.7rem;
      border: none;
      border-radius: 10px;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 0.2s, transform 0.15s;

      &:hover { opacity: 0.88; transform: translateY(-1px); }
      &:active { transform: translateY(0); }
    }

    .btn-cancel {
      background: #f3f4f6;
      color: #374151;
    }

    .btn-confirm {
      background: linear-gradient(135deg, #ff5050, #ff2d2d);
      color: #fff;
      box-shadow: 0 4px 12px rgba(255, 80, 80, 0.35);
    }
  }
`;

export default Navbar;
