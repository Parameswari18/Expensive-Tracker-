import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --bg-primary: #0f0f14;
    --bg-secondary: #16161e;
    --bg-card: #1c1c26;
    --bg-card-hover: #22222e;
    --accent-gold: #f5c842;
    --accent-green: #2ecc71;
    --accent-red: #e74c3c;
    --accent-blue: #3498db;
    --accent-purple: #9b59b6;
    --text-primary: #f0ece0;
    --text-secondary: #8e8b80;
    --text-muted: #55524a;
    --border: rgba(245, 200, 66, 0.12);
    --border-light: rgba(255,255,255,0.06);
    --shadow: 0 8px 32px rgba(0,0,0,0.4);
    --shadow-gold: 0 4px 24px rgba(245, 200, 66, 0.15);
    --font-display: 'Playfair Display', serif;
    --font-body: 'DM Sans', sans-serif;
    --radius: 16px;
    --radius-sm: 10px;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    background: var(--bg-primary);
    color: var(--text-primary);
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.6;
    min-height: 100vh;
  }

  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: var(--bg-secondary);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--accent-gold);
    border-radius: 3px;
  }

  input, textarea, select {
    font-family: var(--font-body);
  }
`;
