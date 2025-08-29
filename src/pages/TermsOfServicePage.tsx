import React from 'react';
import { FileText, Shield, AlertTriangle, CheckCircle, Scale, Users } from 'lucide-react';

export const TermsOfServicePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center space-x-3 mb-6">
            <FileText className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">Terms of Service</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            These terms govern your use of Soul Sync's AI-powered psychological support platform.
          </p>
          <p className="text-sm text-gray-500 mt-4">Last updated: January 15, 2025</p>
        </div>

        {/* Download PDF */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Scale className="h-6 w-6 text-blue-600" />
              <div>
                <h3 className="font-semibold text-blue-900">Complete Terms of Service Document</h3>
                <p className="text-sm text-blue-700">Download the full legal document for detailed terms and conditions</p>
              </div>
            </div>
            <a
              href="/Terms_of_Use_RomilSanghavi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Download PDF
            </a>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-red-900 mb-2">Important Medical Disclaimer</h3>
              <p className="text-red-800">
                Soul Sync provides AI-powered psychological support and is not a substitute for professional medical care. 
                In case of emergency or crisis, please contact emergency services (911) or the National Suicide Prevention Lifeline (988).
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="prose prose-lg max-w-none">
            
            {/* Acceptance of Terms */}
            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <h2 className="text-2xl font-bold text-gray-900">Acceptance of Terms</h2>
              </div>
              
              <div className="bg-green-50 rounded-lg p-6">
                <p className="text-green-800 mb-4">
                  By accessing or using Soul Sync, you agree to be bound by these Terms of Service and our Privacy Policy. 
                  If you do not agree to these terms, please do not use our service.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-green-900 mb-2">What You're Agreeing To:</h3>
                    <ul className="text-green-800 text-sm space-y-1">
                      <li>• Use our service responsibly</li>
                      <li>• Provide accurate information</li>
                      <li>• Respect other users and staff</li>
                      <li>• Follow all applicable laws</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-green-900 mb-2">What We Provide:</h3>
                    <ul className="text-green-800 text-sm space-y-1">
                      <li>• AI-powered psychological support</li>
                      <li>• 24/7 availability</li>
                      <li>• Secure, private platform</li>
                      <li>• Evidence-based interventions</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Service Description */}
            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Users className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Service Description</h2>
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">AI Psychological Consultation</h3>
                  <p className="text-blue-800 text-sm mb-2">
                    Our AI system provides personalized psychological support using validated therapeutic frameworks including:
                  </p>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Cognitive Behavioral Therapy (CBT)</li>
                    <li>• Dialectical Behavior Therapy (DBT)</li>
                    <li>• Mindfulness-Based Interventions</li>
                    <li>• Acceptance and Commitment Therapy (ACT)</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <h3 className="font-semibold text-purple-900 mb-2">Professional Doctor Network</h3>
                  <p className="text-purple-800 text-sm">
                    Access to licensed mental health professionals for video, phone, or in-person consultations 
                    when you need human support beyond AI assistance.
                  </p>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-900 mb-2">Progress Tracking & Analytics</h3>
                  <p className="text-orange-800 text-sm">
                    Comprehensive tracking of your mental health journey with mood analysis, session history, 
                    and personalized insights to help you understand your progress.
                  </p>
                </div>
              </div>
            </section>

            {/* User Responsibilities */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">User Responsibilities</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Account Security</h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Keep login credentials secure</li>
                    <li>• Use strong, unique passwords</li>
                    <li>• Report suspicious activity</li>
                    <li>• Log out from shared devices</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Appropriate Use</h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Provide honest, accurate information</li>
                    <li>• Use service for intended purposes</li>
                    <li>• Respect intellectual property</li>
                    <li>• Follow community guidelines</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Prohibited Activities</h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Sharing account access</li>
                    <li>• Attempting to hack or disrupt</li>
                    <li>• Misrepresenting identity</li>
                    <li>• Commercial use without permission</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Crisis Situations</h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Contact emergency services for crises</li>
                    <li>• Use National Suicide Prevention Lifeline</li>
                    <li>• Seek immediate professional help</li>
                    <li>• Don't rely solely on AI in emergencies</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Subscription and Billing */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Subscription & Billing</h2>
              
              <div className="space-y-4">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-900 mb-2">Free Trial</h3>
                  <p className="text-yellow-800 text-sm">
                    New users receive a 7-day free trial with full access to all features. 
                    No credit card required. Trial automatically expires without charges.
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Paid Subscriptions</h3>
                  <div className="text-blue-800 text-sm space-y-2">
                    <p>• <strong>Premium Plan:</strong> $29/month - Advanced AI features, priority support</p>
                    <p>• <strong>Enterprise Plan:</strong> $99/month - Team management, custom integrations</p>
                    <p>• Billing occurs monthly on your subscription date</p>
                    <p>• Cancel anytime with no cancellation fees</p>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-900 mb-2">Refund Policy</h3>
                  <p className="text-green-800 text-sm">
                    30-day money-back guarantee on all paid plans. Contact support for refund requests. 
                    Refunds processed within 5-7 business days.
                  </p>
                </div>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="h-6 w-6 text-red-600" />
                <h2 className="text-2xl font-bold text-gray-900">Limitation of Liability</h2>
              </div>
              
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <h3 className="font-semibold text-red-900 mb-4">Important Legal Disclaimers</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-red-800 mb-2">Medical Disclaimer</h4>
                    <p className="text-red-700 text-sm">
                      Soul Sync is not a medical device or service. Our AI provides support and guidance but cannot 
                      diagnose, treat, or cure any medical or mental health condition. Always consult qualified 
                      healthcare professionals for medical advice.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-red-800 mb-2">Service Availability</h4>
                    <p className="text-red-700 text-sm">
                      While we strive for 24/7 availability, we cannot guarantee uninterrupted service. 
                      Maintenance, updates, or technical issues may temporarily affect access.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-medium text-red-800 mb-2">AI Limitations</h4>
                    <p className="text-red-700 text-sm">
                      Our AI system, while advanced, has limitations. It may not always provide perfect responses 
                      and should not be relied upon as the sole source of mental health support.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Termination */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Account Termination</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">By You</h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Cancel subscription anytime</li>
                    <li>• Delete account through settings</li>
                    <li>• Export your data before deletion</li>
                    <li>• Access retained until billing period ends</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">By Us</h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• Violation of terms of service</li>
                    <li>• Fraudulent or illegal activity</li>
                    <li>• Non-payment of subscription fees</li>
                    <li>• 30-day notice for policy violations</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions About These Terms</h2>
              
              <div className="bg-blue-50 rounded-lg p-6">
                <p className="text-blue-800 mb-4">
                  If you have questions about these Terms of Service, please contact our legal team:
                </p>
                
                <div className="space-y-2">
                  <p className="text-blue-700"><strong>Email:</strong> legal@soulsync.ai</p>
                  <p className="text-blue-700"><strong>Phone:</strong> +1 (555) 123-4567</p>
                  <p className="text-blue-700"><strong>Address:</strong> Soul Sync Legal Department, San Francisco, CA</p>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
};