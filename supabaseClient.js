import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gmysldgkdzinncebbhec.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdteXNsZGdrZHppbm5jZWJiaGVjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwNjA3NTksImV4cCI6MjA4MjYzNjc1OX0.UOcoZLqXKpqgz0lP0lFKFPV6IQAxZEyZhj61Ca8gCqc'

export const supabase = createClient(supabaseUrl, supabaseKey)
