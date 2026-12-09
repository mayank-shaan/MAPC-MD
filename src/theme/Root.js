import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { GoogleAuthProvider } from '@site/src/components/GoogleAuth';

export default function Root({ children }) {
  const { siteConfig } = useDocusaurusContext();
  const clientId = siteConfig.customFields?.googleClientId;
  const allowedEmails = siteConfig.customFields?.allowedEmails || [];

  if (!clientId) {
    console.error('Missing Google client ID. Set GOOGLE_CLIENT_ID in your environment variables.');
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Configuration Error</h2>
        <p>Authentication is not properly configured. Please contact the administrator.</p>
      </div>
    );
  }

  return (
    <GoogleAuthProvider clientId={clientId} allowedEmails={allowedEmails}>
      {children}
    </GoogleAuthProvider>
  );
}
