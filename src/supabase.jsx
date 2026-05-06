import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://sokxqbkjbzzkqlujiypk.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNva3hxYmtqYnp6a3FsdWppeXBrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwODIxMjQsImV4cCI6MjA5MzY1ODEyNH0.iMlY5nfjE0X27wY5HrTBtXhgMmZMiSDMIue7u35KzT4'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)