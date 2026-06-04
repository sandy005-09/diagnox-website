// Supabase initializer for the static site.
// Replace SUPABASE_URL and SUPABASE_ANON_KEY with your project's values.
(async () => {
  // TODO: replace these placeholders with your Supabase project URL and anon key
  // Use the project base URL (no /rest/v1 path) for createClient
  const SUPABASE_URL = 'https://hnhzbeqepomoxwprfdli.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhuaHpiZXFlcG9tb3h3cHJmZGxpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAzNzAxMTEsImV4cCI6MjA5NTk0NjExMX0.Ttnzawmlx2dNXrmUoRNfsthcbrhjpFZg7Km7nOqcnog';

  try {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm');
    window.supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // helper to insert leads into a 'leads' table (email, message, created_at)
    window.addLead = async (email, message = '') => {
      if (!window.supabase) throw new Error('Supabase not initialized');
      const payload = { email, message, created_at: new Date().toISOString() };
      const { data, error } = await window.supabase.from('leads').insert([payload]);
      if (error) throw error;
      return data;
    };
    window.addContactMessage = async (name, email, message) => {
  if (!window.supabase) throw new Error('Supabase not initialized');

  const payload = {
    name,
    email,
    message,
    created_at: new Date().toISOString()
  };

  const { data, error } = await window.supabase
    .from('contact_messages')
    .insert([payload]);

  if (error) throw error;

  return data;
};

    // helper to check connectivity / basic read access
    window.checkSupabase = async () => {
      if (!window.supabase) throw new Error('Supabase not initialized');
      try {
        const { data, error, status } = await window.supabase.from('leads').select('id').limit(1);
        if (error) return { ok: false, error, status };
        return { ok: true, data };
      } catch (err) {
        return { ok: false, error: err };
      }
    };

    console.log('Supabase initialized (supabase-init.js)');
  } catch (err) {
    console.error('Failed to initialize Supabase:', err);
  }
})();
