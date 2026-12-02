import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10 text-center">
      <h1 className="mb-3 text-3xl font-bold text-gray-900">
        Meeting Not Found
      </h1>

      <p className="mb-6 text-gray-600">
        Sorry, the meeting you are looking for does not exist
        or may have been deleted.
      </p>

      <Link
        href="/meetings"
        className="inline-block rounded-md bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
      >
        Back to Meetings
      </Link>
    </main>
  );
}
