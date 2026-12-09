import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

// Simple Google sign-in using Google Identity Services (GIS).
// No backend and no third-party auth service: Google returns a signed ID
// token, we check its claims, and keep a small session in localStorage.
//
// Note: this is a client-side gate. The static HTML that Docusaurus builds
// still contains the page content (needed for local search), so treat this
// as "keep casual visitors out", not as real access control.

const GSI_SRC = 'https://accounts.google.com/gsi/client';
const STORAGE_KEY = 'mapc-auth-session';
const SESSION_DAYS = 30;

const AuthContext = createContext(null);

function readSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session?.email || !session?.expiresAt || session.expiresAt < Date.now()) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

function writeSession(session) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Storage blocked (private mode etc.): session lasts for this tab only.
  }
}

function clearSession() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

// Decode the JWT payload (base64url, UTF-8 safe so non-ASCII names work).
function decodeJwtPayload(token) {
  const part = token.split('.')[1];
  const b64 = part.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const binary = window.atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

let scriptPromise = null;
function loadGsiScript() {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = GSI_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null; // allow a retry
      script.remove();
      reject(new Error('Could not load Google sign-in. Check your connection or ad blocker.'));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

let gsiInitializedFor = null;

export function GoogleAuthProvider({ clientId, allowedEmails = [], children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | signedOut | signedIn
  const [gsiReady, setGsiReady] = useState(false);
  const [error, setError] = useState(null);
  const allowed = useMemo(
    () => allowedEmails.map((e) => e.trim().toLowerCase()).filter(Boolean),
    [allowedEmails],
  );
  const allowedRef = useRef(allowed);
  allowedRef.current = allowed;

  const handleCredential = useCallback(
    (response) => {
      try {
        const claims = decodeJwtPayload(response.credential);
        const validIssuer =
          claims.iss === 'accounts.google.com' || claims.iss === 'https://accounts.google.com';
        if (claims.aud !== clientId || !validIssuer || claims.exp * 1000 < Date.now()) {
          throw new Error('Google returned an invalid sign-in. Please try again.');
        }
        if (!claims.email_verified) {
          throw new Error('Your Google email address is not verified.');
        }
        const email = String(claims.email).toLowerCase();
        if (allowedRef.current.length && !allowedRef.current.includes(email)) {
          throw new Error(`${email} does not have access to this portal.`);
        }
        const session = {
          email,
          name: claims.name || email,
          picture: claims.picture || null,
          sub: claims.sub,
          expiresAt: Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000,
        };
        writeSession(session);
        setError(null);
        setUser(session);
        setStatus('signedIn');
      } catch (e) {
        setError(e.message || 'Sign-in failed. Please try again.');
        setStatus('signedOut');
      }
    },
    [clientId],
  );

  // Keep the GIS callback pointing at the latest handler.
  const handlerRef = useRef(handleCredential);
  handlerRef.current = handleCredential;

  const loadGoogle = useCallback(() => {
    setError(null);
    loadGsiScript()
      .then(() => {
        if (gsiInitializedFor !== clientId) {
          window.google.accounts.id.initialize({
            client_id: clientId,
            callback: (res) => handlerRef.current(res),
            auto_select: true,
            cancel_on_tap_outside: true,
            use_fedcm_for_button: true,
            use_fedcm_for_prompt: true,
          });
          gsiInitializedFor = clientId;
        }
        setGsiReady(true);
      })
      .catch((e) => setError(e.message));
  }, [clientId]);

  useEffect(() => {
    // A saved session lets people in straight away, without waiting on Google.
    const saved = readSession();
    if (saved) {
      setUser(saved);
      setStatus('signedIn');
    } else {
      setStatus('signedOut');
    }
    loadGoogle();
  }, [loadGoogle]);

  const signOut = useCallback(() => {
    clearSession();
    try {
      window.google?.accounts?.id?.disableAutoSelect();
    } catch {
      // ignore
    }
    setUser(null);
    setStatus('signedOut');
  }, []);

  const value = useMemo(
    () => ({ user, status, gsiReady, error, signOut, retry: loadGoogle }),
    [user, status, gsiReady, error, signOut, loadGoogle],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside GoogleAuthProvider');
  }
  return ctx;
}

export function GoogleSignInButton() {
  const { gsiReady, error, retry } = useAuth();
  const ref = useRef(null);

  useEffect(() => {
    if (!gsiReady || !ref.current) return;
    ref.current.innerHTML = '';
    const width = Math.min(ref.current.offsetWidth || 320, 400);
    window.google.accounts.id.renderButton(ref.current, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      text: 'continue_with',
      shape: 'pill',
      logo_alignment: 'left',
      width,
    });
  }, [gsiReady]);

  return (
    <div style={{ width: '100%' }}>
      <div ref={ref} style={{ display: 'flex', justifyContent: 'center', minHeight: 44 }}>
        {!gsiReady && !error && (
          <span style={{ color: 'var(--ifm-color-emphasis-600)', alignSelf: 'center' }}>
            Loading Google sign-in…
          </span>
        )}
      </div>
      {error && (
        <div
          role="alert"
          style={{
            marginTop: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: 8,
            background: 'var(--ifm-color-danger-contrast-background)',
            color: 'var(--ifm-color-danger-contrast-foreground)',
            fontSize: '0.9rem',
            textAlign: 'center',
          }}
        >
          {error}
          {!gsiReady && (
            <div style={{ marginTop: '0.5rem' }}>
              <button className="button button--sm button--secondary" onClick={retry}>
                Try again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
