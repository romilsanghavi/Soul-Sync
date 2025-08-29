import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle, X } from 'lucide-react';

interface EmailNotificationProps {
  show: boolean;
  type: 'welcome' | 'login';
  email: string;
  onClose: () => void;
}

export const EmailNotification: React.FC<EmailNotificationProps> = ({ 
  show, 
  type, 
  email, 
  onClose 
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      // Auto-hide after 5 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300); // Wait for animation to complete
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show && !isVisible) return null;

  const getMessage = () => {
    switch (type) {
      case 'welcome':
        return {
          title: 'Welcome Email Sent!',
          message: `A welcome email with your account details has been sent to ${email}`,
          icon: <Mail className="h-6 w-6 text-blue-600" />
        };
      case 'login':
        return {
          title: 'Login Notification Sent!',
          message: `A login notification has been sent to ${email} for security`,
          icon: <CheckCircle className="h-6 w-6 text-green-600" />
        };
      default:
        return {
          title: 'Email Sent!',
          message: `An email has been sent to ${email}`,
          icon: <Mail className="h-6 w-6 text-blue-600" />
        };
    }
  };

  const { title, message, icon } = getMessage();

  return (
    <div className={`fixed top-4 right-4 z-50 transition-all duration-300 ${
      isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
    }`}>
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-sm">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            {icon}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
            <p className="text-sm text-gray-600 mt-1">{message}</p>
          </div>
          <button
            onClick={() => {
              setIsVisible(false);
              setTimeout(onClose, 300);
            }}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};