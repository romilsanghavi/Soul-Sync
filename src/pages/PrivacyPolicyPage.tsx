import React from 'react';
import { Shield, Eye, Database, Lock, Mail, Phone } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-3 mb-6">
            <Shield className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how Soul Sync collects, uses, and protects your personal information.
          </p>
          <p className="text-sm text-gray-500 mt-4">Last updated: January 15, 2025</p>
        </div>

        {/* Download PDF */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Database className="h-6 w-6 text-blue-600" />
              <div>
                <h3 className="font-semibold text-blue-900">Complete Privacy Policy Document</h3>
                <p className="text-sm text-blue-700">Download the full legal document for detailed information</p>
              </div>
            </div>
            <a
              href="/Privacy_Policy_RomilSanghavi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Download PDF
            </a>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Information We Collect */}
            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Eye className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">Information We Collect</h2>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Personal Information</h3>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Name and email address</li>
                    <li>• Profile information (optional)</li>
                    <li>• Authentication data (Google OAuth)</li>
                    <li>• Communication preferences</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Mental Health Data</h3>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Chat conversations with AI consultant</li>
                    <li>• Mood and sentiment analysis</li>
                    <li>• Session history and progress tracking</li>
                    <li>• Therapeutic framework preferences</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Technical Information</h3>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Device information and browser type</li>
                    <li>• IP address and location data</li>
                    <li>• Usage patterns and analytics</li>
                    <li>• Login sessions and security logs</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* How We Use Information */}
            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Database className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">How We Use Your Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Service Provision</h3>
                  <ul className="text-blue-800 text-sm space-y-1">
                    <li>• Provide AI-powered mental health support</li>
                    <li>• Personalize therapeutic interventions</li>
                    <li>• Track progress and analytics</li>
                    <li>• Maintain session history</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="font-semibold text-green-900 mb-2">Communication</h3>
                  <ul className="text-green-800 text-sm space-y-1">
                    <li>• Send important service updates</li>
                    <li>• Provide customer support</li>
                    <li>• Security notifications</li>
                    <li>• Weekly progress reports</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <h3 className="font-semibold text-purple-900 mb-2">Security & Safety</h3>
                  <ul className="text-purple-800 text-sm space-y-1">
                    <li>• Monitor for crisis situations</li>
                    <li>• Prevent fraud and abuse</li>
                    <li>• Maintain system security</li>
                    <li>• Comply with legal requirements</li>
                  </ul>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-900 mb-2">Improvement</h3>
                  <ul className="text-orange-800 text-sm space-y-1">
                    <li>• Enhance AI algorithms</li>
                    <li>• Improve user experience</li>
                    <li>• Develop new features</li>
                    <li>• Research and analytics</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Data Protection */}
            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Lock className="h-6 w-6 text-red-600" />
                <h2 className="text-2xl font-bold text-gray-900">Data Protection & Security</h2>
              </div>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h3 className="font-semibold text-red-900 mb-4">Enterprise-Grade Security</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-red-800 mb-2">Encryption</h4>
                    <ul className="text-red-700 text-sm space-y-1">
                      <li>• End-to-end encryption for all data</li>
                      <li>• TLS 1.3 for data in transit</li>
                      <li>• AES-256 for data at rest</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-red-800 mb-2">Access Control</h4>
                    <ul className="text-red-700 text-sm space-y-1">
                      <li>• Row-level security policies</li>
                      <li>• Multi-factor authentication</li>
                      <li>• Regular security audits</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Your Rights */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Privacy Rights</h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Access Your Data</h3>
                    <p className="text-gray-700 text-sm">Request a copy of all personal data we have about you</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Correct Information</h3>
                    <p className="text-gray-700 text-sm">Update or correct any inaccurate personal information</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Delete Your Data</h3>
                    <p className="text-gray-700 text-sm">Request deletion of your personal data (subject to legal requirements)</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Data Portability</h3>
                    <p className="text-gray-700 text-sm">Export your data in a machine-readable format</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us About Privacy</h2>
              
              <div className="bg-blue-50 rounded-lg p-6">
                <p className="text-blue-800 mb-4">
                  If you have questions about this Privacy Policy or want to exercise your privacy rights, contact us:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-blue-900">Email</p>
                      <p className="text-blue-700">privacy@soulsync.ai</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-blue-900">Phone</p>
                      <p className="text-blue-700">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Updates */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Policy Updates</h2>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800">
                  We may update this Privacy Policy from time to time. We will notify you of any material changes 
                  by email or through our service. Your continued use of Soul Sync after changes become effective 
                  constitutes acceptance of the updated policy.
                </p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};