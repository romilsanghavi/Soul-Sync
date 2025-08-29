import { createClient } from '@supabase/supabase-js';

// Use environment variables with fallback to hardcoded values for production
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://appzyjuqhvfcboxacpme.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwcHp5anVxaHZmY2JveGFjcG1lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NTY4NzksImV4cCI6MjA2NzUzMjg3OX0.07mIF8KmJGKz963heRKbWuI9aM3FCLRMItaI_iQz1MY';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Using fallback values.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  db: {
    schema: 'public'
  },
  global: {
    headers: {
      'x-my-custom-header': 'soul-sync-app'
    }
  }
});

// Database types
export interface Profile {
  id: string;
  email: string;
  full_name: string;
  plan: 'free' | 'premium' | 'enterprise';
  subscription_status: 'trial' | 'active' | 'expired' | 'cancelled';
  trial_ends_at: string;
  payment_method?: string;
  billing_address?: any;
  preferences?: any;
  created_at: string;
  updated_at: string;
}

export interface LoginSession {
  id: string;
  user_id: string;
  login_time: string;
  logout_time?: string;
  ip_address?: string;
  user_agent?: string;
  device_info?: any;
  location_info?: any;
  session_duration?: string;
  is_active: boolean;
  created_at: string;
}

export interface ChatSession {
  id: string;
  user_id: string;
  session_start: string;
  session_end?: string;
  message_count: number;
  sentiment_analysis?: any;
  topics_discussed?: string[];
  ai_frameworks_used?: string[];
  session_rating?: number;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  session_id: string;
  user_id: string;
  message_type: 'user' | 'ai';
  content: string;
  sentiment?: string;
  keywords?: string[];
  ai_framework?: string;
  confidence_score?: number;
  timestamp: string;
}

export interface UserAnalytics {
  id: string;
  user_id: string;
  date: string;
  sessions_count: number;
  messages_sent: number;
  time_spent_minutes: number;
  mood_score?: number;
  engagement_level?: string;
  goals_set: number;
  goals_completed: number;
  created_at: string;
}

export interface EmailNotification {
  id: string;
  user_id: string;
  email_type: string;
  recipient_email: string;
  subject: string;
  sent_at: string;
  delivery_status: string;
  error_message?: string;
}