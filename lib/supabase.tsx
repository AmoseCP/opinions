import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const publicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const hasSupabaseConfig = Boolean(url && publicKey)

let browserClient: SupabaseClient | undefined

export function getSupabase() {
  if (!url || !publicKey) return undefined
  browserClient ??= createClient(url, publicKey)
  return browserClient
}
