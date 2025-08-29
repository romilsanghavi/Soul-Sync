import { supabase } from '../lib/supabase';
import type { Profile, LoginSession } from '../lib/supabase';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'premium' | 'enterprise';
  subscriptionStatus: 'trial' | 'active' | 'expired' | 'cancelled';
  trialEnds?: Date;
}

class AuthService {
  // Sign up new user
  async signUp(email: string, password: string, fullName: string): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      console.log('AuthService: Starting signup for', email);
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          },
          emailRedirectTo: `${window.location.origin}/dashboard`
        }
      });

      console.log('Supabase signup response:', { 
        user: data?.user?.id, 
        session: !!data?.session,
        error: error?.message 
      });

      if (error) {
        console.error('Supabase signup error:', error);
        
        // Handle specific Supabase errors
        if (error.message.includes('User already registered')) {
          return { user: null, error: 'An account with this email already exists. Please sign in instead.' };
        } else if (error.message.includes('Invalid email')) {
          return { user: null, error: 'Please enter a valid email address.' };
        } else if (error.message.includes('Password should be at least')) {
          return { user: null, error: 'Password must be at least 6 characters long.' };
        } else if (error.message.includes('signup disabled')) {
          return { user: null, error: 'New registrations are currently disabled. Please contact support.' };
        }
        
        return { user: null, error: error.message };
      }

      if (!data.user) {
        console.error('No user data returned from Supabase');
        return { user: null, error: 'Registration failed - no user data received' };
      }

      console.log('User created successfully:', data.user.id);
      
      // Wait for trigger to create profile
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let profile = await this.getProfile(data.user.id);
      
      // If trigger didn't work, create profile manually
      if (!profile) {
        console.log('Trigger didn\'t create profile, creating manually...');
        await this.createProfileForUser(data.user.id, email, fullName);
        await new Promise(resolve => setTimeout(resolve, 500));
        profile = await this.getProfile(data.user.id);
      }
      
      if (profile) {
        await this.logEmailNotification(data.user.id, 'welcome', email, 'Welcome to Soul Sync');
        console.log('Signup process completed successfully');
        return { user: this.mapProfileToUser(profile), error: null };
      } else {
        console.log('Profile creation failed but user exists, returning basic user data');
        return { 
          user: {
            id: data.user.id,
            email: email,
            name: fullName,
            plan: 'free' as const,
            subscriptionStatus: 'trial' as const
          }, 
          error: null 
        };
      }
      
    } catch (error) {
      console.error('Unexpected error in signup:', error);
      const errorMessage = (error as any)?.message || 'An unexpected error occurred during registration';
      
      // Handle network errors
      if (errorMessage.includes('fetch')) {
        return { user: null, error: 'Network error. Please check your internet connection and try again.' };
      }
      
      return { user: null, error: errorMessage };
    }
  }

  // Sign in user
  async signIn(email: string, password: string): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          return { user: null, error: 'Invalid email or password. Please check your credentials.' };
        }
        return { user: null, error: error.message };
      }

      if (data.user) {
        let profile = await this.getProfile(data.user.id);
        
        // Create profile if it doesn't exist (for OAuth users)
        if (!profile) {
          await this.createProfileForOAuthUser(data.user);
          profile = await this.getProfile(data.user.id);
        }
        
        if (profile) {
          await this.createLoginSession(data.user.id);
          await this.logEmailNotification(data.user.id, 'login', email, 'Login Notification');
          return { user: this.mapProfileToUser(profile), error: null };
        }
      }

      return { user: null, error: 'Failed to retrieve user profile' };
    } catch (error) {
      return { user: null, error: 'An unexpected error occurred' };
    }
  }

  // Sign out user
  async signOut(): Promise<{ error: string | null }> {
    try {
      // Get current session to update logout time
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await this.endLoginSession(session.user.id);
      }

      const { error } = await supabase.auth.signOut();
      return { error: error?.message || null };
    } catch (error) {
      return { error: 'An unexpected error occurred' };
    }
  }

  // Get current user
  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        let profile = await this.getProfile(session.user.id);
        
        if (profile) {
          return this.mapProfileToUser(profile);
        } else if (session.user.app_metadata?.provider === 'google') {
          // Create profile for OAuth users
          await this.createProfileForOAuthUser(session.user);
          profile = await this.getProfile(session.user.id);
          return profile ? this.mapProfileToUser(profile) : null;
        }
      }
      return null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  // Create profile for regular signup
  private async createProfileForUser(userId: string, email: string, fullName: string): Promise<void> {
    try {
      console.log('Manually creating profile for user:', userId);
      
      // First check if profile already exists
      const { data: existingProfile, error: checkError } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', userId)
        .single();
      
      if (existingProfile && !checkError) {
        console.log('Profile already exists');
        return;
      }
      
      console.log('Inserting new profile...');
      const { data: newProfile, error } = await supabase
        .from('profiles')
        .insert({
          id: userId,
          email: email,
          full_name: fullName
        })
        .select()
        .single();

      if (error) {
        if (error.code === '23505' || error.message.includes('duplicate key')) {
          console.log('Profile already exists, continuing...');
        } else {
          console.error('Error creating profile:', error);
        }
      } else {
        console.log('Profile created successfully:', newProfile);
      }
    } catch (error) {
      console.error('Error in createProfileForUser:', error);
    }
  }

  // Create profile for OAuth users
  private async createProfileForOAuthUser(user: any): Promise<void> {
    try {
      // Check if profile already exists first
      const { data: existingProfile, error: checkError } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', user.id)
        .single();
      
      if (existingProfile || checkError?.code !== 'PGRST116') {
        return;
      }
      
      const { error } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || 
                    user.user_metadata?.name || 
                    user.email?.split('@')[0] || 
                    'User'
        });

      if (error) {
        if (!error.message.includes('duplicate key') && !error.message.includes('already exists')) {
          console.error('Error creating OAuth profile:', error);
        }
      }
    } catch (error) {
      console.error('Error in createProfileForOAuthUser:', error);
    }
  }

  // Get user profile
  private async getProfile(userId: string): Promise<Profile | null> {
    try {
      console.log('Fetching profile for user:', userId);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          console.log('Profile not found for user:', userId);
        } else {
          console.error('Error fetching profile:', error);
        }
        return null;
      }

      console.log('Profile found:', data);
      return data;
    } catch (error) {
      console.error('Error in getProfile:', error);
      return null;
    }
  }

  // Create login session
  private async createLoginSession(userId: string): Promise<void> {
    try {
      const deviceInfo = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        screenResolution: `${screen.width}x${screen.height}`
      };

      const { error } = await supabase
        .from('login_sessions')
        .insert({
          user_id: userId,
          user_agent: navigator.userAgent,
          device_info: deviceInfo,
          location_info: { timezone: Intl.DateTimeFormat().resolvedOptions().timeZone }
        });

      if (error) {
        console.error('Error creating login session:', error);
      }
    } catch (error) {
      console.error('Error in createLoginSession:', error);
    }
  }

  // End login session
  private async endLoginSession(userId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('login_sessions')
        .update({ 
          logout_time: new Date().toISOString(),
          is_active: false 
        })
        .eq('user_id', userId)
        .eq('is_active', true);

      if (error) {
        console.error('Error ending login session:', error);
      }
    } catch (error) {
      console.error('Error in endLoginSession:', error);
    }
  }

  // Log email notification
  private async logEmailNotification(
    userId: string, 
    emailType: string, 
    recipientEmail: string, 
    subject: string
  ): Promise<void> {
    try {
      const { error } = await supabase
        .from('email_notifications')
        .insert({
          user_id: userId,
          email_type: emailType,
          recipient_email: recipientEmail,
          subject: subject
        });

      if (error) {
        console.error('Error logging email notification:', error);
      }
    } catch (error) {
      console.error('Error in logEmailNotification:', error);
    }
  }

  // Map profile to user object
  private mapProfileToUser(profile: Profile): AuthUser {
    return {
      id: profile.id,
      email: profile.email,
      name: profile.full_name,
      plan: profile.plan,
      subscriptionStatus: profile.subscription_status,
      trialEnds: profile.trial_ends_at ? new Date(profile.trial_ends_at) : undefined
    };
  }

  // Update user profile
  async updateProfile(userId: string, updates: Partial<Profile>): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId);

      return { error: error?.message || null };
    } catch (error) {
      return { error: 'An unexpected error occurred' };
    }
  }

  // Get user login history
  async getLoginHistory(userId: string, limit: number = 10): Promise<LoginSession[]> {
    try {
      const { data, error } = await supabase
        .from('login_sessions')
        .select('*')
        .eq('user_id', userId)
        .order('login_time', { ascending: false })
        .limit(limit);

      if (error) {
        console.error('Error fetching login history:', error);
        return [];
      }

      return data || [];
    } catch (error) {
      console.error('Error in getLoginHistory:', error);
      return [];
    }
  }
}

export const authService = new AuthService();