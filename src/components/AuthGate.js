import React, { useEffect, useState } from 'react';
import { useLocation } from '@docusaurus/router';
import Link from '@docusaurus/Link';
import { useAuth, GoogleSignInButton } from '@site/src/components/GoogleAuth';
import { PUBLIC_PATHS } from '@site/src/data/siteInfo';

function isPublicPath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return PUBLIC_PATHS.includes(path);
}

export default function AuthGate({ children }) {
  // During SSR and before client mount, render children so:
  //  1. The static HTML emitted by `docusaurus build` contains real page
  //     content — required for the local search plugin
  //     (@cmfcmf/docusaurus-search-local) to build a usable index.
  //  2. The first client render matches SSR, avoiding hydration mismatches.
  // After mount, we run the real Google sign-in gate.
  const { pathname } = useLocation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  // About, Privacy and Terms stay public: Google's brand review needs them.
  if (!mounted || isPublicPath(pathname)) {
    return <>{children}</>;
  }

  return <Gate>{children}</Gate>;
}

function Gate({ children }) {
  const { status } = useAuth();

  if (status === 'signedIn') {
    return <>{children}</>;
  }

  if (status === 'loading') {
    return (
      <div style={centered}>
        <div style={{ textAlign: 'center' }}>
          <div style={spinner}></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ ...centered, padding: '2rem' }}>
      <div
        style={{
          maxWidth: '400px',
          width: '100%',
          padding: '2rem',
          borderRadius: '12px',
          border: '1px solid var(--ifm-color-emphasis-200)',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          background: 'var(--ifm-background-surface-color)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>MAPC Study Portal</h1>
          <p style={{ color: 'var(--ifm-color-emphasis-600)', margin: 0 }}>
            Sign in with Google to access your study materials
          </p>
        </div>
        <GoogleSignInButton />
        <p
          style={{
            marginTop: '1.5rem',
            marginBottom: 0,
            textAlign: 'center',
            fontSize: '0.85rem',
            color: 'var(--ifm-color-emphasis-600)',
          }}
        >
          <Link to="/about">About</Link> · <Link to="/privacy">Privacy</Link> ·{' '}
          <Link to="/terms">Terms</Link>
        </p>
      </div>
    </div>
  );
}

const centered = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: 'var(--ifm-background-color)',
};

const spinner = {
  border: '4px solid rgba(0, 0, 0, 0.1)',
  borderTop: '4px solid var(--ifm-color-primary)',
  borderRadius: '50%',
  width: '40px',
  height: '40px',
  animation: 'spin 1s linear infinite',
  margin: '0 auto 1rem',
};
