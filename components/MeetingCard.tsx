
import Link from "next/link";
import type { SacramentMeeting } from "@/lib/types";
import { deleteMeeting } from "@/lib/actions";

interface MeetingCardProps {
  meeting: SacramentMeeting;
}

const meetingTypeLabels: Record<string, string> = {
  regular: "Regular Meeting",
  testimony: "Testimony Meeting",
  stake: "Stake Meeting",
  general: "General Meeting",
};

export default function MeetingCard({ meeting }: MeetingCardProps) {
  const formattedDate = new Date(
    `${meeting.date}T12:00:00`
  ).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const meetingType =
    meetingTypeLabels[meeting.meetingType] ?? "Meeting";

  return (
    <article className="flex min-h-[206px] flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          {meetingType}
        </span>

        <time className="text-right text-sm text-gray-500">
          {formattedDate}
        </time>
      </div>

      <h2 className="mb-2 text-xl font-bold text-gray-900">
        Sacrament Meeting
      </h2>

      <div className="text-sm leading-5 text-gray-700">
        <p>Presiding: {meeting.presiding}</p>
        <p>Conducting: {meeting.conducting}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href={`/meetings/${meeting.id}`}
          aria-label={`View meeting programme for ${formattedDate}`}
          className="inline-flex h-9 items-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          View Meeting
        </Link>

        <Link
          href={`/meetings/${meeting.id}/edit`}
          aria-label={`Edit meeting programme for ${formattedDate}`}
          className="inline-flex h-9 items-center rounded-lg border border-blue-600 px-4 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
        >
          Edit Meeting
        </Link>

        <form action={deleteMeeting}>
          <input
            type="hidden"
            name="id"
            value={meeting.id}
          />

          <button
            type="submit"
            aria-label={`Delete meeting programme for ${formattedDate}`}
            className="inline-flex h-9 items-center rounded-lg border border-red-600 px-4 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            Delete Meeting
          </button>
        </form>
      </div>
    </article>
  );
}
