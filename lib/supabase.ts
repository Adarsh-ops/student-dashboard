import { createClient } from '@supabase/supabase-js'
import { Course } from './types'

/**
 * Creates a Supabase client for use in Server Components.
 * Throws early if environment variables are missing.
 */
function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    throw new Error(
      'Missing Supabase environment variables.\n' +
        'Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local'
    )
  }

  return createClient(url, key)
}

/**
 * Fetches all courses ordered by creation date.
 * Must be called from a Server Component , never from a Client Component.
 */
export async function getCourses(): Promise<Course[]> {
  const supabase = getSupabaseClient()

  const { data, error } = await supabase
    .from('courses')
    .select('id, title, progress, icon_name, created_at')
    .order('created_at', { ascending: true })

  if (error) {
    throw new Error(`Failed to fetch courses: ${error.message}`)
  }

  return data ?? []
}
