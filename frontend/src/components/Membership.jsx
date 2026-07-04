import React from 'react';
import { Check, Flame } from 'lucide-react';

export default function Membership({ onJoinClick }) {
  const plans = [
    {
      name: 'Starter',
      price: '999',
      features: [
        'Gym Floor Access (Off-peak hours)',
        'Standard Fitness Equipment usage',
        'Locker Room & Shower Access',
        '1 Free Trainer Consultation/mo',
        'Free Wi-Fi access'
      ],
      recommended: false,
      glowColor: 'group-hover:border-white/20'
    },
    {
      name: 'Pro',
      price: '1999',
      features: [
        'Unrestricted 24/7 Gym Floor Access',
        'Access to Premium lifting zones',
        'All Group Classes (CrossFit, Zumba)',
        '2 Free Personal Coaching sessions/mo',
        'Custom workout & diet planners',
        'Locker Room, Shower & Steam room'
      ],
      recommended: true,
      glowColor: 'group-hover:border-titanGold/50 border-titanGold/30'
    },
    {
      name: 'Elite',
      price: '2999',
      features: [
        'All Pro Plan inclusions',
        'Unlimited Personal Training sessions',
        'Monthly Body Composition scans',
        'Custom Nutritionist Consults',
        'Complimentary Gym Merch & Shaker',
        'Access to VIP lounge & Sauna',
        '1 Guest Pass per month'
      ],
      recommended: false,
      glowColor: 'group-hover:border-titanOrange/50'
    }
  ];

  return (
    <section id="membership" className="py-24 bg-titanDark relative">
      {/* Decorative Glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-titanGold/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">PRICING PLANS</span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase">
            CHOOSE YOUR <span className="gold-gradient-text">MEMBERSHIP</span>
          </h2>
          <p className="max-w-xl mx-auto text-white/60 text-sm sm:text-base mt-4">
            Select the membership plan that best fits your goals and budget. Unlock your full potential with Titan Fitness.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`group relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-3 ${
                plan.recommended 
                  ? 'bg-gradient-to-b from-white/10 to-white/5 border-2 border-titanGold shadow-gold-glow' 
                  : 'glass border border-white/5'
              }`}
            >
              {/* Recommended Badge */}
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-titanGold to-titanOrange px-4 py-1 rounded-full text-black font-extrabold text-xs uppercase tracking-widest flex items-center gap-1.5 shadow-md">
                  <Flame className="h-3 w-3 fill-black" />
                  RECOMMENDED
                </div>
              )}

              {/* Top Plan Section */}
              <div>
                <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">{plan.name}</h3>
                
                {/* Pricing info */}
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-extrabold text-white">₹</span>
                  <span className="text-6xl font-black text-white tracking-tight">{plan.price}</span>
                  <span className="text-white/60 text-sm font-semibold ml-2">/ month</span>
                </div>

                <hr className="border-white/10 mb-6" />

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-titanGold shrink-0 mt-0.5" />
                      <span className="text-white/80 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <button
                onClick={() => onJoinClick(plan.name)}
                className={`w-full py-4 rounded-full font-extrabold tracking-widest text-sm transition-all duration-300 hover:scale-105 ${
                  plan.recommended
                    ? 'bg-gradient-to-r from-titanGold to-titanOrange text-black shadow-orange-glow'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/10 hover:border-titanGold'
                }`}
              >
                JOIN NOW
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
