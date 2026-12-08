
import type { Metadata } from 'next';
import Link from 'next/link';
import { getMeetings, getMeetingsTotalPages } from '@/lib/meetings-db';
import { MeetingSearch } from '@/components/MeetingSearch';
import MeetingCard from '@/components/MeetingCard';
import { Pagination } from '@/components/Pagination';

export const metadata: Metadata = {
  title: 'Sacrament Meetings',
  description:
    'Browse, search, and explore sacrament meeting programmes for your ward.',
};

export default async function MeetingsPage(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? '';
  const currentPage = Number(searchParams?.page) || 1;

  const [meetings, totalPages] = await Promise.all([
    getMeetings(query, currentPage),
    getMeetingsTotalPages(query),
  ]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="mb-2 text-3xl font-bold text-gray-900">
            Sacrament Meetings
          </h1>
          <p className="text-gray-600">
            Browse and explore meeting programmes.
          </p>
        </div>

        <Link
          href="/meetings/new"
          className="inline-flex items-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          + Create Meeting
        </Link>
      </div>

      <div className="mb-8">
        <MeetingSearch />
      </div>

      {meetings.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {meetings.map((meeting) => (
            <MeetingCard key={meeting.id} meeting={meeting} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-gray-500">
          No meeting programmes found.
        </p>
      )}

      <Pagination totalPages={totalPages} />
    </main>
  );
}
