import { createClient } from '@supabase/supabase-js'

// These are public publishable keys safe for the frontend
const supabaseUrl = 'https://hfrlqncxssrcfrbnqdkr.supabase.co'
const supabaseKey = 'sb_publishable_FKfPlp9GpV88BJOgLhcBeg_CmPB9UGh'

export const supabase = createClient(supabaseUrl, supabaseKey)
