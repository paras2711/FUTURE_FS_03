import React, { useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';

export default function BMICalculator() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');

  const calculateBmi = (e) => {
    e.preventDefault();

    const hValue = parseFloat(height);
    const wValue = parseFloat(weight);

    if (isNaN(hValue) || isNaN(wValue) || hValue <= 0 || wValue <= 0) {
      alert('Please enter valid numeric values for height and weight.');
      return;
    }

    // BMI Formula: weight (kg) / (height (m) ^ 2)
    const heightInMeters = hValue / 100;
    const bmiValue = (wValue / (heightInMeters * heightInMeters)).toFixed(1);
    const bmiNum = parseFloat(bmiValue);

    setBmi(bmiValue);

    if (bmiNum < 18.5) {
      setCategory('Underweight');
      setMessage('Focus on muscle gain. Choose Pro or Elite membership for personalized coaching and heavy weight lifting!');
    } else if (bmiNum >= 18.5 && bmiNum <= 24.9) {
      setCategory('Normal');
      setMessage('Perfect fitness status! Keep active with our group classes, CrossFit, and standard cardio machines.');
    } else if (bmiNum >= 25 && bmiNum <= 29.9) {
      setCategory('Overweight');
      setMessage('Consider high-intensity cardio, CrossFit, and specialized diet coaching to shave off extra weight.');
    } else {
      setCategory('Obese');
      setMessage('Consult our personal trainers for customized lower-impact routines to build health safely and effectively.');
    }
  };

  const handleReset = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
    setMessage('');
  };

  const getBmiBarColor = () => {
    switch (category) {
      case 'Underweight': return 'bg-blue-500';
      case 'Normal': return 'bg-green-500';
      case 'Overweight': return 'bg-yellow-500';
      case 'Obese': return 'bg-red-500';
      default: return 'bg-titanGold';
    }
  };

  return (
    <section id="bmi" className="py-24 bg-titanDark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text/Content Column */}
          <div>
            <span className="text-titanGold font-bold uppercase tracking-widest text-sm mb-2 block">HEALTH MONITOR</span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase mb-6">
              BMI <span className="gold-gradient-text">CALCULATOR</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Body Mass Index (BMI) is a measure of body fat based on height and weight that applies to adult men and women. Check your fitness status right now.
            </p>
            
            {/* BMI Reference Table */}
            <div className="glass p-6 rounded-2xl border border-white/5 max-w-md">
              <h3 className="font-extrabold text-white tracking-wider uppercase text-sm mb-4">BMI Reference chart</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-white/60">Below 18.5</span>
                  <span className="text-blue-400 font-semibold">Underweight</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-white/60">18.5 – 24.9</span>
                  <span className="text-green-400 font-semibold">Normal Weight</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                  <span className="text-white/60">25.0 – 29.9</span>
                  <span className="text-yellow-400 font-semibold">Overweight</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-white/60">30.0 & Above</span>
                  <span className="text-red-400 font-semibold">Obese</span>
                </div>
              </div>
            </div>
          </div>

          {/* Calculator Card Column */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-titanGold to-titanOrange rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-300" />
            
            <div className="relative glass p-8 rounded-2xl border border-white/15">
              <form onSubmit={calculateBmi} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-white/80 uppercase tracking-wider mb-2">Height (in cm)</label>
                    <input 
                      type="number"
                      required
                      placeholder="e.g. 175"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/80 uppercase tracking-wider mb-2">Weight (in kg)</label>
                    <input 
                      type="number"
                      required
                      placeholder="e.g. 70"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="flex-grow py-4 rounded-xl bg-gradient-to-r from-titanGold to-titanOrange text-black font-extrabold text-sm tracking-widest shadow-gold-glow flex items-center justify-center space-x-2 hover:scale-102 transition-transform duration-200"
                  >
                    <Calculator className="h-4 w-4" />
                    <span>CALCULATE BMI</span>
                  </button>
                  {bmi && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 rounded-xl border border-white/15 hover:border-titanGold text-white hover:bg-white/5 transition-all duration-200 flex items-center justify-center"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </form>

              {/* BMI Output */}
              {bmi && (
                <div className="mt-8 pt-8 border-t border-white/10 text-center animate-fade-in">
                  <div className="inline-block p-4 rounded-2xl bg-black/40 border border-white/5 mb-4">
                    <span className="block text-white/60 text-xs font-bold uppercase tracking-widest mb-1">Your BMI is</span>
                    <span className="text-5xl font-black text-white">{bmi}</span>
                  </div>
                  
                  <div className="mb-4">
                    <span className="block text-white/60 text-xs font-bold uppercase tracking-widest mb-2">Category</span>
                    <span className={`inline-block px-4 py-1.5 rounded-full text-black font-black text-sm uppercase tracking-wider ${getBmiBarColor()}`}>
                      {category}
                    </span>
                  </div>

                  <p className="text-white/80 text-sm max-w-sm mx-auto leading-relaxed italic">
                    "{message}"
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
