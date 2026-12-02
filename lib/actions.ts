

'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import {
  addMeeting,
  updateMeeting as updateMeetingInDB,
  deleteMeeting as deleteMeetingInDB,
} from '@/lib/meetings-db';

// Validate JSON strings submitted by the forms.
function parseJson(value: unknown) {
  if (typeof value !== 'string') return value;

  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

// Zod schema for the meeting form.
const MeetingFormSchema = z.object({
  date: z.iso.date('Enter a valid meeting date.'),

  meetingType: z.enum(
    ['regular', 'testimony', 'stake', 'general'],
    { error: 'Select a valid meeting type.' }
  ),

  presiding: z.string().trim().min(1, 'Enter the presiding person.'),

  conducting: z.string().trim().min(1, 'Enter the conducting person.'),

  announcements: z.preprocess(
    parseJson,
    z.array(z.string()).default([])
  ),

  openingHymn: z.preprocess(
    parseJson,
    z.object({
      number: z.number().int().positive(),
      title: z.string().min(1),
    })
  ),

  openingPrayer: z.string().trim().min(1, 'Enter the opening prayer name.'),

  wardBusiness: z.preprocess(
    parseJson,
    z.array(
      z.object({
        description: z.string().min(1),
      })
    ).default([])
  ),

  stakeBusiness: z.preprocess(
    (value) => {
      if (value === 'true') return true;
      if (value === 'false') return false;
      return value;
    },
    z.boolean()
  ),

  sacramentHymn: z.preprocess(
    parseJson,
    z.object({
      number: z.number().int().positive(),
      title: z.string().min(1),
    })
  ),

  speakers: z.preprocess(
    parseJson,
    z.array(
      z.object({
        name: z.string().min(1),
        topic: z.string().min(1),
        type: z.enum(['speaker', 'musical-number']),
      })
    ).default([])
  ),

  closingHymn: z.preprocess(
    parseJson,
    z.object({
      number: z.number().int().positive(),
      title: z.string().min(1),
    })
  ),

  closingPrayer: z.string().trim().min(1, 'Enter the closing prayer name.'),
});

type MeetingFormState = {
  errors?: Record<string, string[] >;
  message?: string;
};

// Read form values without changing the submitted field names.
function getMeetingFormData(formData: FormData) {
  return {
    date: formData.get('date'),
    meetingType: formData.get('meetingType'),
    presiding: formData.get('presiding'),
    conducting: formData.get('conducting'),
    announcements: formData.get('announcements') ?? '[]',
    openingHymn: formData.get('openingHymn'),
    openingPrayer: formData.get('openingPrayer'),
    wardBusiness: formData.get('wardBusiness') ?? '[]',
    stakeBusiness: formData.get('stakeBusiness') ?? 'false',
    sacramentHymn: formData.get('sacramentHymn'),
    speakers: formData.get('speakers') ?? '[]',
    closingHymn: formData.get('closingHymn'),
    closingPrayer: formData.get('closingPrayer'),
  };
}

// CREATE MEETING
export async function createMeeting(
  _prevState: MeetingFormState,
  formData: FormData
): Promise<MeetingFormState> {
  const validatedFields = MeetingFormSchema.safeParse(
    getMeetingFormData(formData)
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors in the form.',
    };
  }

  try {
    await addMeeting(validatedFields.data);
  } catch (error) {
    console.error('Create meeting error:', error);
    throw new Error('Unable to create the meeting. Please try again.');
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}

// UPDATE MEETING
export async function updateMeeting(
  id: number,
  _prevState: MeetingFormState,
  formData: FormData
): Promise<MeetingFormState> {
  const validatedFields = MeetingFormSchema.safeParse(
    getMeetingFormData(formData)
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors in the form.',
    };
  }

  let updatedMeeting;

  try {
    updatedMeeting = await updateMeetingInDB(
      id,
      validatedFields.data
    );
  } catch (error) {
    console.error('Update meeting error:', error);
    throw new Error('Unable to update the meeting. Please try again.');
  }

  if (!updatedMeeting) {
    throw new Error('Meeting not found. It may have been deleted.');
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}

// DELETE MEETING
export async function deleteMeeting(
  formData: FormData
): Promise<void> {
  const id = Number(formData.get('id'));

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('Invalid meeting ID.');
  }

  let deleted: boolean;

  try {
    deleted = await deleteMeetingInDB(id);
  } catch (error) {
    console.error('Delete meeting error:', error);
    throw new Error('Unable to delete the meeting. Please try again.');
  }

  if (!deleted) {
    throw new Error('Meeting not found or already deleted.');
  }

  revalidatePath('/meetings');
  redirect('/meetings');
}
