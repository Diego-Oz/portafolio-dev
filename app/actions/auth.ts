'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function login(
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  })

  if (error) return error.message

  redirect('/es/admin/projects')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/es/admin/login')
}
