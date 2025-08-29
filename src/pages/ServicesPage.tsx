import React from 'react';
import { Brain, Heart, Shield, Clock, Users, Target, Zap, CheckCircle } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: Brain,
      title: "AI-Powered Consultations",
      description: "24/7 personalized psychological guidance using advanced AI technology",
      features: [
        "Immediate response to mental health concerns",
        "Personalized interventions based on your unique needs",
        "Evidence-based therapeutic approaches",
        "Continuous learning and adaptation"
      ]
    },
    {
      icon: Heart,
      title: "Mood & Sentiment Analysis",
      description: "Real-time sentiment analysis to understand your emotional state",
      features: [
        "Advanced emotion detection algorithms",
        "Mood tracking and pattern recognition",
        "Personalized insights and recommendations",
        "Progress monitoring over time"
      ]
    },
    {
      icon: Shield,
      title: "Secure Data Handling",
      description: "Enterprise-grade security ensuring your privacy and confidentiality",
      features: [
        "End-to-end encryption",
        "HIPAA compliant infrastructure",
        "Zero data sharing with third parties",
        "Regular security audits and updates"
      ]
    },
    {
      icon: Clock,
      title: "Crisis Intervention",
      description: "Immediate support during mental health emergencies",
      features: [
        "24/7 crisis support availability",
        "Immediate risk assessment",
        "Emergency resource connections",
        "Follow-up care protocols"
      ]
    },
    {
      icon: Users,
      title: "Group Support Programs",
      description: "Connect with others in similar situations for peer support",
      features: [
        "Moderated support groups",
        "Peer-to-peer connections",
        "Shared experience platforms",
        "Community building initiatives"
      ]
    },
    {
      icon: Target,
      title: "Personalized Care Plans",
      description: "Customized treatment plans based on your specific needs",
      features: [
        "Individual assessment and planning",
        "Goal setting and tracking",
        "Progress monitoring",
        "Adaptive treatment adjustments"
      ]
    }
  ];

  const therapeuticApproaches = [
    {
      name: "Cognitive Behavioral Therapy (CBT)",
      description: "Evidence-based approach focusing on changing negative thought patterns"
    },
    {
      name: "Dialectical Behavior Therapy (DBT)",
      description: "Skills-based therapy for emotional regulation and distress tolerance"
    },
    {
      name: "Mindfulness-Based Interventions",
      description: "Techniques for present-moment awareness and stress reduction"
    },
    {
      name: "Acceptance and Commitment Therapy (ACT)",
      description: "Approach emphasizing psychological flexibility and value-based living"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive AI-powered mental health support designed to meet your unique needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive suite of services provides everything you need for your mental health journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <service.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Therapeutic Approaches */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Evidence-Based Approaches
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI system is trained on validated psychological frameworks and therapeutic approaches
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {therapeuticApproaches.map((approach, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{approach.name}</h3>
                <p className="text-gray-600">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Soul Sync Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI-powered platform provides personalized mental health support through a simple, secure process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sign Up</h3>
              <p className="text-gray-600">
                Create your account and complete our initial assessment to personalize your experience
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Connect</h3>
              <p className="text-gray-600">
                Start chatting with our AI consultant anytime, anywhere through our secure platform
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Receive Support</h3>
              <p className="text-gray-600">
                Get personalized guidance, coping strategies, and interventions based on your needs
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Track Progress</h3>
              <p className="text-gray-600">
                Monitor your mental health journey with insights, analytics, and progress tracking
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Soul Sync?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Experience the future of mental health support with our innovative AI platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Zap className="h-12 w-12 text-yellow-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Instant Access</h3>
              <p className="text-blue-100">
                Get immediate support whenever you need it, without waiting for appointments
              </p>
            </div>

            <div className="text-center">
              <Shield className="h-12 w-12 text-green-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">100% Confidential</h3>
              <p className="text-blue-100">
                Your privacy is protected with enterprise-grade security and encryption
              </p>
            </div>

            <div className="text-center">
              <Brain className="h-12 w-12 text-purple-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI-Powered</h3>
              <p className="text-blue-100">
                Advanced AI technology provides personalized and evidence-based interventions
              </p>
            </div>

            <div className="text-center">
              <Heart className="h-12 w-12 text-red-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Compassionate Care</h3>
              <p className="text-blue-100">
                Empathetic support that understands your unique situation and needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to Experience Our Services?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start your free trial today and discover how Soul Sync can support your mental health journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/signup"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Start Free Trial
            </a>
            <a
              href="/contact"
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};