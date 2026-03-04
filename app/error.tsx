'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex items-center justify-center px-4 py-24">
      <div className="text-center max-w-lg">
        <h1 className="font-display text-3xl text-[var(--color-bark)] mb-3">
          Something Went Wrong
        </h1>
        <p className="font-serif text-[var(--color-stone)] leading-relaxed mb-10">
          We hit an unexpected bump in the road. You can try again or head back
          to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button onClick={reset} className="btn btn-primary">
            Try Again
          </button>
          <Link href="/" className="btn btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
