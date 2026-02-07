import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zwfhkgijtagpzuqvusfu.supabase.co'
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3ZmhrZ2lqdGFncHp1cXZ1c2Z1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxMTM1OTgsImV4cCI6MjA4NTY4OTU5OH0.zQYf7YpmvrVZMpVOQ_Jfd5OdIIpvOWrInVRlSt54YcE'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)