
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://yadyxktfpejqdhpgvkbx.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlhZHl4a3RmcGVqcWRocGd2a2J4Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2NzY5MTM4MCwiZXhwIjoyMDgzMjY3MzgwfQ.yPg5PJ1TIOANp7EhJHYQgx4Izhu7y5wQlr7T1g-nWnY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});
