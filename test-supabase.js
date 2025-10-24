// Test Supabase connection
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hrksmhxumhypxsujfivd.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhya3NtaHh1bWh5cHhzdWpmaXZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5MTk1NzksImV4cCI6MjA3NTQ5NTU3OX0.hma8Hh_l5AQ9A6iK0cCyCZtJRaJ_NepqAy-g8IAr2RE';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    
    // Test basic connection
    const { data, error } = await supabase.from('profiles').select('count').limit(1);
    
    if (error) {
      console.error('Connection test failed:', error);
      return false;
    }
    
    console.log('✅ Supabase connection successful!');
    return true;
  } catch (error) {
    console.error('❌ Connection error:', error);
    return false;
  }
}

testConnection();