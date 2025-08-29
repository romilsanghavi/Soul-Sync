import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // Ensure environment variables are available in production
    'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(process.env.VITE_SUPABASE_URL || 'https://appzyjuqhvfcboxacpme.supabase.co'),
    'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify(process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwcHp5anVxaHZmY2JveGFjcG1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NTY4NzksImV4cCI6MjA2NzUzMjg3OX0.07mIF8KmJGKz963heRKbWuI9aM3FCLRMItaI_iQz1MY')
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
