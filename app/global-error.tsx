'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#F5F0E8' }}>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
          <div style={{ textAlign: 'center', maxWidth: '32rem' }}>
            <h1 style={{ fontSize: '1.875rem', color: '#4A3728', marginBottom: '0.75rem' }}>
              Something Went Wrong
            </h1>
            <p style={{ color: '#9E9085', lineHeight: 1.7, marginBottom: '2.5rem' }}>
              We hit an unexpected bump in the road. Please try again.
            </p>
            <button
              onClick={reset}
              style={{
                padding: '0.875rem 2rem',
                backgroundColor: '#4A3728',
                color: '#F5F0E8',
                border: 'none',
                borderRadius: '0.25rem',
                fontSize: '0.8125rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
