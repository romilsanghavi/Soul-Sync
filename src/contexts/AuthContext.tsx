import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService, type AuthUser } from '../services/authService';
import { sendWelcomeEmail, sendLoginNotification } from '../utils/emailService';
import { supabase } from '../lib/supabase';

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing Supabase session
    const checkSession = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error('Error checking session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state change:', event, session?.user?.email);
        
        if (event === 'SIGNED_IN' && session?.user) {
          // Handle authentication success
          await handleAuthSuccess(session.user);
        } else if (event === 'SIGNED_OUT' || event === 'TOKEN_REFRESHED') {
          if (event === 'SIGNED_OUT') {
            setUser(null);
          } else if (event === 'TOKEN_REFRESHED' && session?.user) {
            // Update user data on token refresh
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
          }
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleAuthSuccess = async (supabaseUser: any) => {
    try {
      // Wait for profile to be created by trigger
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      
      if (currentUser) {
        const userName = supabaseUser.user_metadata?.full_name || 
                        supabaseUser.user_metadata?.name || 
                        supabaseUser.email?.split('@')[0] || 
                        'User';
        
        // Check if this is a new user
        const createdAt = new Date(supabaseUser.created_at);
        const lastSignIn = new Date(supabaseUser.last_sign_in_at || supabaseUser.created_at);
        const isNewUser = Math.abs(createdAt.getTime() - lastSignIn.getTime()) < 5000;
        
        if (isNewUser) {
          await sendWelcomeEmail(supabaseUser.email!, userName);
        } else {
          await sendLoginNotification(supabaseUser.email!, userName);
        }
      }
    } catch (error) {
      console.error('Error handling auth success:', error);
    }
  };
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const { user: authUser, error } = await authService.signIn(email, password);
      
      if (error) {
        console.error('Login error:', error);
        return false;
      }

      if (authUser) {
        setUser(authUser);
        // Send login notification
        await sendLoginNotification(email, authUser.name);
        return true;
      }
    } catch (error) {
      console.error('Login error:', error);
    }
    
    return false;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      console.log('Starting signup process for:', email);
      const { user: authUser, error } = await authService.signUp(email, password, name);
      
      if (error) {
        console.error('Signup error:', error);
        throw new Error(error);
      }

      if (authUser) {
        console.log('Signup successful, setting user:', authUser);
        setUser(authUser);
        // Send welcome email
        await sendWelcomeEmail(email, name);
        return true;
      } else {
        console.error('No user returned from signup');
        throw new Error('Registration failed - no user created');
      }
    } catch (error) {
      console.error('Signup error:', error);
      throw error; // Re-throw to be caught by the component
    }
  };

  const logout = async () => {
    try {
      await authService.signOut();
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};