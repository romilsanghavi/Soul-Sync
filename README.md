# Soul Sync - AI-Powered Psychological Support Platform

A comprehensive mental health platform that provides 24/7 AI-powered psychological consultation using evidence-based therapeutic frameworks.

## Features

### 🔐 **Secure Authentication**
- **Email/Password Authentication**: Traditional secure login
- **Google OAuth Integration**: One-click sign-in with Google
- **Session Tracking**: All logins tracked with device information
- **Email Notifications**: Users receive email alerts for all login activities
- **Supabase Auth**: Enterprise-grade authentication backend

### 🧠 **AI-Powered Mental Health Support**
- **Multiple Therapeutic Frameworks**: CBT, DBT, Mindfulness, ACT
- **Sentiment Analysis**: Real-time emotion detection
- **Crisis Intervention**: Immediate safety protocols
- **Personalized Responses**: Context-aware AI interactions
- **Progress Tracking**: Monitor mental health journey

### 💾 **Comprehensive Data Management**
- **Real Database**: Supabase PostgreSQL backend
- **User Profiles**: Extended user information storage
- **Chat History**: Persistent conversation storage
- **Analytics**: User engagement and progress tracking
- **Email Logs**: Complete audit trail of communications

### 💳 **Payment Integration**
- **Stripe Integration Ready**: Secure payment processing
- **Multiple Plans**: Free trial, Premium, Enterprise
- **Subscription Management**: Plan upgrades and billing

## Google OAuth Setup

To enable Google authentication, you need to configure OAuth in your Supabase project:

### 1. Google Cloud Console Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Set application type to "Web application"
6. Add authorized redirect URIs:
   - `https://your-project.supabase.co/auth/v1/callback`
   - `http://localhost:5173/auth/callback` (for development)

### 2. Supabase Configuration
1. Go to your Supabase project dashboard
2. Navigate to Authentication → Settings → Auth Providers
3. Enable Google provider
4. Add your Google OAuth credentials:
   - Client ID
   - Client Secret
5. Set redirect URL to: `https://your-domain.com/auth/callback`

### 3. Environment Variables
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Database Schema

The application uses a comprehensive database schema with the following tables:

- **profiles**: Extended user information
- **login_sessions**: Track all user login activities
- **chat_sessions**: Group conversations into sessions
- **chat_messages**: Store individual messages with AI analysis
- **user_analytics**: Daily engagement and progress tracking
- **email_notifications**: Log all email communications

## Security Features

### Authentication Security
- **OAuth Integration**: Secure Google sign-in
- **Session Management**: Proper session handling and cleanup
- **Device Tracking**: Monitor login devices and locations
- **Email Notifications**: Alert users of all login activities

### Data Security
- **Row Level Security (RLS)**: Users can only access their own data
- **Encrypted Storage**: All data encrypted at rest
- **Secure API**: Protected endpoints with authentication
- **Audit Trail**: Complete logging of user activities

## Email Integration

The platform includes a comprehensive email system:

### Email Types
- **Welcome Emails**: Sent to new users with onboarding information
- **Login Notifications**: Security alerts for all login activities
- **Password Reset**: Secure password recovery (via Supabase)

### Email Features
- **Professional Templates**: Beautiful HTML email designs
- **Security Information**: Include login details and device info
- **Crisis Resources**: Emergency contact information in all emails
- **Responsive Design**: Mobile-friendly email layouts

## Getting Started

1. **Clone the repository**
2. **Install dependencies**: `npm install`
3. **Set up Supabase project** and configure environment variables
4. **Configure Google OAuth** following the setup guide above
5. **Run the development server**: `npm run dev`
6. **Deploy to Netlify** or your preferred hosting platform

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Authentication**: Supabase Auth with Google OAuth
- **Payments**: Stripe (integration ready)
- **Deployment**: Netlify
- **Email**: Custom email service (ready for SendGrid/Mailgun integration)

## Production Deployment

The application is production-ready with:
- Secure authentication flows
- Real database backend
- Email notification system
- Payment processing capability
- Comprehensive error handling
- Mobile-responsive design

For production deployment, ensure you:
1. Configure proper OAuth redirect URLs
2. Set up real email service integration
3. Configure Stripe for payments
4. Set up proper domain and SSL
5. Configure environment variables for production

## Support

For technical support or questions about the platform, contact the development team or refer to the comprehensive documentation included in the codebase.