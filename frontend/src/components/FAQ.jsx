import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);

  const faqs = [
    {
      q: 'What are the gym operating hours?',
      a: 'We are open 24 hours a day, 7 days a week. Members can access the facility at any hour using their biometric card, while trainer guidance and front-desk services are available from 6:00 AM to 10:00 PM.'
    },
    {
      q: 'Are personal training sessions included in the membership?',
      a: 'Starter membership does not include personal coaching sessions (only 1 free consult). Pro plan includes 2 sessions/month. Elite plan includes unlimited personal training sessions. You can also hire a trainer separately.'
    },
    {
      q: 'Can I freeze my membership plan when traveling?',
      a: 'Yes, members on 6-month or 12-month Pro or Elite memberships can freeze their subscription for up to 30 days once a year at no additional charge by notifying us via the dashboard or at the front desk.'
    },
    {
      q: 'Is there a trial period for newcomers?',
      a: 'Yes! We offer a 1-day free trial access pass for all new local residents. You can click on the "Free Trial" button at the top to book your session.'
    },
    {
      q: 'What types of payment methods do you accept?',
      a: 'We accept credit cards, debit cards, UPI payments, net banking, and cash at our gym counter. All recurring monthly renewals are processed safely via online payment links.'
    }
  ];

  const toggleFaq = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">SUPPORT</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            FREQUENTLY ASKED <span className="gold-gradient-text">QUESTIONS</span>
          </h2>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className={`rounded-2xl transition-all duration-300 border ${
                  isOpen ? 'glass border-titanGold/30 shadow-md' : 'bg-white/5 border-white/5 hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle className={`h-5 w-5 shrink-0 ${isOpen ? 'text-titanGold' : 'text-white/40'}`} />
                    <span className="font-bold text-white tracking-wide text-base uppercase sm:text-lg">
                      {faq.q}
                    </span>
                  </div>
                  <div>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-titanGold" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-white/40" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-white/70 text-sm leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
