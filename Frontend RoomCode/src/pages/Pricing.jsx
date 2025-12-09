import React, { useState } from 'react';
import { Check, X, Star, Users, Code, Zap, Shield, Clock, Globe, Headphones } from 'lucide-react';

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  
  const plans = [
    {
      name: "Free",
      price: { monthly: 0, yearly: 0 },
      description: "Perfect for personal projects and learning",
      features: [
        { name: "Up to 3 collaborators", included: true },
        { name: "5 private repositories", included: true },
        { name: "Basic syntax highlighting", included: true },
        { name: "Community support", included: true },
        { name: "24-hour session history", included: true },
        { name: "5GB storage", included: true },
        { name: "Real-time collaboration", included: true },
        { name: "Advanced code intelligence", included: false },
        { name: "Priority support", included: false },
        { name: "Git integration", included: false },
        { name: "Custom themes", included: false },
        { name: "Live share sessions", included: false }
      ],
      cta: "Get Started Free",
      popular: false,
      color: "gray"
    },
    {
      name: "Pro",
      price: { monthly: 12, yearly: 120 },
      description: "For professional teams and serious projects",
      features: [
        { name: "Unlimited collaborators", included: true },
        { name: "Unlimited repositories", included: true },
        { name: "Advanced code intelligence", included: true },
        { name: "Priority support", included: true },
        { name: "30-day session history", included: true },
        { name: "Custom themes & layouts", included: true },
        { name: "Git integration", included: true },
        { name: "Live share sessions", included: true },
        { name: "50GB storage", included: true },
        { name: "Advanced debugging", included: true },
        { name: "Team analytics", included: true },
        { name: "API access", included: true }
      ],
      cta: "Start Pro Trial",
      popular: true,
      color: "blue"
    },
    {
      name: "Enterprise",
      price: { monthly: "Custom", yearly: "Custom" },
      description: "Advanced security and admin controls",
      features: [
        { name: "Everything in Pro", included: true },
        { name: "SSO & SAML support", included: true },
        { name: "Advanced admin controls", included: true },
        { name: "Custom integrations", included: true },
        { name: "Dedicated support manager", included: true },
        { name: "99.9% SLA guarantee", included: true },
        { name: "On-premise deployment", included: true },
        { name: "Custom branding", included: true },
        { name: "Unlimited storage", included: true },
        { name: "Advanced security auditing", included: true },
        { name: "Custom training", included: true },
        { name: "24/7 phone support", included: true }
      ],
      cta: "Contact Sales",
      popular: false,
      color: "purple"
    }
  ];

  const getPrice = (plan) => {
    if (typeof plan.price.monthly === 'string') return plan.price.monthly;
    return billingCycle === 'monthly' ? plan.price.monthly : Math.floor(plan.price.yearly / 12);
  };

  const getSavings = (plan) => {
    if (typeof plan.price.monthly === 'string') return null;
    if (billingCycle === 'yearly' && plan.price.monthly > 0) {
      const monthlyTotal = plan.price.monthly * 12;
      const savings = monthlyTotal - plan.price.yearly;
      return Math.round((savings / monthlyTotal) * 100);
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Header */}
      <div className="relative z-10 px-6 py-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 rounded-full px-4 py-2 mb-6">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm">14-day free trial on all plans</span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Simple, Transparent Pricing
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
            Choose the perfect plan for your team. Start free and scale as you grow. 
            No hidden fees, cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-16">
            <span className={`${billingCycle === 'monthly' ? 'text-white' : 'text-gray-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-14 h-8 bg-gray-600 rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                billingCycle === 'yearly' ? 'translate-x-6' : ''
              }`}></div>
            </button>
            <span className={`${billingCycle === 'yearly' ? 'text-white' : 'text-gray-400'}`}>
              Yearly
            </span>
            <span className="bg-green-500 text-green-900 px-3 py-1 rounded-full text-sm font-semibold">
              Save 17%
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => {
              const savings = getSavings(plan);
              
              return (
                <div
                  key={index}
                  className={`relative bg-white/5 backdrop-blur-sm rounded-2xl border transition-all duration-300 hover:transform hover:-translate-y-2 ${
                    plan.popular
                      ? 'border-blue-500/50 bg-gradient-to-b from-blue-500/10 to-transparent scale-105 shadow-2xl shadow-blue-500/20'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="p-8">
                    {/* Plan Header */}
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <div className="mb-4">
                        <span className="text-5xl font-bold">
                          {typeof getPrice(plan) === 'string' ? getPrice(plan) : `$${getPrice(plan)}`}
                        </span>
                        {typeof getPrice(plan) !== 'string' && getPrice(plan) > 0 && (
                          <span className="text-gray-400 ml-1">/user/month</span>
                        )}
                      </div>
                      {savings && (
                        <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                          Save {savings}% yearly
                        </div>
                      )}
                      <p className="text-gray-400">{plan.description}</p>
                    </div>

                    {/* CTA Button */}
                    <button
                      className={`w-full py-4 rounded-xl font-semibold mb-8 transition-all duration-300 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:shadow-xl hover:shadow-blue-500/25 transform hover:-translate-y-1'
                          : plan.name === 'Enterprise'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:shadow-xl hover:shadow-purple-500/25 transform hover:-translate-y-1'
                          : 'border border-white/20 hover:bg-white/5'
                      }`}
                    >
                      {plan.cta}
                    </button>

                    {/* Features List */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-lg mb-4">What's included:</h4>
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start space-x-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 ${
                            feature.included
                              ? 'bg-green-500/20'
                              : 'bg-gray-500/20'
                          }`}>
                            {feature.included ? (
                              <Check className="w-3 h-3 text-green-400" />
                            ) : (
                              <X className="w-3 h-3 text-gray-500" />
                            )}
                          </div>
                          <span className={feature.included ? 'text-gray-300' : 'text-gray-500'}>
                            {feature.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Feature Comparison */}
        <div className="max-w-6xl mx-auto mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why developers choose CodeCollab</h2>
            <p className="text-gray-400">Built by developers, for developers</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Sub-100ms response times with global CDN",
                color: "yellow"
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "SOC 2 compliant with end-to-end encryption",
                color: "green"
              },
              {
                icon: Users,
                title: "Scale Infinitely",
                description: "From solo projects to 1000+ team members",
                color: "blue"
              },
              {
                icon: Clock,
                title: "99.9% Uptime",
                description: "Reliable infrastructure you can depend on",
                color: "purple"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className={`w-12 h-12 bg-${feature.color}-500/20 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}-400`} />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Can I change plans anytime?",
                answer: "Yes, you can upgrade, downgrade, or cancel your subscription at any time. Changes take effect immediately."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, PayPal, and bank transfers for enterprise customers."
              },
              {
                question: "Is there a free trial?",
                answer: "Yes! All paid plans come with a 14-day free trial. No credit card required to start."
              },
              {
                question: "What happens to my data if I cancel?",
                answer: "Your data remains accessible for 30 days after cancellation. You can export everything before deletion."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <h3 className="font-semibold mb-3">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="max-w-4xl mx-auto mt-20 text-center">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-12 border border-white/10">
            <h2 className="text-3xl font-bold mb-4">Ready to start coding together?</h2>
            <p className="text-gray-400 mb-8 text-lg">
              Join thousands of teams already collaborating with CodeCollab
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/25 transform hover:-translate-y-1 transition-all duration-300">
                Start Free Trial
              </button>
              <button className="px-8 py-4 border border-white/20 rounded-xl font-semibold text-lg hover:bg-white/5 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingSection;