// Email service for sending notifications
// In a production environment, this would integrate with services like SendGrid, Mailgun, or AWS SES

interface EmailTemplate {
  subject: string;
  html: string;
  text: string;
}

// Email templates
const getWelcomeEmailTemplate = (name: string): EmailTemplate => ({
  subject: 'Welcome to Soul Sync - Your Mental Health Journey Begins!',
  html: `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Soul Sync</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3B82F6, #8B5CF6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; background: #3B82F6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        .feature { margin: 15px 0; padding: 15px; background: white; border-radius: 6px; border-left: 4px solid #3B82F6; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🧠 Welcome to Soul Sync!</h1>
          <p>Your AI-powered mental health companion</p>
        </div>
        <div class="content">
          <h2>Hello ${name}!</h2>
          <p>Thank you for joining Soul Sync! We're excited to support you on your mental health journey with our AI-powered psychological consultation system.</p>
          
          <h3>What you get with your free trial:</h3>
          <div class="feature">
            <strong>🤖 24/7 AI Consultation</strong><br>
            Get personalized psychological guidance anytime, anywhere
          </div>
          <div class="feature">
            <strong>📊 Mood Tracking</strong><br>
            Monitor your emotional well-being with advanced sentiment analysis
          </div>
          <div class="feature">
            <strong>🔒 Secure & Private</strong><br>
            Your data is protected with enterprise-grade security
          </div>
          <div class="feature">
            <strong>📚 Evidence-Based Support</strong><br>
            Your account is protected with enterprise-grade security and OAuth integration
          </div>
          
          <div style="text-align: center;">
            <a href="https://aesthetic-pithivier-4c6747.netlify.app/dashboard" class="button">Start Your Journey</a>
          </div>
          
          <h3>Getting Started:</h3>
          <ol>
            <li>Log in to your dashboard</li>
            <li>Start a conversation with our AI consultant</li>
            <li>Explore personalized insights and recommendations</li>
            <li>Track your progress over time</li>
          </ol>
          
          <p><strong>Login Methods:</strong></p>
          <ul>
            <li>Email and password</li>
            <li>Google OAuth (secure and convenient)</li>
            <li>All logins are tracked for your security</li>
          </ul>
          
          <p><strong>Need help?</strong> Our support team is here for you at <a href="mailto:support@soulsync.ai">support@soulsync.ai</a></p>
          
          <p>Remember: If you're experiencing a mental health emergency, please contact emergency services (911) or the National Suicide Prevention Lifeline (988) immediately.</p>
        </div>
        <div class="footer">
          <p>© 2025 Soul Sync. All rights reserved.</p>
          <p>You're receiving this email because you signed up for Soul Sync.</p>
        </div>
      </div>
    </body>
    </html>
  `,
  text: `
    Welcome to Soul Sync, ${name}!
    
    Thank you for joining our AI-powered mental health platform. Your free trial includes:
    
    • 24/7 AI Consultation - Get personalized psychological guidance anytime
    • Mood Tracking - Monitor your emotional well-being
    • Secure & Private - Enterprise-grade security for your data
    • Evidence-Based Support - Interventions based on validated frameworks
    
    Get started: https://aesthetic-pithivier-4c6747.netlify.app/dashboard
    
    Need help? Contact us at support@soulsync.ai
    
    Emergency resources:
    - Emergency Services: 911
    - National Suicide Prevention Lifeline: 988
    
    © 2025 Soul Sync. All rights reserved.
  `
});

const getLoginNotificationTemplate = (name: string): EmailTemplate => ({
  subject: 'Soul Sync Login Notification',
  html: `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Login Notification</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #3B82F6, #8B5CF6); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8f9fa; padding: 20px; border-radius: 0 0 10px 10px; }
        .alert { background: #e3f2fd; border: 1px solid #2196f3; padding: 15px; border-radius: 6px; margin: 15px 0; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔐 Login Notification</h1>
        </div>
        <div class="content">
          <h2>Hello ${name}!</h2>
          <p>We wanted to let you know that you successfully logged into your Soul Sync account.</p>
          
          <div class="alert">
            <strong>Login Details:</strong><br>
            Time: ${new Date().toLocaleString()}<br>
            Device: Web Browser<br>
            Location: ${navigator.language || 'Unknown'}
          </div>
          
          <p>If this wasn't you, please contact our support team immediately at <a href="mailto:support@soulsync.ai">support@soulsync.ai</a></p>
          
          <p>For your security, we recommend:</p>
          <ul>
            <li>Using a strong, unique password</li>
            <li>Logging out when using shared devices</li>
            <li>Keeping your account information private</li>
          </ul>
          
          <p>Continue your mental health journey: <a href="https://aesthetic-pithivier-4c6747.netlify.app/dashboard">Access Dashboard</a></p>
        </div>
        <div class="footer">
          <p>© 2025 Soul Sync. All rights reserved.</p>
        </div>
      </div>
    </div>
    </body>
    </html>
  `,
  text: `
    Soul Sync Login Notification
    
    Hello ${name}!
    
    You successfully logged into your Soul Sync account.
    
    Login Details:
    Time: ${new Date().toLocaleString()}
    Device: Web Browser
    
    If this wasn't you, please contact support@soulsync.ai immediately.
    
    Continue your journey: https://aesthetic-pithivier-4c6747.netlify.app/dashboard
    
    © 2025 Soul Sync. All rights reserved.
  `
});

// Mock email sending function
// In production, replace this with actual email service integration
const sendEmail = async (to: string, template: EmailTemplate): Promise<boolean> => {
  try {
    // Simulate API call to email service
    console.log('📧 Sending email to:', to);
    console.log('📧 Subject:', template.subject);
    console.log('📧 Content:', template.text);
    
    // In a real implementation, you would call your email service API here
    // Example with fetch to a backend endpoint:
    /*
    const response = await fetch('/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to,
        subject: template.subject,
        html: template.html,
        text: template.text
      })
    });
    
    return response.ok;
    */
    
    // For demo purposes, we'll simulate a successful send
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Show a browser notification to simulate email sent
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Email Sent!', {
        body: `${template.subject} sent to ${to}`,
        icon: '/favicon.ico'
      });
    }
    
    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
};

// Public functions
export const sendWelcomeEmail = async (email: string, name: string): Promise<boolean> => {
  const template = getWelcomeEmailTemplate(name);
  return await sendEmail(email, template);
};

export const sendLoginNotification = async (email: string, name: string): Promise<boolean> => {
  const template = getLoginNotificationTemplate(name);
  return await sendEmail(email, template);
};

// Request notification permission on app load
export const requestNotificationPermission = () => {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
};