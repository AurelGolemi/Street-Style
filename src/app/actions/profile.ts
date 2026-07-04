'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

// Type definitions for type safety and clarity
export type UserProfile = {
  id: string
  email: string
  full_name: string | null
  created_at: string
  updated_at: string
}

export type UpdateProfileData = {
  full_name?: string
  email?: string
}

export async function getProfile(): Promise<{ profile: UserProfile | null; error?: string }> {
  const supabase = await createServerSupabaseClient()
  
  // Why getUser: Retrieves the authenticated user from the session.
  // This is how we know WHO is making the request.
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    // No valid session or error checking session
    return { profile: null, error: 'Not authenticated' }
  }

  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) {
    console.error('Error fetching profile:', error)
    return { profile: null, error: error.message }
  }

  // Why type assertion: We know the shape matches UserProfile
  return { profile: data as UserProfile }
}


export async function updateProfile(
  updates: UpdateProfileData
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerSupabaseClient()
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { success: false, error: 'Not authenticated' }
  }

  if (updates.email && updates.email !== user.email) {

    const { error: emailError } = await supabase.auth.updateUser({
      email: updates.email,
    })

    if (emailError) {
      return { success: false, error: emailError.message }
    }
  }

  const { error: updateError } = await supabase
    .from('user_profiles')
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)


  if (updateError) {
    console.error('Error updating profile:', updateError)
    return { success: false, error: updateError.message }
  }

  // Why revalidatePath: The profile page displays this data. We need to
  // tell Next.js to refetch and re-render with the new data.
  revalidatePath('/profile')
  
  return { success: true }
}

export async function updatePassword(
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerSupabaseClient()
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { success: false, error: 'Not authenticated' }
  }

  // Why password validation: Enforce minimum security standards
  if (newPassword.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' }
  }

  const { error } = await supabase.auth.updateUser({
    password: newPassword,
  })

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true }
}

export async function deleteAccount(): Promise<{ success: boolean; error?: string }> {
  const supabase = await createServerSupabaseClient()
  
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { success: false, error: 'Not authenticated' }
  }

  const { error: profileError } = await supabase
    .from('user_profiles')
    .delete()
    .eq('id', user.id)

  if (profileError) {
    return { success: false, error: profileError.message }
  }

  // Then sign out (session cleanup)
  await supabase.auth.signOut()

  // Why revalidate root: User data might be displayed in header/nav
  revalidatePath('/', 'layout')
  
  return { success: true }
}