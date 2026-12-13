'use server';

import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import { ACCOUNTS_CLOSED_MESSAGE, publicDemoMode } from '@/lib/liveAudits';

export async function updatePassword(formData: FormData) {
  if (publicDemoMode()) {
    return { error: ACCOUNTS_CLOSED_MESSAGE };
  }

  const password = formData.get('password') as string;

  if (!password || password.length < 8) {
    return { error: 'Password must be at least 8 characters long' };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.updateUser({
    password: password
  });

  if (error) {
    return { error: error.message };
  }

  redirect('/login?message=Password+updated+successfully');
}
