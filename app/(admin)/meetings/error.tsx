
'use client';

import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({
  reset,
}: ErrorProps) {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10 text-center">
      <h1 className="mb-3 text-3xl font-bold text-gray-900">
        Something went wrong!
      </h1>

      <p className="mb-6 text-gray-600">
        We couldn&apos;t complete your request. Please try again.
      </p>

      <div className="flex justify-center gap-4">
        <button
          onClick={reset}
          className="rounded-md bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
        >
          Try Again
        </button>

        <Link
          href="/meetings"
          className="rounded-md border border-gray-300 px-5 py-3 text-gray-700 hover:bg-gray-100"
        >
          Back to Meetings
        </Link>
      </div>
    </main>
  );
}
