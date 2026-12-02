
import MeetingForm from '@/components/MeetingForm';

export default function NewMeetingPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 px-6 py-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Create New Meeting
        </h1>

        <p className="mt-2 text-gray-600">
          Enter the details below to create a sacrament meeting programme.
        </p>
      </div>

      <MeetingForm />
    </main>
  );
}
