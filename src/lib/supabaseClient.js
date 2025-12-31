import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://mluvzrpwizfmkemufigb.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sdXZ6cnB3aXpmbWtlbXVmaWdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY4MDc5NTksImV4cCI6MjA4MjM4Mzk1OX0.mCL0zeGZjAugWsR18xTlJMIoxnBMHnDlgrR4i4ONwaA'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
    }
})
