import { createClient } from '@supabase/supabase-js'

// Supabase project URL and ANON key
const supabaseUrl = 'https://shpilxgjhnppftbilbjw.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNocGlseGdqaG5wcGZ0YmlsYmp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5Mzk1MjYsImV4cCI6MjA3NzUxNTUyNn0.G7yagUJWkD_8_dYZoDbAgcnte8oHAW1n3sSBls6NhoE'

// Create and export the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)