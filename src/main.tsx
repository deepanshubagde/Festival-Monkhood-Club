import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { CAMPAIGN } from './config/campaign';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            backgroundColor: '#051813',
            color: '#F7F1E5',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <p style={{ color: '#FFE494', fontWeight: 700, letterSpacing: '0.14em', fontSize: '12px', textTransform: 'uppercase' }}>
            Monkhood Club · New Year 2027
          </p>
          <h1 style={{ fontSize: '26px', margin: '12px 0 8px', color: '#FFF6D6' }}>
            New Year 2027 Special Offer — ₹399
          </h1>
          <p style={{ maxWidth: '400px', fontSize: '15px', lineHeight: 1.6, opacity: 0.9 }}>
            Save ₹213 (approximately 35% off regular ₹612) on the Yearly Membership. Refresh the page or go straight to checkout below.
          </p>
          <a
            href={CAMPAIGN.checkoutUrl}
            style={{
              marginTop: '20px',
              display: 'inline-block',
              padding: '14px 32px',
              borderRadius: '9999px',
              background: 'linear-gradient(135deg, #FBF0C9, #D4A951)',
              color: '#051B15',
              fontWeight: 800,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              fontSize: '13px',
            }}
          >
            Join Monkhood Club Now
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}
