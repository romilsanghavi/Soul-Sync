import React from 'react';
import { Check, Crown, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PaymentModal } from '../components/PaymentModal';
import { useAuth } from '../contexts/AuthContext';

export const PricingPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = React.useState<any>(null);
  const [showPaymentModal, setShowPaymentModal] = React.useState(false);
  const { user } = useAuth();

  const plans = [
    {
      name: 'Free Trial',
      price: '$0',
      period: '7 days',
      description: 'Perfect for trying out our AI-powered mental health support',
      features: [
        'Unlimited AI consultations',
        'Basic mood tracking',
        'Educational resources',
        'Email support',
        'Mobile app access'
      ],
      icon: Star,
      popular: false,
      cta: 'Start Free Trial',
      color: 'gray',
      action: 'trial'
    },
    {
      name: 'Premium',
      price: '$29',
      period: 'month',
      description: 'Comprehensive mental health support with advanced features',
      features: [
        'Everything in Free Trial',
        'Advanced AI analysis',
        'Personalized care plans',
        'Progress tracking & insights',
        'Priority support',
        'Guided meditation sessions',
        'Crisis intervention protocols'
      ],
      icon: Zap,
      popular: true,
      cta: 'Get Premium',
      color: 'blue',
      action: 'payment'
    },
    {
      name: 'Enterprise',
      price: '$99',
      period: 'month',
      description: 'For organizations providing mental health support to teams',
      features: [
        'Everything in Premium',
        'Team management dashboard',
        'Custom integrations',
        'Advanced analytics',
        'Dedicated account manager',
        'White-label options',
        'HIPAA compliance',
        'API access'
      ],
      icon: Crown,
      popular: false,
      cta: 'Contact Sales',
      color: 'purple',
      action: 'contact'
    }
  ];

  const handlePlanSelection = (plan: any) => {
    if (plan.action === 'payment') {
      setSelectedPlan(plan);
      setShowPaymentModal(true);
    } else if (plan.action === 'trial') {
      // Redirect to signup for free trial
      window.location.href = '/signup';
    } else if (plan.action === 'contact') {
      // Redirect to contact page
      window.location.href = '/contact';
    }
  };

  const handlePaymentSuccess = () => {
    // Update user plan in context (in a real app, this would update the backend)
    console.log('Payment successful for plan:', selectedPlan?.name);
    // You could update the user context here or redirect to dashboard
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Start your mental health journey with our AI-powered support system. 
            Choose the plan that fits your needs.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
                plan.popular 
                  ? 'border-blue-500 scale-105' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                    plan.color === 'blue' ? 'bg-blue-100' :
                    plan.color === 'purple' ? 'bg-purple-100' : 'bg-gray-100'
                  }`}>
                    <plan.icon className={`h-8 w-8 ${
                      plan.color === 'blue' ? 'text-blue-600' :
                      plan.color === 'purple' ? 'text-purple-600' : 'text-gray-600'
                    }`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-2">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
                onClick={() => handlePlanSelection(plan)}>
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Is there a free trial?
                </h3>
                <p className="text-gray-600">
                  Yes! We offer a 7-day free trial with full access to our AI consultation system. 
                  No credit card required.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Can I cancel anytime?
                </h3>
                <p className="text-gray-600">
                  Absolutely. You can cancel your subscription at any time with no cancellation fees. 
                  You'll retain access until the end of your billing period.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Is my data secure?
                </h3>
                <p className="text-gray-600">
                  Yes, we use enterprise-grade security with end-to-end encryption. 
                  Your data is never shared and is fully compliant with HIPAA standards.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How does the AI work?
                </h3>
                <p className="text-gray-600">
                  Our AI is trained on validated psychological frameworks and uses natural language processing 
                  to provide personalized mental health support and guidance.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Do you offer refunds?
                </h3>
                <p className="text-gray-600">
                  We offer a 30-day money-back guarantee on all paid plans. 
                  If you're not satisfied, contact us for a full refund.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Can I upgrade or downgrade?
                </h3>
                <p className="text-gray-600">
                  Yes, you can change your plan at any time. 
                  Changes take effect immediately with prorated billing.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Mental Health?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have found peace and clarity through our AI-powered mental health support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              to="/contact"
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        plan={selectedPlan || { name: '', price: '', period: '' }}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};