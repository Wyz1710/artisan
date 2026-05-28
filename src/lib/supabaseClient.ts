import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Supabase configuration
const SUPABASE_URL = 'https://zsufoqsjmmlctqigrncf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpzdWZvcXNqbW1sY3RxaWdybmNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2NDY4NTcsImV4cCI6MjA5MTIyMjg1N30.5yk34E9FWWY0yunZ0xWBHRBbMoAvrqZ6MclGpVLrz-c';

// Version key to track Supabase URL changes
const SUPABASE_VERSION_KEY = 'supabase-url-version';
const CURRENT_URL_VERSION = 'zsufoqsjmmlctqigrncf';

// Clear all Supabase data if URL has changed
const clearSupabaseDataIfNeeded = () => {
  try {
    const storedVersion = localStorage.getItem(SUPABASE_VERSION_KEY);
    
    if (storedVersion !== CURRENT_URL_VERSION) {
      console.log('Supabase URL changed, clearing all data...');
      
      // Clear all localStorage items that start with 'sb-'
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith('sb-')) {
          localStorage.removeItem(key);
        }
      });
      
      // Set the new version
      localStorage.setItem(SUPABASE_VERSION_KEY, CURRENT_URL_VERSION);
      console.log('Supabase data cleared successfully');
    }
  } catch (error) {
    console.error('Error clearing Supabase data:', error);
  }
};

// Run the cleanup
clearSupabaseDataIfNeeded();

// Create a singleton Supabase client instance
let supabaseInstance: SupabaseClient | null = null;

const getSupabaseClient = () => {
  if (!supabaseInstance) {
    supabaseInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        storageKey: `sb-${CURRENT_URL_VERSION}-auth-token`,
      },
    });
  }
  return supabaseInstance;
};

// Export the singleton instance
export const supabase = getSupabaseClient();