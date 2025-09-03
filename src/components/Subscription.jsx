import React, { useState } from 'react'
import { 
  Check, 
  Crown, 
  Zap, 
  Shield, 
  Music, 
  Database, 
  MessageCircle,
  CreditCard,
  Calendar,
  AlertTriangle
} from 'lucide-react'

export function Subscription({ user, setUser }) {
  const [selectedPlan, setSelectedPlan] = useState(user.subscriptionPlan)
  const [billingCycle, setBillingCycle] = useState('monthly')

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      icon: Music,
      features: [
        'Up to 3 track analyses per month',
        'Basic sample detection',
        'Access to public sample database',
        'Community support'
      ],
      limitations: [
        'Limited to 3 tracks/month',
        'No clearance workflow tools',
        'No priority support'
      ],
      color: 'gray'
    },
    {
      id: 'pro',
      name: 'Pro',
      price: { monthly: 20, yearly: 200 },
      icon: Zap,
      popular: true,
      features: [
        'Up to 10 track analyses per month',
        'Advanced sample detection',
        'Full sample database access',
        'Basic clearance workflow',
        'Email support',
        'Export analysis reports'
      ],
      limitations: [
        'Limited to 10 tracks/month'
      ],
      color: 'purple'
    },
    {
      id: 'premium',
      name: 'Premium',
      price: { monthly: 50, yearly: 500 },
      icon: Crown,
      features: [
        'Unlimited track analyses',
        'AI-powered sample recognition',
        'Premium sample database',
        'Full clearance workflow management',
        'Priority support',
        'Legal risk assessment',
        'Custom reporting',
        'API access'
      ],
      limitations: [],
      color: 'gold'
    }
  ]

  const getCurrentPlan = () => plans.find(plan => plan.id === user.subscriptionPlan)
  const getSelectedPlan = () => plans.find(plan => plan.id === selectedPlan)

  const handlePlanChange = () => {
    // Simulate subscription change
    setUser(prev => ({ ...prev, subscriptionPlan: selectedPlan }))
  }

  const getIconColor = (color) => {
    switch (color) {
      case 'purple':
        return 'text-purple-400'
      case 'gold':
        return 'text-yellow-400'
      default:
        return 'text-gray-400'
    }
  }

  const getBadgeColor = (color) => {
    switch (color) {
      case 'purple':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
      case 'gold':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const getButtonColor = (planId, isSelected) => {
    if (isSelected) {
      switch (plans.find(p => p.id === planId)?.color) {
        case 'purple':
          return 'bg-purple-600 hover:bg-purple-700'
        case 'gold':
          return 'bg-yellow-600 hover:bg-yellow-700'
        default:
          return 'bg-gray-600 hover:bg-gray-700'
      }
    }
    return 'bg-surface hover:bg-gray-700 border border-gray-700'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Choose Your Plan</h1>
        <p className="text-muted mb-6">Clear your samples, conquer your mixes with the right plan for you.</p>
        
        {/* Billing Toggle */}
        <div className="inline-flex items-center bg-surface rounded-lg p-1 border border-gray-700">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              billingCycle === 'monthly'
                ? 'bg-purple-600 text-white'
                : 'text-muted hover:text-white'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              billingCycle === 'yearly'
                ? 'bg-purple-600 text-white'
                : 'text-muted hover:text-white'
            }`}
          >
            Yearly
            <span className="ml-1 text-xs bg-green-500 text-white px-1 rounded">Save 17%</span>
          </button>
        </div>
      </div>

      {/* Current Plan Status */}
      <div className="gradient-border">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">Current Plan</h3>
              <p className="text-muted">You are currently on the {getCurrentPlan()?.name} plan</p>
            </div>
            <div className={`px-3 py-1 rounded-lg border ${getBadgeColor(getCurrentPlan()?.color)}`}>
              <span className="font-medium">{getCurrentPlan()?.name}</span>
            </div>
          </div>
          
          <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted">Tracks this month</p>
              <p className="text-white font-medium">7 / {user.subscriptionPlan === 'free' ? '3' : user.subscriptionPlan === 'pro' ? '10' : '∞'}</p>
            </div>
            <div>
              <p className="text-muted">Next billing</p>
              <p className="text-white font-medium">Jan 15, 2024</p>
            </div>
            <div>
              <p className="text-muted">Status</p>
              <p className="text-green-400 font-medium">Active</p>
            </div>
          </div>
        </div>
      </div>

      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrentPlan = plan.id === user.subscriptionPlan
          const isSelectedPlan = plan.id === selectedPlan
          
          return (
            <div
              key={plan.id}
              className={`gradient-border relative ${
                plan.popular ? 'ring-2 ring-purple-500' : ''
              } ${isSelectedPlan ? 'shadow-glow' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="p-6">
                {/* Plan Header */}
                <div className="text-center mb-6">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
                    plan.color === 'purple' ? 'bg-purple-500/20' :
                    plan.color === 'gold' ? 'bg-yellow-500/20' :
                    'bg-gray-500/20'
                  }`}>
                    <Icon className={`w-6 h-6 ${getIconColor(plan.color)}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-white">
                      ${plan.price[billingCycle]}
                    </span>
                    <span className="text-muted text-sm">
                      /{billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                  {billingCycle === 'yearly' && plan.price.yearly > 0 && (
                    <p className="text-green-400 text-xs mt-1">
                      Save ${(plan.price.monthly * 12) - plan.price.yearly}/year
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-sm text-white">{feature}</span>
                    </div>
                  ))}
                  {plan.limitations.map((limitation, index) => (
                    <div key={`limit-${index}`} className="flex items-center space-x-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                      <span className="text-sm text-muted">{limitation}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                    isCurrentPlan
                      ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                      : isSelectedPlan
                      ? getButtonColor(plan.id, true) + ' text-white'
                      : getButtonColor(plan.id, false) + ' text-white'
                  }`}
                  disabled={isCurrentPlan}
                >
                  {isCurrentPlan ? 'Current Plan' : isSelectedPlan ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Change Plan Button */}
      {selectedPlan !== user.subscriptionPlan && (
        <div className="text-center">
          <button
            onClick={handlePlanChange}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            <CreditCard className="w-4 h-4 inline mr-2" />
            Change to {getSelectedPlan()?.name} Plan
          </button>
          <p className="text-muted text-sm mt-2">
            Changes will take effect at the next billing cycle
          </p>
        </div>
      )}

      {/* Billing History */}
      <div className="gradient-border">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Billing History</h3>
          <div className="space-y-3">
            {[
              { date: '2023-12-15', amount: '$20.00', status: 'paid', plan: 'Pro' },
              { date: '2023-11-15', amount: '$20.00', status: 'paid', plan: 'Pro' },
              { date: '2023-10-15', amount: '$20.00', status: 'paid', plan: 'Pro' },
            ].map((invoice, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <Calendar className="w-4 h-4 text-purple-400" />
                  <div>
                    <p className="text-white text-sm font-medium">{invoice.plan} Plan</p>
                    <p className="text-muted text-xs">{invoice.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm font-medium">{invoice.amount}</p>
                  <p className="text-green-400 text-xs">Paid</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}