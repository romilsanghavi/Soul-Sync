import React, { useState } from 'react';
import { Bell, Moon, Globe, Shield, Smartphone, Mail, Volume2, Eye, Database, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      sms: false,
      sessionReminders: true,
      weeklyReports: true,
      emergencyAlerts: true
    },
    privacy: {
      shareAnalytics: false,
      publicProfile: false,
      sessionRecording: true,
      dataRetention: '1year'
    },
    appearance: {
      theme: 'light',
      language: 'en',
      fontSize: 'medium',
      animations: true
    },
    accessibility: {
      highContrast: false,
      screenReader: false,
      keyboardNavigation: true,
      reducedMotion: false
    }
  });

  const handleToggle = (category: string, setting: string) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: !prev[category as keyof typeof prev][setting as keyof typeof prev[category]]
      }
    }));
  };

  const handleSelect = (category: string, setting: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value
      }
    }));
  };

  const ToggleSwitch: React.FC<{ enabled: boolean; onChange: () => void }> = ({ enabled, onChange }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-blue-600' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Customize your Soul Sync experience</p>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-6">
              <Bell className="h-6 w-6 text-blue-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Email Notifications</h3>
                  <p className="text-sm text-gray-600">Receive updates and alerts via email</p>
                </div>
                <ToggleSwitch
                  enabled={settings.notifications.email}
                  onChange={() => handleToggle('notifications', 'email')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Push Notifications</h3>
                  <p className="text-sm text-gray-600">Get instant notifications on your device</p>
                </div>
                <ToggleSwitch
                  enabled={settings.notifications.push}
                  onChange={() => handleToggle('notifications', 'push')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">SMS Notifications</h3>
                  <p className="text-sm text-gray-600">Receive important alerts via text message</p>
                </div>
                <ToggleSwitch
                  enabled={settings.notifications.sms}
                  onChange={() => handleToggle('notifications', 'sms')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Session Reminders</h3>
                  <p className="text-sm text-gray-600">Get reminded about scheduled sessions</p>
                </div>
                <ToggleSwitch
                  enabled={settings.notifications.sessionReminders}
                  onChange={() => handleToggle('notifications', 'sessionReminders')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Weekly Reports</h3>
                  <p className="text-sm text-gray-600">Receive weekly progress summaries</p>
                </div>
                <ToggleSwitch
                  enabled={settings.notifications.weeklyReports}
                  onChange={() => handleToggle('notifications', 'weeklyReports')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Emergency Alerts</h3>
                  <p className="text-sm text-gray-600">Critical notifications for crisis situations</p>
                </div>
                <ToggleSwitch
                  enabled={settings.notifications.emergencyAlerts}
                  onChange={() => handleToggle('notifications', 'emergencyAlerts')}
                />
              </div>
            </div>
          </div>

          {/* Privacy & Security */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-6">
              <Shield className="h-6 w-6 text-green-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Privacy & Security</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Share Analytics</h3>
                  <p className="text-sm text-gray-600">Help improve our service with anonymous usage data</p>
                </div>
                <ToggleSwitch
                  enabled={settings.privacy.shareAnalytics}
                  onChange={() => handleToggle('privacy', 'shareAnalytics')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Public Profile</h3>
                  <p className="text-sm text-gray-600">Make your profile visible to other users</p>
                </div>
                <ToggleSwitch
                  enabled={settings.privacy.publicProfile}
                  onChange={() => handleToggle('privacy', 'publicProfile')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Session Recording</h3>
                  <p className="text-sm text-gray-600">Allow recording of sessions for quality improvement</p>
                </div>
                <ToggleSwitch
                  enabled={settings.privacy.sessionRecording}
                  onChange={() => handleToggle('privacy', 'sessionRecording')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Data Retention</h3>
                  <p className="text-sm text-gray-600">How long to keep your session data</p>
                </div>
                <select
                  value={settings.privacy.dataRetention}
                  onChange={(e) => handleSelect('privacy', 'dataRetention', e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="3months">3 Months</option>
                  <option value="6months">6 Months</option>
                  <option value="1year">1 Year</option>
                  <option value="2years">2 Years</option>
                  <option value="forever">Forever</option>
                </select>
              </div>
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-6">
              <Eye className="h-6 w-6 text-purple-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Appearance</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Theme</h3>
                  <p className="text-sm text-gray-600">Choose your preferred color scheme</p>
                </div>
                <select
                  value={settings.appearance.theme}
                  onChange={(e) => handleSelect('appearance', 'theme', e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Language</h3>
                  <p className="text-sm text-gray-600">Select your preferred language</p>
                </div>
                <select
                  value={settings.appearance.language}
                  onChange={(e) => handleSelect('appearance', 'language', e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Font Size</h3>
                  <p className="text-sm text-gray-600">Adjust text size for better readability</p>
                </div>
                <select
                  value={settings.appearance.fontSize}
                  onChange={(e) => handleSelect('appearance', 'fontSize', e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                  <option value="xlarge">Extra Large</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Animations</h3>
                  <p className="text-sm text-gray-600">Enable smooth transitions and animations</p>
                </div>
                <ToggleSwitch
                  enabled={settings.appearance.animations}
                  onChange={() => handleToggle('appearance', 'animations')}
                />
              </div>
            </div>
          </div>

          {/* Accessibility */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-6">
              <Volume2 className="h-6 w-6 text-orange-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Accessibility</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">High Contrast</h3>
                  <p className="text-sm text-gray-600">Increase contrast for better visibility</p>
                </div>
                <ToggleSwitch
                  enabled={settings.accessibility.highContrast}
                  onChange={() => handleToggle('accessibility', 'highContrast')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Screen Reader Support</h3>
                  <p className="text-sm text-gray-600">Optimize for screen reading software</p>
                </div>
                <ToggleSwitch
                  enabled={settings.accessibility.screenReader}
                  onChange={() => handleToggle('accessibility', 'screenReader')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Keyboard Navigation</h3>
                  <p className="text-sm text-gray-600">Enable full keyboard navigation support</p>
                </div>
                <ToggleSwitch
                  enabled={settings.accessibility.keyboardNavigation}
                  onChange={() => handleToggle('accessibility', 'keyboardNavigation')}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Reduced Motion</h3>
                  <p className="text-sm text-gray-600">Minimize animations and transitions</p>
                </div>
                <ToggleSwitch
                  enabled={settings.accessibility.reducedMotion}
                  onChange={() => handleToggle('accessibility', 'reducedMotion')}
                />
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white rounded-xl shadow-sm border border-red-200 p-6">
            <div className="flex items-center mb-6">
              <Trash2 className="h-6 w-6 text-red-600 mr-3" />
              <h2 className="text-xl font-semibold text-red-900">Danger Zone</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <h3 className="font-medium text-red-900">Delete All Session Data</h3>
                  <p className="text-sm text-red-700">Permanently remove all your session history and data</p>
                </div>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                  Delete Data
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <h3 className="font-medium text-red-900">Delete Account</h3>
                  <p className="text-sm text-red-700">Permanently delete your account and all associated data</p>
                </div>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                  Delete Account
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Save All Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};