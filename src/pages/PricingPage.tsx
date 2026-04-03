import React from 'react';
import { motion } from 'motion/react';
import { Check, Star, Zap, Shield, Users, Globe, ArrowRight } from 'lucide-react';

const PricingPage = () => {
  const [billingCycle, setBillingCycle] = React.useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: "Starter",
      description: "A first discovery of ULTRA FIX",
      price: billingCycle === 'monthly' ? "€15" : "€12",
      period: "Per user per month, excl. VAT",
      color: "border-fuchsia-400",
      iconBg: "from-fuchsia-500 to-fuchsia-300",
      features: [
        "Transcription in 100+ languages",
        "Integrations with GMeet, Teams, and Zoom",
        "AI summary, follow-up tasks, ...",
        "Download AI Insights",
        "6 months of storage",
        "Maximum 5 licenses",
        "ISO27001 & GDPR compliant"
      ]
    },
    {
      name: "AI-Meeting",
      description: "Our core features for a simple price",
      price: billingCycle === 'monthly' ? "€29" : "€24",
      period: "Per user per month, excl. VAT",
      color: "border-cyan-400",
      iconBg: "from-cyan-500 to-cyan-300",
      features: [
        "Ask the AI about your meetings",
        "Creation of custom prompts",
        "Custom vocabulary",
        "Custom storage for up to 2 years",
        "Access rules",
        "Integration with Notion / Google Docs / Zapier / Make",
        "ISO27001 & GDPR compliant"
      ]
    },
    {
      name: "Business",
      description: "Greater productivity for teams",
      price: billingCycle === 'monthly' ? "€49" : "€39",
      period: "Per user per month, excl. VAT",
      color: "border-emerald-400",
      iconBg: "from-emerald-500 to-emerald-300",
      features: [
        "CRM Integration & VOIP",
        "Weekly trends report",
        "Personalized meeting summary by an AI consultant",
        "AI Briefing - Recent Meetings & Internet Research",
        "Auto-completion of CRM fields",
        "Priority Customer support",
        "ISO27001 & GDPR compliant"
      ]
    },
    {
      name: "Entreprise",
      description: "All our advanced features for companies",
      price: "Contact us",
      period: "Custom pricing for your needs",
      color: "border-indigo-400",
      iconBg: "from-indigo-500 to-indigo-300",
      features: [
        "Team- and Entreprise-level call analytics",
        "Automated alerts",
        "Automatic scoring",
        "Priority support",
        "Public API",
        "SSO",
        "ISO27001 & GDPR compliant"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-20">
      <section className="mx-auto w-full max-w-7xl space-y-16 p-8 text-center text-slate-50 xl:px-24">
        {/* Header */}
        <div className="max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Simple, Transparent Pricing
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400"
          >
            Choose the plan that's right for your business and start boosting your productivity today.
          </motion.p>
        </div>

        {/* Billing Toggle */}
        <div className="m-auto mb-10 flex max-w-xs justify-center">
          <div className="flex w-full gap-2 rounded-xl bg-slate-900/50 border border-slate-800 px-2 py-2 font-medium">
            <button 
              onClick={() => setBillingCycle('monthly')}
              className={`relative flex-1 rounded-lg p-2 text-sm font-medium transition-all duration-300 ${
                billingCycle === 'monthly' 
                  ? 'bg-emerald-400 text-slate-950 shadow-lg' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingCycle('yearly')}
              className={`relative flex-1 rounded-lg p-2 text-sm font-medium transition-all duration-300 ${
                billingCycle === 'yearly' 
                  ? 'bg-emerald-400 text-slate-950 shadow-lg' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Yearly <span className="text-[10px] ml-1 opacity-80">(-20%)</span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col h-full rounded-2xl border-t-4 bg-slate-900/50 border-slate-800 shadow-2xl backdrop-blur-sm hover:bg-slate-800/50 transition-all duration-300 ${plan.color}`}
            >
              <div className="p-8 flex-grow">
                <div className="flex items-center gap-x-3 mb-4">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${plan.iconBg} flex items-center justify-center`}>
                    <Star className="w-4 h-4 text-white fill-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                </div>
                
                <p className="text-left text-sm text-slate-400 h-10 mb-6">
                  {plan.description.replace('Leexi', 'ULTRA FIX')}
                </p>
                
                <div className="text-left mb-2">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                </div>
                
                <div className="text-left mb-8">
                  <span className="text-xs text-slate-500">{plan.period}</span>
                </div>

                <button className={`w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                  plan.name === 'Business' 
                    ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.3)]' 
                    : 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700'
                }`}>
                  {plan.name === 'Entreprise' ? 'Request pricing' : 'Free trial'}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="mt-10">
                  <div className="mb-6 text-left text-xs font-bold uppercase tracking-widest text-slate-500">
                    What's included
                  </div>
                  <ul className="space-y-4">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <p className="text-left text-sm text-slate-300 leading-tight">{feature}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
