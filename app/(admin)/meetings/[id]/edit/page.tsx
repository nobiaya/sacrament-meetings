
import { Suspense } from 'react';
import { notFound } from 'next/navigation';

import MeetingForm from '@/components/MeetingForm';
import { getMeetingById } from '@/lib/meetings-db';

interface EditMeetingPageProps {
  params: Promise<{ id: string }>;
}

// Fetch the meeting inside the Suspense boundary.
async function EditMeetingContent({ params }: EditMeetingPageProps) {
  const { id } = await params;
  const meetingId = Number(id);

  if (!Number.isInteger(meetingId) || meetingId <= 0) {
    notFound();
  }

  const meeting = await getMeetingById(meetingId);

  if (!meeting) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 px-6 py-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Edit Meeting
        </h1>
        <p className="mt-2 text-gray-600">
          Update the details of this sacrament meeting programme.
        </p>
      </div>

      <MeetingForm meeting={meeting ?? undefined} />
    </main>
  );
}

export default function EditMeetingPage({ params }: EditMeetingPageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-4xl px-6 py-10">
          <p>Loading meeting details...</p>
        </main>
      }
    >
      <EditMeetingContent params={params} />
    </Suspense>
  );
}
