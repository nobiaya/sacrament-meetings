
'use client';

import { useActionState } from 'react';
import type { SacramentMeeting } from '@/lib/types';
import {
  createMeeting,
  updateMeeting,
} from '@/lib/actions';

type MeetingFormState = {
  errors?: Record<string, string[]>;
  message?: string;
};

interface MeetingFormProps {
  meeting?: SacramentMeeting;
}

const initialState: MeetingFormState = {
  errors: {},
  message: '',
};

// Reusable accessible error message.
function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  return (
    <p
      id={id}
      aria-live="polite"
      aria-atomic="true"
      className="mt-1 text-sm text-red-600"
    >
      {message ? message : null}
    </p>
  );
}

export default function MeetingForm({ meeting }: MeetingFormProps) {
  const action = meeting
    ? updateMeeting.bind(null, meeting.id)
    : createMeeting;

  const [state, formAction, isPending] = useActionState(
    action,
    initialState
  );

  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="space-y-8">

      {/* Meeting Information */}
      <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Meeting Information</h2>

        <div>
          <label htmlFor="date" className="mb-1 block text-sm font-medium">
            Meeting Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            defaultValue={meeting?.date ?? ''}
            aria-describedby="date-error"
            aria-invalid={Boolean(errors.date)}
            className="w-full rounded-lg border border-gray-300 p-3"
          />
          <FieldError id="date-error" message={errors.date?.[0]} />
        </div>

        <div>
          <label
            htmlFor="meetingType"
            className="mb-1 block text-sm font-medium"
          >
            Meeting Type
          </label>
          <select
            id="meetingType"
            name="meetingType"
            required
            defaultValue={meeting?.meetingType ?? 'regular'}
            aria-describedby="meetingType-error"
            aria-invalid={Boolean(errors.meetingType)}
            className="w-full rounded-lg border border-gray-300 p-3"
          >
            <option value="regular">Regular Meeting</option>
            <option value="testimony">Testimony Meeting</option>
            <option value="stake">Stake Meeting</option>
            <option value="general">General Meeting</option>
          </select>
          <FieldError
            id="meetingType-error"
            message={errors.meetingType?.[0]}
          />
        </div>

        <div>
          <label htmlFor="presiding" className="mb-1 block text-sm font-medium">
            Presiding
          </label>
          <input
            id="presiding"
            name="presiding"
            required
            defaultValue={meeting?.presiding ?? ''}
            placeholder="Enter presiding person's name"
            aria-describedby="presiding-error"
            aria-invalid={Boolean(errors.presiding)}
            className="w-full rounded-lg border border-gray-300 p-3"
          />
          <FieldError id="presiding-error" message={errors.presiding?.[0]} />
        </div>

        <div>
          <label htmlFor="conducting" className="mb-1 block text-sm font-medium">
            Conducting
          </label>
          <input
            id="conducting"
            name="conducting"
            required
            defaultValue={meeting?.conducting ?? ''}
            placeholder="Enter conducting person's name"
            aria-describedby="conducting-error"
            aria-invalid={Boolean(errors.conducting)}
            className="w-full rounded-lg border border-gray-300 p-3"
          />
          <FieldError
            id="conducting-error"
            message={errors.conducting?.[0]}
          />
        </div>
      </section>

      {/* Opening */}
      <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Opening</h2>

        <div>
          <label htmlFor="openingHymn" className="mb-1 block text-sm font-medium">
            Opening Hymn (JSON)
          </label>
          <textarea
            id="openingHymn"
            name="openingHymn"
            required
            rows={2}
            defaultValue={JSON.stringify(
              meeting?.openingHymn ?? {
                number: 1,
                title: 'The Morning Breaks',
              },
              null,
              2
            )}
            aria-describedby="openingHymn-error"
            aria-invalid={Boolean(errors.openingHymn)}
            className="w-full rounded-lg border border-gray-300 p-3 font-mono text-sm"
          />
          <FieldError
            id="openingHymn-error"
            message={errors.openingHymn?.[0]}
          />
        </div>

        <div>
          <label htmlFor="openingPrayer" className="mb-1 block text-sm font-medium">
            Opening Prayer
          </label>
          <input
            id="openingPrayer"
            name="openingPrayer"
            required
            defaultValue={meeting?.openingPrayer ?? ''}
            placeholder="Enter the person's name"
            aria-describedby="openingPrayer-error"
            aria-invalid={Boolean(errors.openingPrayer)}
            className="w-full rounded-lg border border-gray-300 p-3"
          />
          <FieldError
            id="openingPrayer-error"
            message={errors.openingPrayer?.[0]}
          />
        </div>
      </section>

      {/* Announcements and Ward Business */}
      <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Announcements and Ward Business
        </h2>

        <div>
          <label
            htmlFor="announcements"
            className="mb-1 block text-sm font-medium"
          >
            Announcements (JSON array)
          </label>
          <textarea
            id="announcements"
            name="announcements"
            rows={3}
            defaultValue={JSON.stringify(meeting?.announcements ?? [], null, 2)}
            aria-describedby="announcements-error"
            aria-invalid={Boolean(errors.announcements)}
            className="w-full rounded-lg border border-gray-300 p-3 font-mono text-sm"
          />
          <FieldError
            id="announcements-error"
            message={errors.announcements?.[0]}
          />
        </div>

        <div>
          <label
            htmlFor="wardBusiness"
            className="mb-1 block text-sm font-medium"
          >
            Ward Business (JSON array)
          </label>
          <textarea
            id="wardBusiness"
            name="wardBusiness"
            rows={3}
            defaultValue={JSON.stringify(meeting?.wardBusiness ?? [], null, 2)}
            aria-describedby="wardBusiness-error"
            aria-invalid={Boolean(errors.wardBusiness)}
            className="w-full rounded-lg border border-gray-300 p-3 font-mono text-sm"
          />
          <FieldError
            id="wardBusiness-error"
            message={errors.wardBusiness?.[0]}
          />
        </div>

        <div>
          <label
            htmlFor="stakeBusiness"
            className="mb-1 block text-sm font-medium"
          >
            Stake Business
          </label>
          <select
            id="stakeBusiness"
            name="stakeBusiness"
            defaultValue={String(meeting?.stakeBusiness ?? false)}
            aria-describedby="stakeBusiness-error"
            aria-invalid={Boolean(errors.stakeBusiness)}
            className="w-full rounded-lg border border-gray-300 p-3"
          >
            <option value="false">No</option>
            <option value="true">Yes</option>
          </select>
          <FieldError
            id="stakeBusiness-error"
            message={errors.stakeBusiness?.[0]}
          />
        </div>
      </section>

      {/* Sacrament */}
      <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Sacrament</h2>

        <div>
          <label
            htmlFor="sacramentHymn"
            className="mb-1 block text-sm font-medium"
          >
            Sacrament Hymn (JSON)
          </label>
          <textarea
            id="sacramentHymn"
            name="sacramentHymn"
            required
            rows={2}
            defaultValue={JSON.stringify(
              meeting?.sacramentHymn ?? {
                number: 2,
                title: 'The Spirit of God',
              },
              null,
              2
            )}
            aria-describedby="sacramentHymn-error"
            aria-invalid={Boolean(errors.sacramentHymn)}
            className="w-full rounded-lg border border-gray-300 p-3 font-mono text-sm"
          />
          <FieldError
            id="sacramentHymn-error"
            message={errors.sacramentHymn?.[0]}
          />
        </div>
      </section>

      {/* Speakers */}
      <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Speakers and Musical Numbers
        </h2>

        <div>
          <label htmlFor="speakers" className="mb-1 block text-sm font-medium">
            Speakers (JSON array)
          </label>
          <textarea
            id="speakers"
            name="speakers"
            rows={4}
            defaultValue={JSON.stringify(meeting?.speakers ?? [], null, 2)}
            placeholder='[{"name":"John Doe","topic":"Faith","type":"speaker"}]'
            aria-describedby="speakers-error"
            aria-invalid={Boolean(errors.speakers)}
            className="w-full rounded-lg border border-gray-300 p-3 font-mono text-sm"
          />
          <FieldError
            id="speakers-error"
            message={errors.speakers?.[0]}
          />
        </div>
      </section>

      {/* Closing */}
      <section className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Closing</h2>

        <div>
          <label htmlFor="closingHymn" className="mb-1 block text-sm font-medium">
            Closing Hymn (JSON)
          </label>
          <textarea
            id="closingHymn"
            name="closingHymn"
            required
            rows={2}
            defaultValue={JSON.stringify(
              meeting?.closingHymn ?? {
                number: 3,
                title: 'Now Let Us Rejoice',
              },
              null,
              2
            )}
            aria-describedby="closingHymn-error"
            aria-invalid={Boolean(errors.closingHymn)}
            className="w-full rounded-lg border border-gray-300 p-3 font-mono text-sm"
          />
          <FieldError
            id="closingHymn-error"
            message={errors.closingHymn?.[0]}
          />
        </div>

        <div>
          <label htmlFor="closingPrayer" className="mb-1 block text-sm font-medium">
            Closing Prayer
          </label>
          <input
            id="closingPrayer"
            name="closingPrayer"
            required
            defaultValue={meeting?.closingPrayer ?? ''}
            placeholder="Enter the person's name"
            aria-describedby="closingPrayer-error"
            aria-invalid={Boolean(errors.closingPrayer)}
            className="w-full rounded-lg border border-gray-300 p-3"
          />
          <FieldError
            id="closingPrayer-error"
            message={errors.closingPrayer?.[0]}
          />
        </div>
      </section>

      {/* General Feedback */}
      {state.message && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {state.message}
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending
          ? 'Saving Meeting...'
          : meeting
            ? 'Update Meeting'
            : 'Create Meeting'}
      </button>
    </form>
  );
}
