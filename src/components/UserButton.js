import React from 'react';
import { useAuth } from '@site/src/components/GoogleAuth';

export default function UserButton() {
  const { status, user, signOut } = useAuth();

  if (status !== 'signedIn' || !user) {
    return null;
  }

  const initial = (user.name || user.email).charAt(0).toUpperCase();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '1rem' }}>
      {user.picture ? (
        <img
          src={user.picture}
          alt={user.name}
          title={`${user.name} (${user.email})`}
          referrerPolicy="no-referrer"
          width={32}
          height={32}
          style={{ borderRadius: '50%' }}
        />
      ) : (
        <span
          title={`${user.name} (${user.email})`}
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--ifm-color-primary)',
            color: '#fff',
            fontWeight: 600,
          }}
        >
          {initial}
        </span>
      )}
      <button
        type="button"
        onClick={signOut}
        className="button button--sm button--secondary"
      >
        Sign out
      </button>
    </div>
  );
}
